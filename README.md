# DbContextBuilder

Uses the `Builder` pattern to create Entity Framework Core and classic Entity Framework `DbContext` instances using an in-memory database for testing purposes. With DbContextBuilder, you can easily set up a `DbContext` with predefined data, making it ideal for unit tests and integration tests without having to rely on an actual database whose data can be changed or deleted over time.

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.DbContextBuilder-Core-EF8.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF8)
[![NuGet downloads](https://img.shields.io/nuget/dt/Wolfgang.DbContextBuilder-Core-EF8.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF8)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/DbContextBuilder/pr.yaml?event=pull_request&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/DbContextBuilder/actions/workflows/pr.yaml)
[![Release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/DbContextBuilder/release.yaml?event=release&label=release&logo=github)](https://github.com/Chris-Wolfgang/DbContextBuilder/actions/workflows/release.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/DbContextBuilder)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Chris-Wolfgang/DbContextBuilder/badge)](https://scorecard.dev/viewer/?uri=github.com/Chris-Wolfgang/DbContextBuilder)

---

## 📦 Installation

DbContextBuilder ships as a family of packages — install the one that matches your EF flavor:

| Package | EF flavor | Notes |
|---|---|---|
| [`Wolfgang.DbContextBuilder-Core-EF6`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF6) | EF Core 6 | Pins EF Core 6 for projects on the LTS 6.x line. |
| [`Wolfgang.DbContextBuilder-Core-EF7`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF7) | EF Core 7 | Pins EF Core 7. |
| [`Wolfgang.DbContextBuilder-Core-EF8`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF8) | EF Core 8 | Pins EF Core 8 (LTS). |
| [`Wolfgang.DbContextBuilder-Core-EF9`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF9) | EF Core 9 | Pins EF Core 9. |
| [`Wolfgang.DbContextBuilder-Core-EF10`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF10) | EF Core 10 | Pins EF Core 10. |
| [`Wolfgang.DbContextBuilder-Core-EF11`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-Core-EF11) | EF Core 11 | Pins EF Core 11. |
| [`Wolfgang.DbContextBuilder-EF6`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder-EF6) | Classic EF 6 (non-Core) | For applications still on `System.Data.Entity` / EF 6.x. |

> **`Wolfgang.DbContextBuilder-Core` is retired.** Versions up to 0.8.1 remain on NuGet and keep
> resolving, but no new versions are published. It paired net10.0 with EF Core 6, which suited
> nobody: if you are on **EF Core 6** move to `Wolfgang.DbContextBuilder-Core-EF6`, and if you are
> on **net10.0** move to `Wolfgang.DbContextBuilder-Core-EF10`. The types and namespaces are
> unchanged, so the migration is a package-reference swap.

Random-data and shared add-on packages (install alongside your EF Core package):

| Package | Role |
|---|---|
| [`Wolfgang.DbContextBuilder.AutoFixture`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder.AutoFixture) | AutoFixture-backed random data. Adds `.UseAutoFixture()` for `SeedWithRandom`. |
| [`Wolfgang.DbContextBuilder.Bogus`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder.Bogus) | Bogus-backed random data (realistic fake values). Adds `.UseBogus()`. |
| [`Wolfgang.DbContextBuilder.Abstractions`](https://www.nuget.org/packages/Wolfgang.DbContextBuilder.Abstractions) | Shared `ICreateRandomEntities` abstraction, EF-Core-version-independent. Every `-Core-EF*` package and both random-data packages reference it, so you rarely install it yourself. |

The classic `-EF6` package does not use Abstractions: it has its own `Wolfgang.DbContextBuilderEF6.ICreateRandomEntities` with the same contract ([ADR-0004](docs/adr/0004-ef6-keeps-its-own-icreaterandomentities.md)).

```bash
# Pick whichever matches your project's EF version, plus a random-data provider
dotnet add package Wolfgang.DbContextBuilder-Core-EF8
dotnet add package Wolfgang.DbContextBuilder.AutoFixture   # or .Bogus
```

## 🎯 Supported Frameworks

Each package targets the .NET runtimes its EF version requires:

| Package | Target Frameworks |
|---|---|
| `Wolfgang.DbContextBuilder-Core-EF6` | `net6.0` |
| `Wolfgang.DbContextBuilder-Core-EF7` | `net7.0` |
| `Wolfgang.DbContextBuilder-Core-EF8` | `net8.0` |
| `Wolfgang.DbContextBuilder-Core-EF9` | `net9.0` |
| `Wolfgang.DbContextBuilder-Core-EF10` | `net10.0` |
| `Wolfgang.DbContextBuilder-Core-EF11` | `net11.0` |
| `Wolfgang.DbContextBuilder-EF6` (classic) | `net462; net47; net471; net472; net48; net481` |
| `Wolfgang.DbContextBuilder.Abstractions` | `netstandard2.0; net10.0; net11.0` |
| `Wolfgang.DbContextBuilder.AutoFixture` | `net6.0; net7.0; net8.0; net9.0; net10.0; net11.0` |
| `Wolfgang.DbContextBuilder.Bogus` | `net6.0; net7.0; net8.0; net9.0; net10.0; net11.0` |

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 📚 Documentation

- **GitHub Repository:** [https://github.com/Chris-Wolfgang/DbContextBuilder](https://github.com/Chris-Wolfgang/DbContextBuilder)
- **API Documentation:** https://Chris-Wolfgang.github.io/DbContextBuilder/ (the EF Core packages
  and the random-data providers; the classic `Wolfgang.DbContextBuilder-EF6` package has no API pages
  there, see below)
- **CHANGELOG:** [CHANGELOG.md](CHANGELOG.md)
- **Contributing Guide:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **DocFX Version Picker Troubleshooting:** [docs/DOCFX-VERSION-PICKER.md](docs/DOCFX-VERSION-PICKER.md)
- **Benchmark trends (pushes to `main` that change `src/` or `benchmarks/`):** https://Chris-Wolfgang.github.io/DbContextBuilder/dev/bench/
- **Mutation-testing report:** https://Chris-Wolfgang.github.io/DbContextBuilder/dev/stryker/

---

## ✨ Features

- **In-memory `DbContext` for tests.** By default, DbContextBuilder uses the EF Core InMemory provider. Switch to SQLite in-memory, which enforces relational constraints, with `.UseSqlite()` or `.UseSqliteForMsSqlServer()`. To add provider-independent options, such as `.EnableSensitiveDataLogging()` or interceptors, pass your own `DbContextOptionsBuilder` with `.UseDbContextOptionsBuilder(...)`. The builder still applies the provider selected above, so a builder already configured for another provider is rejected by EF Core.

- **Seed with your own data** using `.SeedWith(...)` — accepts a single entity, a `params T[]`, or an `IEnumerable<T>`.

- **Seed with random data** using `.SeedWithRandom<T>(count)` to simulate real-world databases where additional rows beyond your test fixtures exist. Choose a random-data provider — `.UseAutoFixture()` (the `Wolfgang.DbContextBuilder.AutoFixture` package) or `.UseBogus()` (`Wolfgang.DbContextBuilder.Bogus`) — or plug in your own `ICreateRandomEntities` via `.UseCustomRandomEntityCreator(...)`.

- **Composable.** Chain `SeedWith`, `SeedWithRandom`, and provider options in any order, then call `.BuildAsync()` to materialize the `DbContext`.

- **Fluent assertions on seeded data.** `using Wolfgang.DbContextBuilderCore.Assertions;` adds `context.Products.Should()` (on a `DbSet<T>` or a filtered `IQueryable<T>`) with `HaveCount`, `BeEmpty`, `NotBeEmpty`, `Contain`, `NotContain` and `AllSatisfy`; a failure throws `DbContextAssertionException`.

---

## 🚀 Usage

```csharp
using Wolfgang.DbContextBuilderCore;

// Create a DbContext with seeded random data and your test data. Dispose the builder after the
// last context it built: it owns the provider resources (for SQLite, the in-memory connection).
using var builder = new DbContextBuilder<YourDbContext>();
await using var context = await builder
    // Pick a random-data provider (or .UseBogus()) so SeedWithRandom has a generator
    .UseAutoFixture()

    // Seed with 10 random entities
    .SeedWithRandom<YourEntity>(10)

    // Seed with specific data
    .SeedWith
    (
        new YourEntity
        {
            Id = 1,
            Name = "Test Entity"
        }
    )

    // Seed with 5 more random entities
    .SeedWithRandom<YourEntity>(5)

    // Build the DbContext instance
    .BuildAsync();

// Use the context in your tests
var sut = new YourService(context);
```

---

## 📖 API surface

The Core package exposes a small, focused surface. The full reference is on the [docs site](https://Chris-Wolfgang.github.io/DbContextBuilder/api/Wolfgang.DbContextBuilderCore.html); the most-used entry points are:

| Type / Method | What it does |
|---|---|
| `DbContextBuilder<T>` | The builder itself. Construct one per test, chain configuration, then call `BuildAsync()`. |
| `.UseInMemory()` | EF Core InMemory provider. Fastest, ignores relational constraints. |
| `.UseSqlite()` | SQLite in-memory provider. Enforces relational constraints. |
| `.UseSqliteForMsSqlServer()` | SQLite in-memory with a SQL-Server compatibility layer that flattens schema-qualified table names and rewrites SQL-Server-specific default-value SQL. |
| `.UseAutoFixture()` | Plug AutoFixture in as the random-entity generator (used by `SeedWithRandom`). Requires the `Wolfgang.DbContextBuilder.AutoFixture` package. |
| `.UseBogus()` | Plug Bogus in as the random-entity generator (realistic fake values). Requires the `Wolfgang.DbContextBuilder.Bogus` package. |
| `.UseCustomRandomEntityCreator(creator)` | Plug in any `ICreateRandomEntities` implementation. |
| `.UseCustomDbContextCreator(creator)` | Plug in any `ICreateDbContext` implementation, for a provider the builder does not ship. The builder takes ownership of it. |
| `.UseDbContextOptionsBuilder(opts)` | Bring your own `DbContextOptionsBuilder<T>` for provider-independent options (sensitive-data logging, interceptors). The selected provider (InMemory, SQLite or a custom creator's) is still applied on top. |
| `.UseSeedProfile(profile)` | Apply a reusable `ISeedProfile<T>` — a named bundle of seed data shareable across tests. Multiple profiles accumulate. |
| `.UseDiagnosticOutput(writeLine)` | Route EF Core logs (and a one-line seed summary) to a sink such as `testOutputHelper.WriteLine`. |
| `.SeedWith<TEntity>(...)` | Seed specific rows. Accepts a single entity, `params T[]`, or `IEnumerable<T>`. |
| `.SeedWithRandom<TEntity>(count, [func])` | Seed N random rows (requires a random-data provider). Optional `func` mutates each generated entity. |
| `.BuildAsync()` / `.BuildAsync(cancellationToken)` | Materialize the `DbContext` (dispose it with `await using`). The token is passed to the context creator, database creation and the seed save. The first call creates and seeds the database; later calls return new contexts over it. The builder owns the provider resources — for SQLite, the in-memory connection — so dispose the builder after the last context is done. |
| `SqliteModelCustomizer` | The model customizer `UseSqlite()` installs, with hooks: `OverrideTableRenaming`, `OverrideDefaultValueHandling`, `OverrideComputedValueHandling`, `OverrideManyToManyTableHandling`, `DefaultValueMap`. |
| `SqliteForMsSqlServerModelCustomizer` | The customizer `UseSqliteForMsSqlServer()` installs: derives from `SqliteModelCustomizer`, maps `(getdate())` / `(newid())` defaults to SQLite and drops other SQL Server default and computed SQL. |
| `.Should()` (namespace `Wolfgang.DbContextBuilderCore.Assertions`) | Fluent assertions on a `DbSet<T>` or `IQueryable<T>` (`DbSetAssertions<T>`): `HaveCount`, `BeEmpty`, `NotBeEmpty`, `Contain`, `NotContain`, `AllSatisfy`, each with an optional trailing `CancellationToken`. Failures throw `DbContextAssertionException`. |
| `ICreateDbContext` / `ICreateRandomEntities` | Extension points for plugging in your own provider (`UseCustomDbContextCreator`) or random-entity generator (`UseCustomRandomEntityCreator`). `ICreateDbContext.CreateDbContextAsync(optionsBuilder, cancellationToken)` has a default implementation that checks the token and calls the original overload, so existing creators keep working; override it to pass the token on. |



## 🛠️ Building from Source

### Prerequisites
- [.NET SDK](https://dotnet.microsoft.com/download) - 11.0 (pinned by `global.json`); see *Supported Frameworks* for the targets that are built
- [PowerShell 7](https://github.com/PowerShell/PowerShell) (`pwsh`) for the scripts under `scripts/`

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Chris-Wolfgang/DbContextBuilder.git
cd DbContextBuilder

# Restore dependencies
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run tests
dotnet test --configuration Release

# Run code formatting
pwsh ./scripts/format.ps1

# Run the PR workflow's Windows stage locally (build, tests on every TFM, coverage gates, DevSkim, gitleaks)
pwsh ./scripts/build-pr.ps1
```

### CI test matrix

Every pull request runs the tests on five legs, each over the target frameworks that runtime supports there:

| Leg | Runner | Target frameworks |
|---|---|---|
| Stage 1: Linux x64 (coverage gate) | `ubuntu-latest` | net6.0 and later |
| Stage 2: Windows x64 | `windows-latest` | every TFM, .NET Framework 4.6.2-4.8.1 included |
| Stage 3: macOS ARM64 | `macos-latest` | net6.0 and later |
| Stage 4: Linux ARM64 | `ubuntu-24.04-arm` | net6.0 and later |
| Stage 5: Windows ARM64 | `windows-11-arm` | net6.0 and later (.NET Framework runs on Stage 2) |

Coverage is gated once, on Stage 1; the other legs prove the tests pass there.

## 🔐 Verify the build

Every release publishes a signed SLSA build-provenance attestation, a CycloneDX
SBOM, and the reproducible-build assets `SHA256SUMS.txt` and `BUILD-MANIFEST.txt`
alongside the NuGet packages. See
[SECURITY.md § Verifying the supply chain](SECURITY.md#verifying-the-supply-chain)
to verify a downloaded package came from this repository's CI, and
[docs/REPRODUCIBLE-BUILD.md](docs/REPRODUCIBLE-BUILD.md) to independently rebuild
a release from source and compare hashes.
