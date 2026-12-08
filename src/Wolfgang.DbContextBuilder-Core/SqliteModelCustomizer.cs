using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Wolfgang.DbContextBuilderCore;

/// <summary>
/// Overrides the default model creation process of a <see cref="DbContext"/> with configurations suitable for SQLite.
/// </summary>
/// <remarks>
/// Unless the production database you are testing is also SQLite, there will be differences between
/// your database and the context's configuration definition and SQLite's capabilities. This class
/// provides some basic overrides to make your DbContext work in SQLite:
///   1. Renaming tables to <c>schema_table</c> (see <see cref="OverrideTableRenaming"/>), since SQLite does not support schemas.
///   2. Replacing column default-value SQL found in <see cref="DefaultValueMap"/> (see <see cref="OverrideDefaultValueHandling"/>).
///   3. Passing computed-column SQL through a hook that leaves it unchanged by default (see <see cref="OverrideComputedValueHandling"/>).
///   4. Renaming join tables of many-to-many relationships after the two tables they join.
///
/// You can override the functionality provided in this class or, if you will frequently work
/// against the same database engine, derive your own <see cref="ModelCustomizer"/> (from
/// scratch or from this one) and override the desired functionality. Once created it can be
/// reused across builds. For example, you could create a <c>SqliteForOracleModelCustomizer</c>
/// with the overrides needed to make an Oracle <see cref="DbContext"/> work against SQLite.
/// </remarks>
public class SqliteModelCustomizer : ModelCustomizer
{
    // Backing fields are initialized in the ctor (not lazily in the getter) so that
    // concurrent EF model customization — which can happen when multiple threads race
    // on the EF model-cache release path — sees the same delegate instance. The
    // previous `??=` lazy-init pattern allowed two threads to both observe null and
    // both construct a delegate; one wins, the other's lambda is silently discarded
    // along with any captured state it referenced.
    private Func<(string? SchemaName, string TableName), string> _overrideTableRenaming;



    /// <summary>
    /// This method is called for each table in the database to rename the table since SQLite
    /// does not support schemas.
    /// </summary>
    /// <exception cref="ArgumentNullException">The setter received a <c>null</c> <c>value</c>.</exception>
    /// <remarks>
    /// The default implementation renames the table by prefixing the schema name to the
    /// table name. For example, a table named "Person" in schema Personnel would be renamed
    /// to "Personnel_Person". If the table doesn't have a schema "dbo" is used as the schema
    /// name. You can override this behavior by assigning a custom implementation to this
    /// property.
    /// </remarks>
    public Func<(string? SchemaName, string TableName), string> OverrideTableRenaming
    {
        get => _overrideTableRenaming;
        set => _overrideTableRenaming = value ?? throw new ArgumentNullException(nameof(value));
    }



    private Func<string?, string?> _overrideComputedValueHandling;



    /// <summary>
    /// This method is called for each column that has a computed value defined in the model.
    /// </summary>
    /// <exception cref="ArgumentNullException">The setter received a <c>null</c> <c>value</c>.</exception>
    /// <remarks>
    /// The default handling for this is to leave the computed value as is. However,
    /// Sqlite has limited support for computed values and the functions used in the model may
    /// be incompatible with SQLite. You can override this behavior by assigning a custom
    /// implementation to this property.
    /// </remarks>
    public Func<string?, string?> OverrideComputedValueHandling
    {
        get => _overrideComputedValueHandling;
        set => _overrideComputedValueHandling = value ?? throw new ArgumentNullException(nameof(value));
    }



