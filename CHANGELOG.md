# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This file is not edited by hand. From 0.9.0 on, each release section is assembled by
`scripts/changelog.ps1` from the fragments in `changelog/unreleased/`, under the fragment
headings *Breaking changes*, *Added*, *Fixed*, *Documentation* and *Internal*; earlier
sections keep their original Keep a Changelog headings.

## [Unreleased]

## [0.10.0] - 2026-12-07

### Added

- New package `Wolfgang.DbContextBuilder-Core-EF11`: the same API as the other `-Core-EF*` packages, for projects on EF Core 11 (`net11.0`; EF Core, InMemory and Sqlite pinned to `[11.0.0,12.0.0)`). `-Core-EF10` stays on EF Core 10. (#821)
- The `Wolfgang.DbContextBuilder.Abstractions`, `.AutoFixture` and `.Bogus` packages now ship a `net11.0` build (the AutoFixture and Bogus `net11.0` builds bind to the EF Core 11 package, `Wolfgang.DbContextBuilder-Core-EF11`). (#809)

### Fixed

- The AutoFixture random-entity creators (`Wolfgang.DbContextBuilder.AutoFixture` and `-EF6`) now populate a non-virtual property that implements an interface member (for example `IAuditable.CreatedAt`); the compiler emits those as virtual final, and the creators skipped them as navigations. (#650)
- `BuildAsync()` can be called more than once on one builder: the first call creates and seeds the database, later calls return another context over it instead of re-seeding (which failed on a duplicate key), and the EF Core service provider is built once and disposed with the builder. Seeding methods called after the database was seeded now throw `InvalidOperationException`. (#647)
- Every configuration method on a disposed `DbContextBuilder<T>` (`UseInMemory`, `UseSqlite`, `SeedWith`, `SeedWithRandom` and the other `Use*` methods) now throws `ObjectDisposedException`, as `BuildAsync` already did, instead of accepting state, or opening a SQLite connection that is never released. (#646)
- The exception messages for a database that cannot be created now give current advice: the EF Core builder points at `UseDiagnosticOutput(...)` for capturing EF Core's log, and the EF6 builder no longer suggests a missing `(DbConnection, bool)` constructor, a case that throws `MissingMethodException` before that message can occur. (#651)
- The classic EF6 `DbContextBuilder<T>` seeds the database only on the first `Build()`/`BuildAsync()` call: later builds on the same builder return another context over the already-seeded database instead of inserting the seed data again, and the `SeedWith*` methods throw `InvalidOperationException` after the first build (selecting the provider again with `UseEffort()` starts a new, empty database), matching the EF Core builder. (#748)
- The `-Core-EF6`..`-Core-EF10` and `-EF6` packages no longer ship the icon images under `content/` and `contentFiles/` (they were copied into consuming projects), no package asks for license acceptance on install (all are MIT), and the libraries no longer reference `coverlet.collector` or embed a Win32 icon. (#657)
- `SeedWithRandom` now wires a required foreign key whose principal is an inheritance base type (TPH/TPT) to a seeded instance of a derived type; it used to match principals by exact runtime type only and leave the key random. (#649)
- `SeedWith(params)` and `SeedWith(IEnumerable<T>)` now reject a nested sequence that contains a null or a string with `ArgumentException`, like the single-entity overload already did, on both the EF Core and EF6 builders; and when a randomly-seeded `byte` or `short` primary key runs out of unused values, `BuildAsync` throws an `InvalidOperationException` that names the entity and key instead of a bare `OverflowException`. (#749)
- `SeedWith(entity)` given a sequence that contains a null item (for example `SeedWith(new List<Product> { p, null })`) now throws `ArgumentException` at seed time, as the `params` overload does, instead of failing later inside EF Core with an unhelpful `ArgumentNullException`. Applies to the EF Core and EF6 builders. (#648)
- `UseInMemory()` called after `UseSqlite()` or `UseSqliteForMsSqlServer()` now builds a working InMemory context instead of failing, because the SQLite services the earlier call registered are dropped. (#646)

### Documentation

- XML documentation fixes: the duplicate `ObjectDisposedException` tags on `UseSqlite`/`UseSqliteForMsSqlServer` are gone, the three `SeedWithRandom` overloads share one remarks block, the EF6 and provider packages describe their fluent return value as "The builder, for chaining." like the EF Core builder, and the builder remarks say that selecting a provider again (the same or a different one) starts a new, empty database. (#653)

### Internal

- `BogusRandomEntityCreator` builds its `Faker<TEntity>` once per entity type and reuses it, instead of registering the twelve type rules on every `CreateRandomEntities` call. (#790)
- Random seeding resolves EF model metadata once per entity type instead of once per seeded row, and `AutoFixtureRandomEntityCreator(Fixture)` no longer allocates a `Fixture` it discards. A benchmark covers seeding random rows with foreign keys. (#655)
- The `-Core-EF6` to `-Core-EF10` packages now carry a description that names their EF Core major version and providers, the redundant per-project `CheckEolTargetFramework` overrides are gone (so the .NET end-of-life notice reaches the net8.0+ builds again), and a new `scripts/compile-link-parity.ps1` checks that every EF Core wrapper links all of the shared source files. (#754)
- The `tests/Wolfgang.DbContextBuilder-Core-EF{7,8,9,10}.Tests.Unit` folders are renamed to `tests/Wolfgang.DbContextBuilder-Core.Tests.Unit-EF{7,8,9,10}`, so each folder matches the project and assembly name inside it. (#758)
- Seeding internals do less repeated work: foreign-key reconciliation resolves the candidate principals once per principal type instead of per foreign key per row, and the EF6 builder shares one validation loop between its `SeedWith` overloads and one count guard between its `SeedWithRandom` overloads. (#750)
- Simplified the random-seeding and EF6 build internals (shared helpers, no side effects inside a LINQ predicate); no behaviour change. (#654)
- The package version, `AssemblyVersion` pin and PackageValidation baseline now live once in `src/Version.props`, which every src project imports, instead of in each csproj. (#693)
- Mark the equivalent mutants Stryker reported as survivors in the Core source as ignored, with the reason on each line. (#836)
- The net8.0, net9.0 and net10.0 test slots now use xunit.runner.visualstudio 3.0.1. The net6.0/net7.0 and .NET Framework test slots stay on 2.8.2, capped below 3.0.0, because runner 3.x drops those frameworks. (#757)

## [0.9.0] - 2026-10-09

### Breaking changes

- `Wolfgang.DbContextBuilder-Core` is no longer published. Versions up to 0.8.1 stay on NuGet and keep resolving; move to `Wolfgang.DbContextBuilder-Core-EF6` for EF Core 6 or `Wolfgang.DbContextBuilder-Core-EF10` for net10.0 — the types and namespaces are unchanged, so it is a package-reference swap. (#432)

### Added

- Every package now carries a `THIRD-PARTY-NOTICES.md` at its root that lists the name, version, licence, copyright and project URL of each NuGet dependency it pulls in. The file is generated at release time from that package's own dependency closure. (#473)

### Fixed

- `-Core-EF8`, `-Core-EF9` and `-Core-EF10` now require at least EF Core 8.0.31, 9.0.20 and 10.0.12 (up from 8.0.25, 9.0.14 and 10.0.5). A project that doesn't reference EF Core directly now restores the latest servicing patch. Upper bounds are unchanged, so each package still stays on its own EF Core major. (#476)
- `SeedWithRandom` no longer throws "another instance with the same key value is already being tracked" when the random entity creator leaves a store-generated primary key at its default (0), as most creators do. The unique-key handling from the previous fix kept 0 for one entity and numbered the rest from 1, and EF then generated 1 for the entity at 0. On a key EF generates, every seeded entity left unset (at the property's sentinel: 0, or the value set with `HasSentinel` on EF Core 8+) now gets the lowest unused value, as EF would have given it; on a key EF never generates, 0 stays an ordinary value. (#530)
- `SeedWithRandom` no longer fails intermittently with "another instance with the same key value is already being tracked". A random entity creator fills integer primary keys like any other integer, so two entities could share a key; the chance grew with the count, to about 5% at 100 entities. Randomly seeded entities now keep their random key only while it is unique; a colliding one gets the lowest unused value. Keys given via `SeedWith` are never changed, and foreign keys follow the final keys. (#515)
- `UseSqlite()` and `UseSqliteForMsSqlServer()` now leave exactly one `IModelCustomizer` registered, instead of also keeping EF Core's default one, and selecting SQLite again no longer re-registers EF Core's SQLite services. (#549)

### Internal

- The classic EF6 package's AutoFixture random-entity creator now sets up recursion handling once, through its `NoCircularReferencesCustomization`, instead of also repeating the same two behavior changes by hand. Behavior is unchanged. (#531)
- Multi-target projects no longer use implicit or global usings; every source file now declares the `using` directives it needs on every target framework. No behaviour or public API change. (#441)

## [0.8.1] - 2026-08-22

Maintenance release — patch-safe dependency bumps, Code Scanning noise-floor
cleanup, and PublicAPI baseline reconciliation. No source-code or public-API
surface changes; drop-in replacement for 0.8.0.

### Changed

- Bumped `SQLitePCLRaw.lib.e_sqlite3` `3.50.3` → `3.53.3` across all Core /
  Core-EF6..10 src packages. (#384)
- Bumped `Microsoft.NET.Test.Sdk` to `18.9.0` on every net8.0+ test/example path
  (net6.0/net7.0 branches keep `17.8.0`, which is the last Test.Sdk line that
  supports those target frameworks). (#384)
- Bumped `System.Formats.Asn1` and `System.Text.Json` `10.0.9` → `10.0.11` in
  the EF7 AdventureWorks demo project. (#384)
- Bumped `Microsoft.CodeAnalysis.PublicApiAnalyzers` `3.3.4` → `5.6.0` in
  `Directory.Build.props`. Aligns with the fleet-standard analyzer version
  (matches ETL-Xml). (#385)
- Gated the `PublicApiAnalyzers` `PackageReference` on
  `Exists('PublicAPI.Shipped.txt')` so the analyzer is only loaded on src
  projects that opt in — mirrors the pattern already used for the sibling
  `AdditionalFiles` block and prevents ~433 spurious `RS0016` / `RS0037`
  findings on tests and benchmarks under `jb inspectcode`'s Roslyn hosting.
  (#388)
- Folded 60 previously-shipped-but-un-declared public symbols across five
  src projects (Core, EF6, Abstractions, AutoFixture, Bogus) into their
  respective `PublicAPI.Shipped.txt` — 39 in-place annotation fixups
  (`!` / `?` markers required by `#nullable enable`) plus 21 new
  declarations promoted from Unshipped for 0.8.1. Zero source-code
  changes; strictly a metadata reconciliation of what was already public
  since 0.7.0 (`UseSeedProfile`, `UseDiagnosticOutput`,
  `UseCustomRandomEntityCreator`, `DbSetAssertions.Should`,
  `DbContextAssertionsExtensions.Should`, `UseSqlite<TDbContext>`,
  `UseSqliteForMsSqlServer<TDbContext>`, and the whole
  `DbSetAssertions<TEntity>` type surface). Also synced the five
  `-Core-EF{6,7,8,9,10}` sibling packages' `Shipped.txt` to match `-Core`
  (they compile the same source via `<Compile Include>` links, so their
  assemblies expose an identical public surface), and declared the
  type-forwarded `ICreateRandomEntities.CreateRandomEntities<TEntity>`
  method that Core forwards from `.Abstractions` via
  `[assembly: TypeForwardedTo]`. (#389, #390)

### Fixed

- **InspectCode Code Scanning noise floor** — brought open alert count on
  `main` from ~2,999 down toward zero without introducing solution-wide
  blanket suppressions. Root cause was a file-naming trap: the shared
  ReSharper settings file was named `Wolfgang.DbContextBuilder.sln.DotSettings`
  while the solution is `.slnx`, so `jb inspectcode` never loaded it and no
  noise floor existed. Renamed to `Wolfgang.DbContextBuilder.slnx.DotSettings`;
  scoped suppressions where legitimately warranted (per-project
  `AdventureWorks-EF*.csproj.DotSettings` for EF-scaffolded generated code;
  per-file `#pragma warning disable EF1001` on the three files that
  intentionally wrap EF Core internals; a folder `.editorconfig` entry for
  CS8632 under `Models/Generated/*.cs`); solution-wide suppression kept
  only for the `RS0016` / `RS0036` / `RS0037` false positives caused by
  `jb inspectcode` not forwarding `PublicAPI.*.txt` as `AdditionalFiles`.
  Residual real findings — `S3267` (`foreach + if` → LINQ `FirstOrDefault`
  in `DbContextBuilder.FindPrincipal`), `S2971` (`ToList` → `AsEnumerable`
  in test harness), redundant type arguments, redundant nullable
  suppressions after `Assert.NotNull`, and a duplicate no-op test — were
  fixed in place. (#377, #379, #380, #381, #382)

## [0.8.0] - 2026-06-26

### Added

- New **`Wolfgang.DbContextBuilder.AutoFixture`** package — the AutoFixture-backed
  `ICreateRandomEntities` (now public `AutoFixtureRandomEntityCreator`) extracted from the EF
  Core packages, plus a `UseBogus()`-style `UseAutoFixture()` extension. Multi-targets
  net6.0–net10.0, each TFM referencing the matching `Wolfgang.DbContextBuilder-Core-EFx`, so the
  right EF Core version is pulled in automatically. (#349)
- New **`Wolfgang.DbContextBuilder.Bogus`** package — a Bogus-backed `ICreateRandomEntities`
  (`BogusRandomEntityCreator`) that auto-populates common scalar property types with
  realistic-looking fake values. Enable it with `builder.UseBogus()` (or
  `UseCustomRandomEntityCreator(new BogusRandomEntityCreator())`). Multi-targets net6.0–net10.0
  like the AutoFixture provider. (#118, #349)

- New **`Wolfgang.DbContextBuilder.Abstractions`** package containing `ICreateRandomEntities`,
  so add-on packages (the AutoFixture and Bogus random-data providers) can target the family
  without taking a dependency on a specific EF Core version.

- New `ISeedProfile<T>` and `DbContextBuilder<T>.UseSeedProfile(ISeedProfile<T>)` —
  reusable, named bundles of seed data that can be applied to any builder in one call.
  Multiple profiles accumulate, so common setups can be shared across many test classes
  instead of being re-built in each. (#104)
- New `DbContextBuilder<T>.UseDiagnosticOutput(Action<string>)` — routes EF Core logs
  (including generated SQL) produced while building/seeding, plus a one-line seed summary,
  to a caller-supplied sink. Framework-agnostic: pass `testOutputHelper.WriteLine` in xUnit
  so the seeded context is visible in the log when a test fails. (#117)

### Changed

- **`SeedWithRandom` now reconciles foreign keys on the random entities** against the EF
  model at build time, so the random FK values no longer violate referential constraints
  (which matters for SQLite, which enforces them). For each foreign key on a randomly-seeded
  entity:
  - a **required** FK is wired to a seeded principal of its type when one is present (so seed
    the principals too, e.g. `.SeedWithRandom<Customer>(5).SeedWithRandom<Order>(20)`);
  - an **optional** FK with no seeded principal is set to `null`;
  - a **required** FK with no seeded principal is left as the random value (still fails on a
    constraint-enforcing provider — seed the principal).

  Reconciliation applies only to foreign keys exposed as CLR properties; shadow foreign keys
  (tracked by EF without a CLR property) are left untouched.

  **Behavior change to be aware of:** the foreign-key values on a randomly-seeded entity are
  no longer the raw random values the generator produced — a previously-random `SupplierId`
  may now be `null`, and a `CustomerId` may now match a seeded customer. Tests that asserted
  on those raw random FK values will see different values. Entities added with `SeedWith`
  (explicit) are never modified, so their FK values are preserved exactly. (#103)

- **BREAKING — the EF Core packages no longer bundle AutoFixture.** `SeedWithRandom<T>()` no
  longer falls back to a built-in AutoFixture provider; a random-entity provider must be
  configured first with `UseAutoFixture()` (new `Wolfgang.DbContextBuilder.AutoFixture`
  package), `UseBogus()` (`Wolfgang.DbContextBuilder.Bogus`), or
  `UseCustomRandomEntityCreator(...)`. Calling `SeedWithRandom` with no provider configured now
  throws `InvalidOperationException` with a message naming the provider packages. **Upgrading
  from 0.7.x:** add the `Wolfgang.DbContextBuilder.AutoFixture` package and call
  `.UseAutoFixture()` (or switch to `.UseBogus()`) on any builder that uses `SeedWithRandom`;
  code that never calls `SeedWithRandom` is unaffected. The namespace is unchanged
  (`Wolfgang.DbContextBuilderCore`), so only a new package reference is required. The classic
  `Wolfgang.DbContextBuilder-EF6` (Entity Framework 6) package is **not** affected and keeps its
  built-in AutoFixture provider. (#349)

### Fixed

- Re-selecting a database provider on a builder (e.g. `UseSqlite()` then `UseInMemory()`, or
  calling a SQLite extension twice) now disposes the previously-configured creator instead of
  abandoning it — the prior `SqliteDbContextCreator`'s open in-memory connection is no longer
  leaked.
- `SqliteModelCustomizer.OverrideManyToManyTableHandling` is now initialized in the constructor
  rather than lazily in the getter, removing a `??=` race that could allocate duplicate default
  delegates during concurrent model customization (matching the other override delegates fixed
  in 0.7.0).

### Removed

- **BREAKING — `UseAutoFixture()` and `AutoFixtureRandomEntityCreator` moved out of the EF Core
  packages** into the new `Wolfgang.DbContextBuilder.AutoFixture` package. The
  `AutoFixtureRandomEntityCreator` type (and its customizations) are now public there. Code
  calling `UseAutoFixture()` only needs to add the new package reference. (#349)

### Deprecated

### Security

## [0.7.0] - 2026-06-20

### Added

- New `Wolfgang.DbContextBuilderCore.Assertions` namespace providing a small fluent,
  chainable assertion surface for verifying the state of a `DbSet<T>` in tests:
  `HaveCount`, `BeEmpty`, `NotBeEmpty`, `Contain`, `NotContain`, `AllSatisfy`. Obtain
  the assertion chain via `dbSet.Should()` or `queryable.Should()`. Failures throw
  `DbContextAssertionException` with an entity-typed message. (#106)
- New `DbContextBuilder<T>.SeedWith<TEntity>(TEntity entity)` singleton overload that
  avoids the one-element array allocation of the existing `params` overload — useful
  in tests that seed many single rows.
- New `DocFX` content pages (`docs/introduction.md`, `docs/getting-started.md`) and
  a Target Frameworks + API surface section in `README.md`.

### Changed

- `SqliteModelCustomizer` default delegate fields are now ctor-initialized rather than
  lazy-initialized in the property getter, eliminating a race that could allocate
  duplicate delegates when EF's model customization runs concurrently.
- `SqliteModelCustomizer.OverrideTableRenaming` default lambda no longer allocates
  a `$"{prefix}_"` interpolation per entity type — uses prefix-substring + separator
  char comparison instead.
- `DbContextBuilderSqliteExtensions`'s SQLite-already-registered check uses
  `typeof(SqliteOptionsExtension)` instead of matching the type's `FullName` string.
- New internal `DbContextActivator<TDbContext>` caches a compiled Expression-based
  factory delegate per closed generic, so each `BuildAsync` no longer pays the
  `Activator.CreateInstance` reflection cost. Used by both `InMemoryDbContextCreator`
  and `SqliteDbContextCreator`.
- XML doc sweep across Core + EF6: fixed stale `<exception cref>` claims, typos,
  truncated comments, malformed `<see cref></see>` tags, and literal `{T}` in
  `<returns>` (now `<typeparamref name="T"/>`).
- `DbContextBuilder<T>.SeedWith`, `UseInMemory`, `UseSqlite`, and
  `SqliteModelCustomizer.DefaultValueMap` now document their contracts
  (last-write-wins provider selection, insertion-order semantics, inheritance
  support, DI-singleton mutation hazard).

### Fixed

- EF6 (classic) `DbContextBuilder<T>.Build()` and `BuildAsync()` no longer leak the
  temporary seed-time `DbContext`. Both wrap it in `using` before returning the
  caller's context.
- `DbContextBuilder<T>.SeedWith<TEntity>(TEntity entity)` (singleton overload added
  this release) now rejects string elements per-item when passed a `List<string>` or
  other `IEnumerable<object>`-castable sequence, matching the params overload's
  `case string` behaviour.

### Removed

- Stale `<AssemblyVersion>1.0.0</AssemblyVersion>` from all 7 test csprojs (tests
  aren't shipped; let the SDK derive it).
- Dead test constant `TestConstants.MaxTestRuntimeMs` (zero references) and its
  associated stale `// TODO` comment.
- Commented-out `//IModelCustomizer modelCustomizer` parameter from the private
  `UseSqlite` extension.

### Deprecated

### Security

- Pinned `SQLitePCLRaw.lib.e_sqlite3` to `3.50.3` across the SQLite-enabled
  packages, above the `<= 2.1.11` range affected by GHSA-2m69-gcr7-jv3q
  (a vulnerability in the bundled SQLite native library). Consumers of the
  SQLite providers now restore the patched native library.

## [0.6.2] - 2026-05-31

Canonical maintenance round + binding-stability fix. No public API or
runtime behavior change vs v0.6.1 across any of the seven packages.

### Added

- **D8** — `verify-docs-build` job in `release.yaml` runs DocFX during
  the release pipeline before the NuGet push, so a docs build failure
  now blocks the package from shipping.
- **A1** — `PublicApiAnalyzers` scaffolding (analyzers activate when
  `PublicAPI.Shipped.txt` / `PublicAPI.Unshipped.txt` are present
  alongside a csproj).
- **CI3** — canonical NuGet package metadata: `Authors`, `Copyright`,
  `RepositoryType`, SourceLink, snupkg symbol packages, deterministic
  CI build flag, and `EmbedUntrackedSources` hoisted to
  `Directory.Build.props`.
- **T3** — Stryker mutation-testing workflow (`stryker.yaml`).
- **T1** — coverage report published to docs site.
- **S1** — CodeQL `security-extended` query pack.
- **D6** — versions.json preservation guard on the docs deploy.
- **D7** — docs build cache hygiene.
- `docs/DOCFX-VERSION-PICKER.md` documenting the version picker.

### Changed

- **C1** — fleet-wide template-drift sync: workflow files (`pr.yaml`,
  `release.yaml`, `docfx.yaml`, `codeql.yaml`,
  `build-all-versions.yaml`, `stryker.yaml`), `.editorconfig`,
  `BannedSymbols.txt`, `Directory.Build.props`, and per-context
  `tests/Directory.Build.props` consolidated to the canonical baseline.
- **Nullable** — `<Nullable>enable</Nullable>` consolidated into
  `Directory.Build.props` (was per-csproj); per-project opt-out via
  override still supported.
- **CI2** — Dependabot `github-actions` ecosystem added.
- **D3** — repo scripts hardened (`Setup-Labels.ps1`,
  `Fix-BranchRuleset.ps1`).

### Fixed

- **C4** — restored explicit `<AssemblyVersion>1.0.0.0</AssemblyVersion>`
  and added a prerelease-safe `<FileVersion>` (regex-strip property
  function) to every src csproj. The original C4 fanout had dropped
  these on the rationale that the hardcoded values were "stale"
  relative to released package versions — but that staleness was the
  correct binding-stability behaviour for libraries that ship a
  `net462` TFM. Without an explicit pin, SDK-derived `AssemblyVersion`
  would change on every minor/patch release, breaking .NET Framework
  consumers without a binding redirect. (See DateTime-Extensions v1.3.1
  for the post-mortem on what happens when this regression reaches a
  release.)

## [0.6.1] - 2026-05-09

### Changed
- Dependency-range bumps to consume the latest EF Core 9.x / 10.x patches.

No public API change vs `0.6.0`.

## [0.6.0] - 2026-05-03

### Changed
- Incremental EF Core targeting tweaks (per-package version-range
  alignment to the EF major being pinned).

No public API change vs `0.5.0`.

## [0.5.0] - 2026-05-03

### Changed
- Incremental EF Core targeting tweaks.

No public API change vs `0.4.0`.

## [0.4.0] - 2026-05-02

### Changed
- Dependency-range updates across all seven `Wolfgang.DbContextBuilder-*`
  packages.

No public API change vs `0.3.3`.

## [0.3.3] - 2025-12-09

### Changed
- EF Core package dependency version ranges updated

## [0.3.2] - 2025-10-29

### Changed
- EF Core package dependency version ranges updated

## [0.3.1] - 2025-10-28

### Changed
- EF Core package dependency version ranges updated

## [0.3.0] - 2025-10-28

### Added
- EF Core 10 support (`Wolfgang.DbContextBuilder-Core-EF10`)

## [0.2.0] - 2025-10-13

### Added
- Sqlite in-memory database support via `UseSqlite()` extension method
- `SqliteModelCustomizer` for Sqlite-specific model customization
- `SqliteForMsSqlServerModelCustomizer` for SQL Server model compatibility with Sqlite

## [0.1.0] - 2025-10-04

### Added
- Initial release
- Builder pattern for creating `DbContext` instances with in-memory databases
- `SeedWith<T>` for seeding specific test data
- `SeedWithRandom<T>` for seeding random test data via AutoFixture
- Support for EF Core 6, 7, 8, and 9
- Support for Entity Framework 6 (classic) on .NET Framework 4.6.2--4.8.1
- `Wolfgang.DbContextBuilder-EF6` package for Entity Framework 6

[Unreleased]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.10.0...HEAD
[0.10.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.8.1...v0.9.0
[0.8.1]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.6.2...v0.7.0
[0.6.2]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.3.3...v0.4.0
[0.3.3]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.3.2-rc1...v0.3.3
[0.3.2]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.3.1-rc1...v0.3.2-rc1
[0.3.1]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.3.0-rc1...v0.3.1-rc1
[0.3.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/compare/v0.2.0...v0.3.0-rc1
[0.2.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/releases/tag/v0.2.0
[0.1.0]: https://github.com/Chris-Wolfgang/DbContextBuilder/releases/tag/v0.1.0-prerelease