    /// <summary>
    /// A dictionary where the key is the default value as defined in the model and the value is the
    /// value to replace it with.
    /// </summary>
    /// <remarks>
    /// Examples of default values that may need to be replaced are <c>(getdate())</c> and
    /// <c>(newid())</c>, which would be replaced with <c>datetime('now')</c> and
    /// <c>lower(hex(randomblob(16)))</c> respectively. A key must match the model's default-value
    /// SQL exactly apart from case: lookups are case-insensitive
    /// (<see cref="StringComparer.OrdinalIgnoreCase"/>), but <c>getdate()</c> and
    /// <c>(getdate())</c> are different keys. Scaffolded models use the parenthesised form; add
    /// an entry for any other spelling your model uses (for example a hand-written
    /// <c>HasDefaultValueSql("GETDATE()")</c>).
    ///
    /// Configure this map during builder setup (before <c>BuildAsync</c>); mutating it
    /// after the first <c>Customize</c> pass is unsupported because the customizer is
    /// typically registered as a DI singleton and concurrent reads on the dictionary
    /// during model build are not guarded.
    /// </remarks>
    public IDictionary<string, string> DefaultValueMap { get; } = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);



    private Func<string?, string?> _overrideDefaultValueHandling;



    /// <summary>
    /// Initializes a new instance of the <see cref="SqliteModelCustomizer"/> class.
    /// </summary>
    /// <param name="dependencies">The dependencies for the model customizer.</param>
    /// <exception cref="ArgumentNullException"><paramref name="dependencies"/> is null.</exception>
    public SqliteModelCustomizer(ModelCustomizerDependencies dependencies)
        : base(dependencies)
    {
#if EF_CORE_6
        // Stryker disable once Statement : on EF Core 6 the base ModelCustomizer constructor already throws ArgumentNullException (parameter "dependencies") for null. Newer EF builds keep this mutant (the null-ctor test kills it there).
#endif
        ArgumentNullException.ThrowIfNull(dependencies);

        _overrideTableRenaming = t =>
        {
            var schemaPrefix = t.SchemaName ?? "dbo";

            // Avoid recursive renaming. Compare prefix + separator char directly so we
            // do not allocate an interpolated probe string per entity type.
            if (t.TableName.Length > schemaPrefix.Length
                && t.TableName[schemaPrefix.Length] == '_'
                && t.TableName.StartsWith(schemaPrefix, StringComparison.OrdinalIgnoreCase))
            {
                return t.TableName;
            }

            return $"{schemaPrefix}_{t.TableName}";
        };

        _overrideComputedValueHandling = defaultValue => defaultValue;

        _overrideDefaultValueHandling = defaultValue =>
        {
            if (defaultValue == null)
            {
                return defaultValue;
            }

            return DefaultValueMap.TryGetValue(defaultValue, out var newDefaultValue)
                ? newDefaultValue
                : defaultValue;
        };

        // Initialize in the ctor (not lazily in the getter) so concurrent model
        // customization can't race on a `??=` and allocate duplicate delegates —
        // matching the other override delegates above.
        _overrideManyToManyTableHandling = DefaultOverrideManyToManyTableHandling;
    }



    /// <summary>
    /// This method is called for each column that has a default value defined in the model.
    /// </summary>
    /// <exception cref="ArgumentNullException">The setter received a <c>null</c> <c>value</c>.</exception>
    /// <remarks>
    /// The default implementation checks the DefaultValueMap dictionary to see if the existing default value
    /// is contained in the dictionary and if so, replaces it with the value in the dictionary. If the
    /// current default is not in the dictionary, it is left unchanged. You can override this behavior
    /// by assigning a custom implementation to this property.
    /// </remarks>
    public Func<string?, string?> OverrideDefaultValueHandling
    {
        get => _overrideDefaultValueHandling;
        set => _overrideDefaultValueHandling = value ?? throw new ArgumentNullException(nameof(value));
    }



    private Action<IMutableEntityType> _overrideManyToManyTableHandling;



    /// <summary>
    /// This action is called for each entity type to handle many-to-many join table renaming.
    /// </summary>
    /// <exception cref="ArgumentNullException">The setter received a <c>null</c> <c>value</c>.</exception>
    /// <remarks>
    /// The default implementation uses a heuristic to detect many-to-many join tables:
    /// an entity type with exactly two foreign keys and no navigations is assumed to be a join table.
    /// When detected, the table is renamed to "{LeftTable}_{RightTable}". You can override this
    /// behavior by assigning a custom implementation to this property.
    /// </remarks>
    public Action<IMutableEntityType> OverrideManyToManyTableHandling
    {
        get => _overrideManyToManyTableHandling;
        set => _overrideManyToManyTableHandling = value ?? throw new ArgumentNullException(nameof(value));
    }



    /// <summary>
    /// Overrides the default model creation process of a <see cref="DbContext"/> with configurations suitable for SQLite.
    /// </summary>
    /// <param name="modelBuilder">The builder being used to construct the model.</param>
    /// <param name="context">The context instance that the model is being created for.</param>
    /// <exception cref="ArgumentNullException"><paramref name="modelBuilder"/> or <paramref name="context"/> is null.</exception>
    /// <exception cref="InvalidOperationException">An entity type in the model has no table name.</exception>
    public override void Customize
    (
        ModelBuilder modelBuilder,
        DbContext context
    )
    {
        ArgumentNullException.ThrowIfNull(modelBuilder);
        ArgumentNullException.ThrowIfNull(context);

        base.Customize(modelBuilder, context);

        if (!context.Database.IsSqlite())
        {
            return;
        }

        // Rename all tables, override default values and computed value and fix relationships
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            var originalTableName = entityType.GetTableName();
            var originalSchemaName = entityType.GetSchema();

            RenameTable(entityType, OverrideTableRenaming, originalTableName, originalSchemaName);

            foreach (var property in entityType.GetProperties())
            {
                OverrideComputedValue(property);

                OverrideDefaultValue(property);
            }

            OverrideManyToManyTableHandling(entityType);
        }
    }



    private static void RenameTable
    (
        IMutableEntityType entityType,
        Func<(string?, string), string?> getNewName,
        string? originalTableName,
        string? originalSchemaName
    )
    {
        if (originalTableName == null)
        {
            throw new InvalidOperationException($"Entity type {entityType.Name} has no table name");
        }

        var newTableName = getNewName((originalSchemaName, originalTableName));
        if (!string.Equals(newTableName, originalTableName, StringComparison.Ordinal))
        {
            entityType.SetTableName(newTableName);
        }

        if (originalSchemaName != null)
        {
#pragma warning disable MA0003 // EF extension method parameter name varies across versions
            entityType.SetSchema(null);
#pragma warning restore MA0003
        }
    }



    private void OverrideDefaultValue(IMutableProperty property)
    {
        var currentDefaultValue = property.GetDefaultValueSql();
        var newDefaultValue = OverrideDefaultValueHandling(currentDefaultValue);
        if (!string.Equals(currentDefaultValue, newDefaultValue, StringComparison.Ordinal))
        {
            property.SetDefaultValueSql(newDefaultValue);
        }
    }



    private void OverrideComputedValue(IMutableProperty property)
    {
        var originalComputedValueSql = property.GetComputedColumnSql();
        var newComputedValueSql = OverrideComputedValueHandling(originalComputedValueSql);
        if (!string.Equals(originalComputedValueSql, newComputedValueSql, StringComparison.Ordinal))
        {
            property.SetComputedColumnSql(newComputedValueSql);
        }
    }



    private static void DefaultOverrideManyToManyTableHandling(IMutableEntityType entityType)
    {
        // Heuristic: an entity with exactly 2 foreign keys and no navigations is a join table
        var foreignKeys = entityType.GetForeignKeys().Take(3).ToList();

        if (foreignKeys.Count == 2 && !entityType.GetNavigations().Any())
        {
            var left = foreignKeys[0].PrincipalEntityType;
            var right = foreignKeys[1].PrincipalEntityType;

            var leftName = left.GetTableName();
            var rightName = right.GetTableName();

            var joinName = $"{leftName}_{rightName}";
            entityType.SetTableName(joinName);
        }
    }
}
