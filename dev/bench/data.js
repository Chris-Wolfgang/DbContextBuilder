window.BENCHMARK_DATA = {
  "lastUpdate": 1796700385603,
  "repoUrl": "https://github.com/Chris-Wolfgang/DbContextBuilder",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6ca7e65aeb5d6f2424c2f63b941382a208f0353",
          "message": "Release v0.6.2: canonical maintenance round + AssemblyVersion fix (#242)\n\n## Summary\n\nCuts v0.6.2 across all seven packages. Supersedes the stacked\n`canonical-protected` (#233) and `protected/d8-verify-docs-build-fleet`\n(#240) PRs — both are folded into this single vNext-→-main merge along\nwith the `fix/restore-assemblyversion` work (#241, already merged into\nvNext).\n\nThe library binary's public API and runtime behavior are unchanged\nfrom v0.6.1; this is canonical CI/docs/metadata work plus the C4\nbinding-stability fix.\n\n## Scope folded into v0.6.2\n\n### Added\n- **D8** verify-docs-build job in `release.yaml`\n- **A1** PublicApiAnalyzers scaffolding + baselined\n`PublicAPI.Shipped.txt` for all 7 src csprojs\n- **CI3** canonical NuGet metadata (Authors/Copyright/SourceLink/snupkg)\n- **T3** Stryker mutation-testing workflow\n- **T1** coverage report published to docs\n- **S1** CodeQL security-extended query pack\n- **D6** versions.json preservation guard\n- **D7** docs build cache hygiene\n- `docs/DOCFX-VERSION-PICKER.md`\n\n### Changed\n- **C1** fleet template-drift sync\n- `<Nullable>enable</Nullable>` consolidated into\n`Directory.Build.props`\n- **CI2** Dependabot `github-actions` ecosystem\n- **D3** script hardening\n\n### Fixed\n- **C4** explicit `<AssemblyVersion>1.0.0.0</AssemblyVersion>` +\nprerelease-safe `<FileVersion>` restored across all 7 src csprojs\n(binding stability for .NET Framework consumers)\n\n## Multi-project pack flow\n\nAll 7 `<Version>` values bumped 0.6.1 → 0.6.2 in lockstep. Each csproj\nproduces its own `.nupkg`; `release.yaml` validates the tag against\n**any** csproj's `<Version>`, so the single `v0.6.2` tag covers all\nseven packages.\n\n## Post-merge\n\n1. Tag `v0.6.2` and publish a GitHub Release (release.yaml then fires)\n2. Verify 7 .nupkg uploads to NuGet (~5 min for index)\n3. Delete vNext branch\n4. Close maintenance issues this release delivers\n## Closes (canonical work delivered)\n\n- Closes #204 (C1 template drift)\n- Closes #207 (C4 version metadata)\n- Closes #214 (T1 coverage on docs)\n- Closes #216 (T3 Stryker)\n- Closes #217 (D — Standardize README)\n- Closes #218 (D — CHANGELOG exists)\n- Closes #222 (D8 verify docs build at release)\n- Closes #223 (D6 versions.json preservation)\n- Closes #224 (D — version selector)\n- Closes #225 (S1 CodeQL security-extended)\n- Closes #226 (S2 GitHub Actions hardening)\n- Closes #228 (A1 PublicApiAnalyzers)\n- Closes #229 (CI3 NuGet package quality)\n- Closes #230 (CI2 Dependabot github-actions)",
          "timestamp": "2026-05-31T17:20:34-04:00",
          "tree_id": "4187bcbf9bd077708c2d605002aac739f7bc4fb9",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/f6ca7e65aeb5d6f2424c2f63b941382a208f0353"
        },
        "date": 1780262524088,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 84933.63818359375,
            "unit": "ns",
            "range": "± 6517.311631609682"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 102244.68896484375,
            "unit": "ns",
            "range": "± 4493.18985229103"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 268361.49202473956,
            "unit": "ns",
            "range": "± 13679.40926898906"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 82087.29996744792,
            "unit": "ns",
            "range": "± 1553.199533229167"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 149103.88997395834,
            "unit": "ns",
            "range": "± 11459.429089246389"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 447258.7734375,
            "unit": "ns",
            "range": "± 54381.50477916145"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 79784.27799479167,
            "unit": "ns",
            "range": "± 1287.6105967079461"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 469187.3528645833,
            "unit": "ns",
            "range": "± 9487.40138324399"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 2577390.0052083335,
            "unit": "ns",
            "range": "± 499007.2037780411"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1385841fd8e36c53067bf2c4f89769b370794dbc",
          "message": "release: 0.7.0 (#333)\n\nRelease **0.7.0** — merges the accumulated `vNext` work to `main`.\n\n## Version\nAll seven `Wolfgang.DbContextBuilder-*` packages: **0.6.2 → 0.7.0**\n(MINOR — additive public API since 0.6.2).\n\n## Highlights since 0.6.2\n**Added**\n- `Wolfgang.DbContextBuilderCore.Assertions` — fluent `DbSet<T>`\nassertions (`HaveCount`, `BeEmpty`, `Contain`, `AllSatisfy`, …). (#106)\n- `SeedWith<TEntity>(TEntity)` singleton overload (avoids one-element\narray allocation).\n- DocFX content pages + README Target Frameworks / API surface section.\n\n**Changed / perf**\n- `SqliteModelCustomizer` delegate fields ctor-initialized (thread-safe;\nremoves a race).\n- `OverrideTableRenaming` default lambda no longer allocates a\nper-entity probe string.\n- Internal `DbContextActivator<T>` caches a compiled factory delegate\n(removes `Activator.CreateInstance` reflection cost per build).\n- Core + EF6 XML-doc and contract-documentation sweep.\n\n**Fixed**\n- EF6 Build/BuildAsync no longer leak the seed-time `DbContext`.\n- `SeedWith` singleton rejects string elements per-item.\n\n**Security**\n- Pinned `SQLitePCLRaw.lib.e_sqlite3` to `3.50.3`, above the `<= 2.1.11`\nrange affected by\n[GHSA-2m69-gcr7-jv3q](https://github.com/advisories/GHSA-2m69-gcr7-jv3q).\n\n**Tests / hygiene**\n- AdventureWorks EF8/9/10 scaffolds + test rewire to ProjectReference\n(closes #41/#42/#43, #235).\n- Deterministic `DbContext` disposal in unit tests (#329); empty-assert\n+ naming fixes (#330).\n\nFull detail in CHANGELOG `[0.7.0]`.\n\n## Closes\nCloses #235, #329, #330 (will fire on merge to `main`).\n\n---\n⚠️ Held for your review/merge per the no-auto-merge-to-main rule. After\nthis merges, I'll create the `v0.7.0` GitHub Release (`--target main`)\nso `release.yaml` publishes the packages.",
          "timestamp": "2026-06-20T20:54:24-04:00",
          "tree_id": "7937a0d8313254fe9210150f36c22e76f7ba6b2b",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/1385841fd8e36c53067bf2c4f89769b370794dbc"
        },
        "date": 1782003352677,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 100439.87504069011,
            "unit": "ns",
            "range": "± 2229.994450202619"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 125058.88948567708,
            "unit": "ns",
            "range": "± 2604.9992078832247"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 254662.19287109375,
            "unit": "ns",
            "range": "± 18915.061815580117"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 98535.30631510417,
            "unit": "ns",
            "range": "± 1872.5185486469647"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 177164.85872395834,
            "unit": "ns",
            "range": "± 19809.70970217595"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 494634.8987630208,
            "unit": "ns",
            "range": "± 19759.319108755386"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 98043.27164713542,
            "unit": "ns",
            "range": "± 448.36250390589925"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 535268.5813802084,
            "unit": "ns",
            "range": "± 46176.456268075766"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 2612791.6458333335,
            "unit": "ns",
            "range": "± 323536.4125628964"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef4505a47cfbb316beb8784be10409801caf0363",
          "message": "chore(deps): bump the github-actions group with 2 updates (#340)\n\nBumps the github-actions group with 2 updates:\n[actions/checkout](https://github.com/actions/checkout) and\n[softprops/action-gh-release](https://github.com/softprops/action-gh-release).\n\nUpdates `actions/checkout` from 6 to 7\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/actions/checkout/releases\">actions/checkout's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v7.0.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>block checking out fork pr for pull_request_target and workflow_run\nby <a href=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2454\">actions/checkout#2454</a></li>\n<li>Bump actions/publish-immutable-action from 0.0.3 to 0.0.4 in the\nminor-actions-dependencies group across 1 directory by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2458\">actions/checkout#2458</a></li>\n<li>Bump flatted from 3.3.1 to 3.4.2 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2460\">actions/checkout#2460</a></li>\n<li>Bump js-yaml from 4.1.0 to 4.2.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2461\">actions/checkout#2461</a></li>\n<li>Bump <code>@​actions/core</code> and\n<code>@​actions/tool-cache</code> and Remove uuid by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2459\">actions/checkout#2459</a></li>\n<li>upgrade module to esm and update dependencies by <a\nhref=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2463\">actions/checkout#2463</a></li>\n<li>Bump the minor-npm-dependencies group across 1 directory with 3\nupdates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2462\">actions/checkout#2462</a></li>\n<li>getting ready for checkout v7 release by <a\nhref=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2464\">actions/checkout#2464</a></li>\n<li>update error wording by <a\nhref=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2467\">actions/checkout#2467</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a href=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2454\">actions/checkout#2454</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/checkout/compare/v6.0.3...v7.0.0\">https://github.com/actions/checkout/compare/v6.0.3...v7.0.0</a></p>\n<h2>v6.0.3</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>Update changelog by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2357\">actions/checkout#2357</a></li>\n<li>fix: expand merge commit SHA regex and add SHA-256 test cases by <a\nhref=\"https://github.com/yaananth\"><code>@​yaananth</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2414\">actions/checkout#2414</a></li>\n<li>Fix checkout init for SHA-256 repositories by <a\nhref=\"https://github.com/yaananth\"><code>@​yaananth</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2439\">actions/checkout#2439</a></li>\n<li>Update changelog for v6.0.3 by <a\nhref=\"https://github.com/yaananth\"><code>@​yaananth</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2446\">actions/checkout#2446</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a href=\"https://github.com/yaananth\"><code>@​yaananth</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2414\">actions/checkout#2414</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/checkout/compare/v6...v6.0.3\">https://github.com/actions/checkout/compare/v6...v6.0.3</a></p>\n<h2>v6.0.2</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>Add orchestration_id to git user-agent when ACTIONS_ORCHESTRATION_ID\nis set by <a\nhref=\"https://github.com/TingluoHuang\"><code>@​TingluoHuang</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2355\">actions/checkout#2355</a></li>\n<li>Fix tag handling: preserve annotations and explicit fetch-tags by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2356\">actions/checkout#2356</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/checkout/compare/v6.0.1...v6.0.2\">https://github.com/actions/checkout/compare/v6.0.1...v6.0.2</a></p>\n<h2>v6.0.1</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>Update all references from v5 and v4 to v6 by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2314\">actions/checkout#2314</a></li>\n<li>Add worktree support for persist-credentials includeIf by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2327\">actions/checkout#2327</a></li>\n<li>Clarify v6 README by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2328\">actions/checkout#2328</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/checkout/compare/v6...v6.0.1\">https://github.com/actions/checkout/compare/v6...v6.0.1</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/actions/checkout/blob/main/CHANGELOG.md\">actions/checkout's\nchangelog</a>.</em></p>\n<blockquote>\n<h1>Changelog</h1>\n<h2>v7.0.0</h2>\n<ul>\n<li>Block checking out fork PR for pull_request_target and workflow_run\nby <a href=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2454\">actions/checkout#2454</a></li>\n<li>Bump actions/publish-immutable-action from 0.0.3 to 0.0.4 in the\nminor-actions-dependencies group across 1 directory by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2458\">actions/checkout#2458</a></li>\n<li>Bump flatted from 3.3.1 to 3.4.2 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2460\">actions/checkout#2460</a></li>\n<li>Bump js-yaml from 4.1.0 to 4.2.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2461\">actions/checkout#2461</a></li>\n<li>Bump <code>@​actions/core</code> and\n<code>@​actions/tool-cache</code> and Remove uuid by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2459\">actions/checkout#2459</a></li>\n<li>upgrade module to esm and update dependencies by <a\nhref=\"https://github.com/aiqiaoy\"><code>@​aiqiaoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2463\">actions/checkout#2463</a></li>\n<li>Bump the minor-npm-dependencies group across 1 directory with 3\nupdates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2462\">actions/checkout#2462</a></li>\n</ul>\n<h2>v6.0.3</h2>\n<ul>\n<li>Fix checkout init for SHA-256 repositories by <a\nhref=\"https://github.com/yaananth\"><code>@​yaananth</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2439\">actions/checkout#2439</a></li>\n<li>fix: expand merge commit SHA regex and add SHA-256 test cases by <a\nhref=\"https://github.com/yaananth\"><code>@​yaananth</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2414\">actions/checkout#2414</a></li>\n</ul>\n<h2>v6.0.2</h2>\n<ul>\n<li>Fix tag handling: preserve annotations and explicit fetch-tags by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2356\">actions/checkout#2356</a></li>\n</ul>\n<h2>v6.0.1</h2>\n<ul>\n<li>Add worktree support for persist-credentials includeIf by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2327\">actions/checkout#2327</a></li>\n</ul>\n<h2>v6.0.0</h2>\n<ul>\n<li>Persist creds to a separate file by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2286\">actions/checkout#2286</a></li>\n<li>Update README to include Node.js 24 support details and requirements\nby <a href=\"https://github.com/salmanmkc\"><code>@​salmanmkc</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2248\">actions/checkout#2248</a></li>\n</ul>\n<h2>v5.0.1</h2>\n<ul>\n<li>Port v6 cleanup to v5 by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2301\">actions/checkout#2301</a></li>\n</ul>\n<h2>v5.0.0</h2>\n<ul>\n<li>Update actions checkout to use node 24 by <a\nhref=\"https://github.com/salmanmkc\"><code>@​salmanmkc</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2226\">actions/checkout#2226</a></li>\n</ul>\n<h2>v4.3.1</h2>\n<ul>\n<li>Port v6 cleanup to v4 by <a\nhref=\"https://github.com/ericsciple\"><code>@​ericsciple</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2305\">actions/checkout#2305</a></li>\n</ul>\n<h2>v4.3.0</h2>\n<ul>\n<li>docs: update README.md by <a\nhref=\"https://github.com/motss\"><code>@​motss</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/1971\">actions/checkout#1971</a></li>\n<li>Add internal repos for checking out multiple repositories by <a\nhref=\"https://github.com/mouismail\"><code>@​mouismail</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/1977\">actions/checkout#1977</a></li>\n<li>Documentation update - add recommended permissions to Readme by <a\nhref=\"https://github.com/benwells\"><code>@​benwells</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2043\">actions/checkout#2043</a></li>\n<li>Adjust positioning of user email note and permissions heading by <a\nhref=\"https://github.com/joshmgross\"><code>@​joshmgross</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2044\">actions/checkout#2044</a></li>\n<li>Update README.md by <a\nhref=\"https://github.com/nebuk89\"><code>@​nebuk89</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2194\">actions/checkout#2194</a></li>\n<li>Update CODEOWNERS for actions by <a\nhref=\"https://github.com/TingluoHuang\"><code>@​TingluoHuang</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2224\">actions/checkout#2224</a></li>\n<li>Update package dependencies by <a\nhref=\"https://github.com/salmanmkc\"><code>@​salmanmkc</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/2236\">actions/checkout#2236</a></li>\n</ul>\n<h2>v4.2.2</h2>\n<ul>\n<li><code>url-helper.ts</code> now leverages well-known environment\nvariables by <a href=\"https://github.com/jww3\"><code>@​jww3</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/checkout/pull/1941\">actions/checkout#1941</a></li>\n<li>Expand unit test coverage for <code>isGhes</code> by <a\nhref=\"https://github.com/jww3\"><code>@​jww3</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/1946\">actions/checkout#1946</a></li>\n</ul>\n<h2>v4.2.1</h2>\n<ul>\n<li>Check out other refs/* by commit if provided, fall back to ref by <a\nhref=\"https://github.com/orhantoy\"><code>@​orhantoy</code></a> in <a\nhref=\"https://redirect.github.com/actions/checkout/pull/1924\">actions/checkout#1924</a></li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/9c091bb21b7c1c1d1991bb908d89e4e9dddfe3e0\"><code>9c091bb</code></a>\nupdate error wording (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2467\">#2467</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/1044a6dea927916f2c38ba5aeffbc0a847b1221a\"><code>1044a6d</code></a>\ngetting ready for checkout v7 release (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2464\">#2464</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/f0282184c7ce73ab54c7e4ab5a617122602e575f\"><code>f028218</code></a>\nBump the minor-npm-dependencies group across 1 directory with 3 updates\n(<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2462\">#2462</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/d914b262ffc244530a203ab40decab34c3abf34d\"><code>d914b26</code></a>\nupgrade module to esm and update dependencies (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2463\">#2463</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/537c7ef99cef6e5ddb5e7ff5d16d14510503801d\"><code>537c7ef</code></a>\nBump <code>@​actions/core</code> and <code>@​actions/tool-cache</code>\nand Remove uuid (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2459\">#2459</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/130a169078a413d3a5246a393625e8e742f387f6\"><code>130a169</code></a>\nBump js-yaml from 4.1.0 to 4.2.0 (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2461\">#2461</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/7d09575332117a40b46e5e020664df234cd416f3\"><code>7d09575</code></a>\nBump flatted from 3.3.1 to 3.4.2 (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2460\">#2460</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/0f9f3aa320cb53abeb534aeb54048075d9697a0e\"><code>0f9f3aa</code></a>\nBump actions/publish-immutable-action (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2458\">#2458</a>)</li>\n<li><a\nhref=\"https://github.com/actions/checkout/commit/f9e715a95fcd1f9253f77dd28f11e88d2d6460c7\"><code>f9e715a</code></a>\nblock checking out fork pr for pull_request_target and workflow_run (<a\nhref=\"https://redirect.github.com/actions/checkout/issues/2454\">#2454</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/actions/checkout/compare/v6...v7\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `softprops/action-gh-release` from 3.0.0 to 3.0.1\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/softprops/action-gh-release/releases\">softprops/action-gh-release's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v3.0.1</h2>\n<h2>3.0.1</h2>\n<ul>\n<li>maintenance release with updated dependencies</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/softprops/action-gh-release/blob/master/CHANGELOG.md\">softprops/action-gh-release's\nchangelog</a>.</em></p>\n<blockquote>\n<h2>3.0.1</h2>\n<ul>\n<li>maintenance release with updated dependencies</li>\n</ul>\n<h2>3.0.0</h2>\n<p><code>3.0.0</code> is a major release that moves the action runtime\nfrom Node 20 to Node 24.\nUse <code>v3</code> on GitHub-hosted runners and self-hosted fleets that\nalready support the\nNode 24 Actions runtime. If you still need the last Node 20-compatible\nline, stay on\n<code>v2.6.2</code>.</p>\n<h2>What's Changed</h2>\n<h3>Other Changes 🔄</h3>\n<ul>\n<li>Move the action runtime and bundle target to Node 24</li>\n<li>Update <code>@types/node</code> to the Node 24 line and allow future\nDependabot updates</li>\n<li>Keep the floating major tag on <code>v3</code>; <code>v2</code>\nremains pinned to the latest <code>2.x</code> release</li>\n</ul>\n<h2>2.6.2</h2>\n<h2>What's Changed</h2>\n<h3>Other Changes 🔄</h3>\n<ul>\n<li>chore(deps): bump picomatch from 4.0.3 to 4.0.4 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/775\">softprops/action-gh-release#775</a></li>\n<li>chore(deps): bump brace-expansion from 5.0.4 to 5.0.5 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/777\">softprops/action-gh-release#777</a></li>\n<li>chore(deps): bump vite from 8.0.0 to 8.0.5 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/781\">softprops/action-gh-release#781</a></li>\n</ul>\n<h2>2.6.1</h2>\n<p><code>2.6.1</code> is a patch release focused on restoring linked\ndiscussion thread creation when\n<code>discussion_category_name</code> is set. It fixes\n<code>[#764](https://github.com/softprops/action-gh-release/issues/764)</code>,\nwhere the draft-first publish flow\nstopped carrying the discussion category through the final publish\nstep.</p>\n<p>If you still hit an issue after upgrading, please open a report with\nthe bug template and include a minimal repro or sanitized workflow\nsnippet where possible.</p>\n<h2>What's Changed</h2>\n<h3>Bug fixes 🐛</h3>\n<ul>\n<li>fix: preserve discussion category on publish by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/765\">softprops/action-gh-release#765</a></li>\n</ul>\n<h2>2.6.0</h2>\n<p><code>2.6.0</code> is a minor release centered on\n<code>previous_tag</code> support for\n<code>generate_release_notes</code>,\nwhich lets workflows pin GitHub's comparison base explicitly instead of\nrelying on the default range.\nIt also includes the recent concurrent asset upload recovery fix, a\n<code>working_directory</code> docs sync,\na checked-bundle freshness guard for maintainers, and clearer\nimmutable-prerelease guidance where\nGitHub platform behavior imposes constraints on how prerelease asset\nuploads can be published.</p>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/718ea10b132b3b2eba29c1007bb80653f286566b\"><code>718ea10</code></a>\nrelease 3.0.1</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/f1a938b9d84ca9b770d0d8dfeb3e7285fe261e63\"><code>f1a938b</code></a>\nchore(deps): bump esbuild from 0.28.0 to 0.28.1 (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/802\">#802</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/0066ead0de7252b4876b36b5357fc3974619d36a\"><code>0066ead</code></a>\nchore(deps): bump vite from 8.0.14 to 8.0.16 (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/806\">#806</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/dc643cac6252aaa00c9b0b6c940d489cd7bf6b23\"><code>dc643ca</code></a>\nchore(deps): bump the npm group with 3 updates (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/805\">#805</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/85ee99b6b20742a3823a8a289ee5e6ceab44e8aa\"><code>85ee99b</code></a>\nchore(deps): bump actions/checkout in the github-actions group (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/804\">#804</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/9ed3cf9a6863b31f005d951c8d19de20628cf4eb\"><code>9ed3cf9</code></a>\nchore(deps): bump the npm group with 2 updates (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/800\">#800</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/3efcac8951299998593f871640ea8059d6818655\"><code>3efcac8</code></a>\nchore(deps): bump the npm group with 3 updates (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/798\">#798</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/05d6b9164aa74958de40b0179d6a773112fcdc7f\"><code>05d6b91</code></a>\nchore(deps): bump brace-expansion from 5.0.5 to 5.0.6 (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/797\">#797</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/403a5240f3837fa857f642062e05aad6bb3391ca\"><code>403a524</code></a>\nchore(deps): bump <code>@​types/node</code> from 24.12.2 to 24.12.3 in\nthe npm group (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/796\">#796</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/437e073e786973c6b6af97d9e445c41ae43b1d29\"><code>437e073</code></a>\nchore(deps): bump the npm group with 4 updates (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/792\">#792</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/softprops/action-gh-release/compare/b4309332981a82ec1c5618f44dd2e27cc8bfbfda...718ea10b132b3b2eba29c1007bb80653f286566b\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>",
          "timestamp": "2026-06-22T15:20:08-04:00",
          "tree_id": "073377fa8288dd57ed28389d82e86757092bb3a3",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/ef4505a47cfbb316beb8784be10409801caf0363"
        },
        "date": 1782156090048,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 93796.55794270833,
            "unit": "ns",
            "range": "± 452.1540363912172"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 117847.10807291667,
            "unit": "ns",
            "range": "± 354.62177234008203"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 246766.85872395834,
            "unit": "ns",
            "range": "± 16680.03815420537"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 97020.9825032552,
            "unit": "ns",
            "range": "± 1855.8486307044773"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 165595.94108072916,
            "unit": "ns",
            "range": "± 14822.753018231917"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 487520.1878255208,
            "unit": "ns",
            "range": "± 34370.11135444873"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 95713.52278645833,
            "unit": "ns",
            "range": "± 2501.5345202664125"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 479757.6510416667,
            "unit": "ns",
            "range": "± 5933.255732515048"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3124693.2395833335,
            "unit": "ns",
            "range": "± 926921.2396771321"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a6e9d63ef056180e1ebd200df19f191f7c62035",
          "message": "Bump the dotnet-dependencies group with 2 updates (#341)\n\nUpdated [Effort.EF6](http://entityframework-effort.net/) from 2.2.17 to\n2.2.18.\n\nUpdated\n[Meziantou.Analyzer](https://github.com/meziantou/Meziantou.Analyzer)\nfrom 3.0.104 to 3.0.108.\n\n<details>\n<summary>Release notes</summary>\n\n_Sourced from [Meziantou.Analyzer's\nreleases](https://github.com/meziantou/Meziantou.Analyzer/releases)._\n\n## 3.0.108\n\nNuGet package:\n<https://www.nuget.org/packages/Meziantou.Analyzer/3.0.108>\n\n## What's Changed\n* Add MA0206 for unnecessary braces in type declarations by @​meziantou\nin https://github.com/meziantou/Meziantou.Analyzer/pull/1191\n\n\n**Full Changelog**:\nhttps://github.com/meziantou/Meziantou.Analyzer/compare/3.0.107...3.0.108\n\n## 3.0.107\n\nNuGet package:\n<https://www.nuget.org/packages/Meziantou.Analyzer/3.0.107>\n\n## What's Changed\n* Add MA0205 rule to suggest using the XOR operator by @​meziantou in\nhttps://github.com/meziantou/Meziantou.Analyzer/pull/1192\n\n\n**Full Changelog**:\nhttps://github.com/meziantou/Meziantou.Analyzer/compare/3.0.106...3.0.107\n\n## 3.0.106\n\nNuGet package:\n<https://www.nuget.org/packages/Meziantou.Analyzer/3.0.106>\n\n## What's Changed\n* Add MA0204 to remove unnecessary partial modifiers by @​meziantou in\nhttps://github.com/meziantou/Meziantou.Analyzer/pull/1190\n\n\n**Full Changelog**:\nhttps://github.com/meziantou/Meziantou.Analyzer/compare/3.0.105...3.0.106\n\n## 3.0.105\n\nNuGet package:\n<https://www.nuget.org/packages/Meziantou.Analyzer/3.0.105>\n\n## What's Changed\n* Add MA0203 to flag `<returns>` tags on `void` methods by @​meziantou\nin https://github.com/meziantou/Meziantou.Analyzer/pull/1189\n\n\n**Full Changelog**:\nhttps://github.com/meziantou/Meziantou.Analyzer/compare/3.0.104...3.0.105\n\nCommits viewable in [compare\nview](https://github.com/meziantou/Meziantou.Analyzer/compare/3.0.104...3.0.108).\n</details>\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>",
          "timestamp": "2026-06-22T15:52:36-04:00",
          "tree_id": "80ed7ff579c2e65ec0404014376dae7e0f5a57ff",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/5a6e9d63ef056180e1ebd200df19f191f7c62035"
        },
        "date": 1782158036190,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 59804.08044433594,
            "unit": "ns",
            "range": "± 1677.2563072808655"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 75902.18570963542,
            "unit": "ns",
            "range": "± 49.43544290782432"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 127159.22705078125,
            "unit": "ns",
            "range": "± 14749.938086837754"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 61070.25439453125,
            "unit": "ns",
            "range": "± 1356.7250516762208"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 125047.6474609375,
            "unit": "ns",
            "range": "± 14057.376639719263"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 420913.591796875,
            "unit": "ns",
            "range": "± 54527.83415807784"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 60074.24654134115,
            "unit": "ns",
            "range": "± 1260.3678308676776"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 334978.21875,
            "unit": "ns",
            "range": "± 8114.926249967043"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1606794.1536458333,
            "unit": "ns",
            "range": "± 35960.302559366115"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a946b2add2314dc9343833d451276d6c00f018b",
          "message": "release: 0.8.0 — faker-agnostic Core + AutoFixture/Bogus provider packages (#360)\n\n# Release 0.8.0\n\nPromotes the accumulated `vNext` work to `main` for the **0.8.0**\nrelease. Full details in [CHANGELOG.md](CHANGELOG.md).\n\n## Highlights\n- **BREAKING (acceptable in 0.x): the EF Core packages are now\nfaker-agnostic.** `SeedWithRandom<T>()` no longer bundles AutoFixture —\nconfigure a provider first via `.UseAutoFixture()`, `.UseBogus()`, or\n`.UseCustomRandomEntityCreator(...)`; calling it with no provider throws\n`InvalidOperationException`. (#349)\n- **New packages:** `Wolfgang.DbContextBuilder.AutoFixture`\n(`.UseAutoFixture()`), `Wolfgang.DbContextBuilder.Bogus`\n(`.UseBogus()`), and `Wolfgang.DbContextBuilder.Abstractions` (shared\n`ICreateRandomEntities`). Both providers multi-target net6.0–net10.0.\n(#118, #349)\n- **`SeedWithRandom` reconciles foreign keys** on randomly-seeded\nentities against the model so random FKs don't violate referential\nconstraints. (#103)\n- **New builder APIs:** `UseSeedProfile(ISeedProfile<T>)` (#104) and\n`UseDiagnosticOutput(Action<string>)` (#117).\n- **Fixes:** SQLite creator leak on provider re-selection +\n`OverrideManyToManyTableHandling` init race (#353); a broken benchmark;\ndocs/metadata refresh.\n- The classic `Wolfgang.DbContextBuilder-EF6` (net462–481) package is\nunchanged and keeps its built-in AutoFixture.\n\n## Release mechanics\n- This is the release PR. Its gated CI runs the full **per-module\ncoverage gate across all TFMs** — the definitive check for\n`Core-EF6`/`Core-EF7`, which can't be measured on the dev machine (local\ncoverlet doesn't collect net6/net7).\n- After merge: tag + `gh release create v0.8.0 --target main` triggers\n`release.yaml` to pack/smoke-test/publish the 10 packages to NuGet.\n- `AssemblyVersion` stays pinned at `1.0.0.0` (net462 binding\nstability).\n\n## Post-publish follow-ups (separate PRs)\n- Bump `examples/` to 0.8.0 + a provider package (can't reference\npackages not yet on NuGet).\n- Clean up the EFx wrapper `PublicAPI.Shipped.txt` drift (pre-existing;\nRS0016 not enforced).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-06-26T17:15:42-04:00",
          "tree_id": "ce1b83f6a34c78c72053b4008c69423305f3aa26",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/3a946b2add2314dc9343833d451276d6c00f018b"
        },
        "date": 1782508650319,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 39572.50477091471,
            "unit": "ns",
            "range": "± 1508.3301235883343"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60004.768880208336,
            "unit": "ns",
            "range": "± 1514.2859651583003"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 255247.083984375,
            "unit": "ns",
            "range": "± 16223.843409977882"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 38347.824198404945,
            "unit": "ns",
            "range": "± 1779.2781722109019"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 130106.29134114583,
            "unit": "ns",
            "range": "± 4119.4557720047505"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 448750.087890625,
            "unit": "ns",
            "range": "± 46022.83175443801"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 37470.16621907552,
            "unit": "ns",
            "range": "± 1499.1709191553618"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 446238.6783854167,
            "unit": "ns",
            "range": "± 10666.990868126759"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3311628.6875,
            "unit": "ns",
            "range": "± 1340757.93781916"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58cccd9b482bf168a4d2a72ca42a979d913e5f6a",
          "message": "build(deps): bump the github-actions group with 2 updates (#371)\n\nBumps the github-actions group with 2 updates:\n[actions/setup-dotnet](https://github.com/actions/setup-dotnet) and\n[softprops/action-gh-release](https://github.com/softprops/action-gh-release).\n\nUpdates `actions/setup-dotnet` from 5 to 6\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/a98b56852c35b8e3190ac28c8c2271da59106c68\"><code>a98b568</code></a>\nchore(deps): bump <code>@​actions/cache</code> to 6.2.0 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/756\">#756</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/afb2931642fd907238eb71bce2da0dcc910b3553\"><code>afb2931</code></a>\nBump actions/checkout from 6.0.3 to 7.0.0 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/751\">#751</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/6df8cefd1440cf9313e76b8fdb8aaf90cfa745a3\"><code>6df8cef</code></a>\nMigrate to ESM and upgrade dependencies (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/752\">#752</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/actions/setup-dotnet/compare/v5...v6\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `softprops/action-gh-release` from 3.0.1 to 3.0.2\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/softprops/action-gh-release/releases\">softprops/action-gh-release's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v3.0.2</h2>\n<p><code>3.0.2</code> is a patch release focused on release reliability\nand compatibility. It\nreuses existing draft releases when publishing prereleases, supports\nreplacing\nrelease assets on Gitea, hardens streamed asset uploads, and provides\nclearer\nrelease-creation diagnostics. It also includes TypeScript, coverage, and\ntooling\nmaintenance merged since <code>3.0.1</code>.</p>\n<p>This release fixes <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/795\">#795</a>,\n<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/438\">#438</a>,\nand <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/803\">#803</a>.\nThe upload transport hardening covers the\nhistorical failure reported in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/790\">#790</a>,\nalthough current hosted Node 24 runners did\nnot reproduce it naturally. The diagnostics work is related to <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/786\">#786</a>\nand does not\nclaim a reproducible release-creation fix.</p>\n<h2>What's Changed</h2>\n<h3>Exciting New Features 🎉</h3>\n<ul>\n<li>feat: improve release error reporting and test coverage by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/813\">softprops/action-gh-release#813</a></li>\n</ul>\n<h3>Bug fixes 🐛</h3>\n<ul>\n<li>fix: publish existing draft releases as prereleases by <a\nhref=\"https://github.com/godfengliang\"><code>@​godfengliang</code></a>\nin <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/801\">softprops/action-gh-release#801</a></li>\n<li>fix: upload small checksum assets reliably by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/815\">softprops/action-gh-release#815</a></li>\n<li>fix: replace existing release assets on Gitea by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/816\">softprops/action-gh-release#816</a></li>\n<li>fix: clarify release creation 404 errors by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/817\">softprops/action-gh-release#817</a></li>\n</ul>\n<h3>Other Changes 🔄</h3>\n<ul>\n<li>chore(deps): upgrade TypeScript to 7 by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/812\">softprops/action-gh-release#812</a></li>\n<li>chore(deps): remove unused TypeScript tooling by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/814\">softprops/action-gh-release#814</a></li>\n<li>dependency, Node 24 pin, and CI maintenance merged since\n<code>3.0.1</code></li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/softprops/action-gh-release/blob/master/CHANGELOG.md\">softprops/action-gh-release's\nchangelog</a>.</em></p>\n<blockquote>\n<h2>3.0.2</h2>\n<p><code>3.0.2</code> is a patch release focused on release reliability\nand compatibility. It\nreuses existing draft releases when publishing prereleases, supports\nreplacing\nrelease assets on Gitea, hardens streamed asset uploads, and provides\nclearer\nrelease-creation diagnostics. It also includes TypeScript, coverage, and\ntooling\nmaintenance merged since <code>3.0.1</code>.</p>\n<p>This release fixes <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/795\">#795</a>,\n<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/438\">#438</a>,\nand <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/803\">#803</a>.\nThe upload transport hardening covers the\nhistorical failure reported in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/790\">#790</a>,\nalthough current hosted Node 24 runners did\nnot reproduce it naturally. The diagnostics work is related to <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/786\">#786</a>\nand does not\nclaim a reproducible release-creation fix.</p>\n<h2>What's Changed</h2>\n<h3>Exciting New Features 🎉</h3>\n<ul>\n<li>feat: improve release error reporting and test coverage by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/813\">softprops/action-gh-release#813</a></li>\n</ul>\n<h3>Bug fixes 🐛</h3>\n<ul>\n<li>fix: publish existing draft releases as prereleases by <a\nhref=\"https://github.com/godfengliang\"><code>@​godfengliang</code></a>\nin <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/801\">softprops/action-gh-release#801</a></li>\n<li>fix: upload small checksum assets reliably by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/815\">softprops/action-gh-release#815</a></li>\n<li>fix: replace existing release assets on Gitea by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/816\">softprops/action-gh-release#816</a></li>\n<li>fix: clarify release creation 404 errors by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/817\">softprops/action-gh-release#817</a></li>\n</ul>\n<h3>Other Changes 🔄</h3>\n<ul>\n<li>chore(deps): upgrade TypeScript to 7 by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/812\">softprops/action-gh-release#812</a></li>\n<li>chore(deps): remove unused TypeScript tooling by <a\nhref=\"https://github.com/chenrui333\"><code>@​chenrui333</code></a> in <a\nhref=\"https://redirect.github.com/softprops/action-gh-release/pull/814\">softprops/action-gh-release#814</a></li>\n<li>dependency, Node 24 pin, and CI maintenance merged since\n<code>3.0.1</code></li>\n</ul>\n<h2>3.0.1</h2>\n<ul>\n<li>maintenance release with updated dependencies</li>\n</ul>\n<h2>3.0.0</h2>\n<p><code>3.0.0</code> is a major release that moves the action runtime\nfrom Node 20 to Node 24.\nUse <code>v3</code> on GitHub-hosted runners and self-hosted fleets that\nalready support the\nNode 24 Actions runtime. <code>v2.6.2</code> was the final Node\n20-compatible release and is\nno longer maintained or supported.</p>\n<h2>What's Changed</h2>\n<h3>Other Changes 🔄</h3>\n<ul>\n<li>Move the action runtime and bundle target to Node 24</li>\n<li>Update <code>@types/node</code> to the Node 24 line and allow future\nDependabot updates</li>\n<li>Keep the floating major tag on <code>v3</code>; freeze\n<code>v2</code> at the final <code>v2.6.2</code> release</li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/3d0d9888cb7fd7b750713d6e236d1fcb99157228\"><code>3d0d988</code></a>\nrelease 3.0.2 (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/818\">#818</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/7e13ed4ac596a4adf801d3812be5a089356949aa\"><code>7e13ed4</code></a>\nfix: clarify release creation 404 errors (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/817\">#817</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/e6c70a53cf67373fbff7eeebca7782b4fe8f106c\"><code>e6c70a5</code></a>\nfix: replace existing release assets on Gitea (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/816\">#816</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/f3453378888d5ef6208e2788af1c5ba50d8a898d\"><code>f345337</code></a>\nfix: publish existing draft releases as prereleases (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/801\">#801</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/d8a89a206684ded8435bf16d6f698bf04ab05164\"><code>d8a89a2</code></a>\nfix: upload small checksum assets reliably (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/815\">#815</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/45ece40c3178522904ac6c51c21d8a4e3565f3c8\"><code>45ece40</code></a>\nchore(deps): remove unused TypeScript tooling (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/814\">#814</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/f6b913c3f95302d88e8ef7cb2859c2e7656aa01e\"><code>f6b913c</code></a>\nfeat: improve release error reporting and test coverage (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/813\">#813</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/15f193d7d8aa9623b5181913a31fafceb4e8cef9\"><code>15f193d</code></a>\nchore(deps): upgrade TypeScript to 7 (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/812\">#812</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/cc8268d46a81d57ec9b061f27b0dd68ebd7fb17f\"><code>cc8268d</code></a>\nchore(deps): bump actions/checkout in the github-actions group (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/810\">#810</a>)</li>\n<li><a\nhref=\"https://github.com/softprops/action-gh-release/commit/fd0ed1e85b6730f87f5c67d7355751c46ad513d6\"><code>fd0ed1e</code></a>\nchore(deps): bump the npm group with 3 updates (<a\nhref=\"https://redirect.github.com/softprops/action-gh-release/issues/811\">#811</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/softprops/action-gh-release/compare/718ea10b132b3b2eba29c1007bb80653f286566b...3d0d9888cb7fd7b750713d6e236d1fcb99157228\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>",
          "timestamp": "2026-07-23T22:42:48-04:00",
          "tree_id": "e528df696114506251939d464256e0bea8408659",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/58cccd9b482bf168a4d2a72ca42a979d913e5f6a"
        },
        "date": 1784861077523,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 35397.05407714844,
            "unit": "ns",
            "range": "± 2083.7013626866174"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 49800.64607747396,
            "unit": "ns",
            "range": "± 1425.6524181916886"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 225623.3359375,
            "unit": "ns",
            "range": "± 21532.228512809714"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 34617.22111002604,
            "unit": "ns",
            "range": "± 1813.7758123373808"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 127753.76432291667,
            "unit": "ns",
            "range": "± 25332.917961351977"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 459564.1373697917,
            "unit": "ns",
            "range": "± 70039.36006769638"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 35628.39784749349,
            "unit": "ns",
            "range": "± 2026.2669472463454"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 395485.4388020833,
            "unit": "ns",
            "range": "± 4039.507677043487"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 2861955.4661458335,
            "unit": "ns",
            "range": "± 759438.3559097871"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bde6b859f86a3fb503c80196581e084e4d2001a",
          "message": "chore(inspectcode): narrow EF1001 pragmas at intentional-internals sites (PR-3 of #377) (#381)\n\n## Summary\n\nPR-3 of the per-bucket #377 rework. **Stacked on #380 (PR-2)** — merge\nPR-1 → PR-2 → this in order.\n\nEF1001 fires on intentional consumption of EF Core internal APIs. This\nlibrary *is* a DbContext-builder that wraps EF's \\`ModelCustomizer\\` /\nservice-collection wiring, so touching internals is the library's whole\npurpose — but the diagnostic is correct for hand-written product code\nthat isn't in the wrapper layer. Suppress narrowly at each intentional\nsite, not globally.\n\n## The 74 EF1001 alerts by location\n\n| File | Alert count | Scope of fix |\n|---|--:|---|\n|\n\\`src/Wolfgang.DbContextBuilder-Core/DbContextBuilderSqliteExtensions.cs\\`\n| 1 (line 83) | Per-expression \\`#pragma\\` around the single\n\\`typeof(SqliteOptionsExtension)\\` check |\n|\n\\`tests/Wolfgang.DbContextBuilder-Core.Tests.Unit/SqliteModelCustomizerTests.cs\\`\n| 52 (52 distinct lines) | File-level \\`#pragma\\` — every test\nconstructs \\`ModelCustomizerDependencies\\` or exercises internal callers\n(\\`IDbSetFinder\\`, \\`IModelRuntimeInitializer\\`) because the *type under\ntest IS* the wrapper over the internal API |\n|\n\\`tests/Wolfgang.DbContextBuilder-Core.Tests.Unit/SqliteForMsSqlServerModelCustomizerTests.cs\\`\n| 21 (21 distinct lines) | Same pattern, file-level \\`#pragma\\` |\n\nEvery other test in the suite (and any future test of hand-written\nproduct code) still gets EF1001 enforced by the in-build analyzer.\n\n## Verified locally\n\n- \\`dotnet build src/Wolfgang.DbContextBuilder-Core/*.csproj -c Release\n-p:TreatWarningsAsErrors=true\\` → **0 Errors**\n- \\`dotnet build\ntests/Wolfgang.DbContextBuilder-Core.Tests.Unit/*.csproj -c Release\\` →\n**0 Errors**\n\n## Expected effect\n\n- After PR-1 + PR-2 land: ~119 alerts remain\n- After this PR: **~45 remaining**\n- PR-4: real triage of residual Sonar/MA/local-unused findings to reach\nthe #377 target of <25\n\n## Test plan\n\n- [ ] Stage 1 / 2 / 3 tests still pass (no accidental behavior change\nfrom the pragma placement)\n- [ ] \\`ReSharper InspectCode\\` PR check no longer reports EF1001 in\nthese files\n- [ ] After stack merges, verify alert count via \\`gh api\\`\n\n## References\n\n- Stacked on #380 (PR-2), which is stacked on #379 (PR-1)\n- Umbrella #377\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-17T22:48:25-04:00",
          "tree_id": "9a6287304167ff8e1c01cc809d570544bfe85c43",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/4bde6b859f86a3fb503c80196581e084e4d2001a"
        },
        "date": 1787021416668,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 34470.65779622396,
            "unit": "ns",
            "range": "± 3242.5513044954882"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 45529.01202392578,
            "unit": "ns",
            "range": "± 1392.5582093195833"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 247981.0021158854,
            "unit": "ns",
            "range": "± 14442.024058631061"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 34308.41190592448,
            "unit": "ns",
            "range": "± 2927.037807536611"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 142217.0439453125,
            "unit": "ns",
            "range": "± 34892.27635922694"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 471348.1223958333,
            "unit": "ns",
            "range": "± 75122.30506370359"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 33186.21518961588,
            "unit": "ns",
            "range": "± 2205.3310005350822"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 403307.4134114583,
            "unit": "ns",
            "range": "± 11859.030509402746"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 4223073.125,
            "unit": "ns",
            "range": "± 1322484.407452973"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "adb12bcb3086214c96a20928b06287acebfde805",
          "message": "chore(inspectcode): triage residual 41 alerts — real fixes + narrow suppressions (PR-4 of #377) (#382)\n\n## Summary\n\nFinal PR of the per-bucket #377 rework. **Stacked on #381 (PR-3)** —\nmerge PR-1 → PR-2 → PR-3 → this in order.\n\nAfter PR-1/2/3 land, ~45 alerts remain. This PR takes them down toward\nzero by **fixing real issues in code** first, and applying\n**narrow-scope suppressions** only where the code is correct and the\nwarning is genuinely wrong. Every suppression carries a justification.\n\n## Real code fixes (removed noise via correct changes)\n\n| Rule | Where | Change |\n|---|---|---|\n| \\`S3267\\` | \\`src/.../DbContextBuilder.cs:515\\` | \\`foreach { if...\nreturn }\\` → \\`FirstOrDefault(...)\\`; same behaviour, idiomatic LINQ |\n| \\`S2971\\` | \\`tests/.../DbContextBuilderTestsBase.cs:736\\` |\n\\`.ToList()\\` immediately followed by \\`.Select\\` → \\`.AsEnumerable()\\`;\ndrops the intermediate List allocation |\n| \\`S4144\\` | \\`tests/.../DbContextBuilderTestsBase.cs:1055\\` |\n**Removed duplicate test** — \\`_with_specified_values\\` was\nbyte-identical to \\`_with_specified_number_of_random_entities\\` right\nabove it; zero coverage lost. See \"Test change to review\" below. |\n| \\`S2325\\` |\n\\`tests/Wolfgang.DbContextBuilder-EF6.Tests.Unit/DbContextBuilderTests.cs:12\\`\n| \\`CreateDbContextBuilder\\` doesn't use \\`this\\` → \\`static\\` |\n| \\`S1481\\` × 3 | 3 files | \\`var sut = new ...\\` / \\`var unused = new\n...\\` (test's real assertion is \"construction doesn't throw\") → \\`_ =\nnew ...\\` |\n| \\`RedundantSuppressNullableWarningExpression\\` × 2 | 2 files |\n\\`row!.X\\` after \\`Assert.NotNull(row)\\` — \\`!\\` redundant with xUnit's\nNotNull annotation. Removed. |\n| \\`RedundantTypeArgumentsOfMethod\\` × 3 |\n\\`TestsWithSqliteAndAutoFixture.cs:516-518\\` | \\`.SeedWith<T>(x)\\` →\n\\`.SeedWith(x)\\` (T inferable) |\n| \\`RedundantUsingDirective\\` |\n\\`SqliteForMsSqlServerModelCustomizerTests.cs:2\\` | \\`using Moq;\\` only\nneeded under \\`#if EF_CORE_6\\` — wrapped in the same \\`#if\\` |\n| \\`MA0202\\` | \\`SqliteForMsSqlServerModelCustomizerTests.cs:24\\` |\n\\`#elif EF_CORE_7 \\|\\| EF_CORE_8\\` branch was identical to \\`#else\\` —\ncollapsed |\n\n## Narrow-scope suppressions (code correct, warning wrong)\n\nEvery suppression sits at the tightest scope that eliminates the FP.\n\n- **Test-model POCOs populated via reflection** — file-level \\`//\nReSharper disable UnusedAutoPropertyAccessor.Global\\` on 5 fixture files\n(\\`Models/TableWithDefaults.cs\\`, \\`Models/Category.cs\\`,\n\\`Models/Product.cs\\`, \\`CoverageWidget\\` in\n\\`SeedWithRandomCoverageTests.cs\\`, \\`TestClass\\` in\n\\`IgnoreVirtualMembersCustomizationTests.cs\\`). R# can't see reflection\nconsumers.\n- **\\`Sample\\` fixture in \\`BogusRandomEntityCreatorTests.cs\\`** —\npopulated by Bogus via reflection; file-level \\`// ReSharper disable\\`\nfor \\`UnusedMember.Local\\` + \\`UnusedAutoPropertyAccessor.Local\\` +\n\\`#pragma warning disable S3459\\`, scoped to the class only.\n- **BDN \\`[Params]\\` in benchmarks** — set by BenchmarkDotNet via\nreflection; per-line \\`// ReSharper disable once\nUnusedAutoPropertyAccessor.Global\\`.\n- **\\`WriteOnlyPropertyClass\\` in \\`IgnoreVirtualMembersTests.cs\\`** —\nthe write-only shape + unread backing field ARE the test fixture.\nPer-class \\`[SuppressMessage]\\` for \\`S2376\\` / \\`S4487\\` with\njustification.\n- **\\`NonVirtualMethod\\` in\n\\`IgnoreVirtualMembersCustomizationTests.cs\\`** — making it \\`static\\`\nwould defeat the \"virtual vs non-virtual\" contrast the test relies on.\nPer-line \\`#pragma warning disable S2325\\` with justification.\n- **\\`sut.SeedWith(new[] { \"Invalid value\" })\\`** — the explicit array\nliteral FORCES overload resolution to the params/array overload.\nPer-line \\`#pragma warning disable S3878\\` with justification.\n- **\\`ICreateRandomEntitiesTestsBase\\`** — deliberate name mirrors the\ninterface under test. \\`[SuppressMessage(\"Naming\", \"S101\")]\\` with\njustification.\n\n## Test change to review\n\nThe \\`S4144\\` fix **deleted\n\\`SeedWithRandom_int_func_TEntity_int_TEntity_seeds_DbContext_with_specified_values\\`**\nbecause it was byte-identical to the method right above it (no unique\nassertions). The name suggests it was intended to also assert on the\nseeded field values (\\`BusinessEntityId\\`, etc.) but the assertions were\nnever written. If a real \"specified values\" test is desired, please open\na follow-up — the deletion here only removes a duplicate that added zero\ncoverage.\n\n## Verified locally\n\n- \\`dotnet build src/... -c Release -p:TreatWarningsAsErrors=true\\` → 0\nErrors\n- \\`dotnet test tests/Wolfgang.DbContextBuilder-Core.Tests.Unit\\` →\n**86/86** pass on net6/7/8/9/10\n- \\`dotnet test tests/Wolfgang.DbContextBuilder.AutoFixture.Tests.Unit\\`\n→ **196/196** pass on all TFMs\n- \\`dotnet test tests/Wolfgang.DbContextBuilder.Bogus.Tests.Unit\\` →\n**7/7** pass on all TFMs\n\n## Expected effect (across the full stack)\n\n| Stage | Alerts remaining |\n|---|--:|\n| Before PR-1 (main) | 2,999 |\n| After PR-1 lands | ~2,501 |\n| After PR-2 lands | ~119 |\n| After PR-3 lands | ~45 |\n| **After this PR lands** | **~0-5** (any drift / SARIF lag) |\n\nWell under the #377 target of <25.\n\n## References\n\n- Stacked on #381 (PR-3), which is stacked on #380 (PR-2), which is\nstacked on #379 (PR-1)\n- Umbrella #377\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-17T22:50:28-04:00",
          "tree_id": "5a37baeb9acf35d6ed9174a2980244dfdd8b208c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/adb12bcb3086214c96a20928b06287acebfde805"
        },
        "date": 1787021539683,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 38276.395975748695,
            "unit": "ns",
            "range": "± 1120.4453529688826"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60140.4511311849,
            "unit": "ns",
            "range": "± 1642.1647257284894"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 249354.849609375,
            "unit": "ns",
            "range": "± 15501.313185754867"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 38736.564453125,
            "unit": "ns",
            "range": "± 1916.4719963031462"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 125173.39908854167,
            "unit": "ns",
            "range": "± 6076.9514160236495"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 475026.5221354167,
            "unit": "ns",
            "range": "± 23687.896651728366"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 38170.41141764323,
            "unit": "ns",
            "range": "± 1490.4609331395693"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 440871.6809895833,
            "unit": "ns",
            "range": "± 11086.597313800678"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3360423.1822916665,
            "unit": "ns",
            "range": "± 1449456.5392759745"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "343bd64c9be144b2d39b172a7c8b4bdac0d905b2",
          "message": "chore(deps): patch-safe NuGet bumps + version bump 0.8.0 → 0.8.1 (release vNext) (#384)\n\n## Summary\n\nOpens the \\`vNext\\` release integration branch for **0.8.1** and lands\nthe mechanical patch-safe NuGet bumps. Scope per pre-work confirmation:\npatch-safe 3rd-party bumps only + repo version bump; PATCH target (no\npublic API changes).\n\n## Package bumps\n\n| Package | Old | New | Where |\n|---|---|---|---|\n| \\`SQLitePCLRaw.lib.e_sqlite3\\` | 3.50.3 | 3.53.3 | 6 src csprojs\n(Core, Core-EF6/7/8/9/10) |\n| \\`System.Formats.Asn1\\` | 10.0.9 | 10.0.11 |\nextra-projects/AdventureWorks-EF7 |\n| \\`System.Text.Json\\` | 10.0.9 | 10.0.11 |\nextra-projects/AdventureWorks-EF7 |\n| \\`Microsoft.NET.Test.Sdk\\` | 17.13.0 → 18.9.0 | 5 net8+ single-TFM\ntest csprojs + the net8+ branch of every conditional multi-TFM test\ncsproj |\n| \\`Microsoft.NET.Test.Sdk\\` | 18.3.0 → 18.9.0 | EF6 (.NET Framework)\ntest csproj |\n| \\`Microsoft.NET.Test.Sdk\\` | 17.8.0 (net6/net7 branches) | **kept\nas-is** | Test.Sdk 17.14 dropped net6/net7 support (17.14.1 errors\nlocally with \"doesn't support net6.0\" / \"net7.0\"); 17.8.0 pin stays |\n\n## Repo version\n\nAll 10 src csprojs \\`<Version>\\`: **0.8.0 → 0.8.1** (patch).\n\n## Deliberately NOT in this PR\n\n- **\\`xunit.runner.visualstudio\\` 2.8.2** — kept. Fleet memory says\nrunner 3.x is xunit-2.x compatible (CLAUDE.md is stale on that pin), but\nthe bump is out of scope for a PATCH release.\n- **\\`examples/…\\` reference to \\`Wolfgang.DbContextBuilder-Core-EF8\\`\n0.7.0** — bump this AFTER 0.8.1 publishes (references what's actually on\nNuGet).\n- **\\`Wolfgang.Etl.Abstractions\\` 0.23.2** — this repo has zero\nconsumers of the ETL family; no dependency to add. (Confirmed with a\nfull-repo grep.)\n\n## Verified locally on vNext\n\n- \\`dotnet build src/... -c Release -p:TreatWarningsAsErrors=true\\` →\n**0 Errors**\n- \\`dotnet test tests/Wolfgang.DbContextBuilder-Core.Tests.Unit\\` →\n**86/86** pass on net6/7/8/9/10\n- \\`dotnet test tests/Wolfgang.DbContextBuilder.AutoFixture.Tests.Unit\\`\n→ **196/196** pass on net6/7/8/9/10\n- \\`dotnet test tests/Wolfgang.DbContextBuilder.Bogus.Tests.Unit\\` →\n**7/7** pass on net8/9/10\n- \\`dotnet build extra-projects/AdventureWorks-EF7\\` → **0 Errors**\n\n## Next steps toward 0.8.1\n\n- [ ] This PR lands on \\`vNext\\`\n- [ ] Any additional in-flight PRs stack on \\`vNext\\`\n- [ ] Bump examples reference to \\`Wolfgang.DbContextBuilder-Core-EF8\\`\n0.8.1 after publish\n- [ ] Update CHANGELOG.md\n- [ ] Merge \\`vNext\\` → \\`main\\`\n- [ ] Tag \\`v0.8.1\\` (user; you don't create releases)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-20T22:31:08-04:00",
          "tree_id": "ca187eba5651b0e3210c48dd314ed4185835136a",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/343bd64c9be144b2d39b172a7c8b4bdac0d905b2"
        },
        "date": 1787279581955,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 39126.19934082031,
            "unit": "ns",
            "range": "± 1458.2369141833326"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 62801.35017903646,
            "unit": "ns",
            "range": "± 1040.684024473429"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 283462.5638020833,
            "unit": "ns",
            "range": "± 59565.51823459239"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 39109.10245768229,
            "unit": "ns",
            "range": "± 1644.770310960203"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 126373.05875651042,
            "unit": "ns",
            "range": "± 5921.217109562603"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 473378.3528645833,
            "unit": "ns",
            "range": "± 28363.960561128322"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 39111.65946451823,
            "unit": "ns",
            "range": "± 1623.5224097271587"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 455122.6888020833,
            "unit": "ns",
            "range": "± 8454.763126875614"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3447379.9296875,
            "unit": "ns",
            "range": "± 1484848.554182034"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb510eba11292301ff750ebee67010bfdb22c9bb",
          "message": "build(publicapi): declare 60 missing symbols + fold Unshipped → Shipped for 0.8.1 (#389)\n\n## Summary\n\nCloses the residual 63 real \\`RS0016\\` + \\`RS0036\\` InspectCode alerts\non \\`main\\` **and** folds the resulting \\`Unshipped.txt\\` entries into\n\\`Shipped.txt\\` for the 0.8.1 release. Zero suppression.\n\nTwo commits:\n\n1. **Declare 60 missing/un-annotated symbols across 5 src projects**\n(previous commit)\n2. **Fold Unshipped → Shipped for 0.8.1 + sync -Core-EFx siblings to\n-Core** (new commit)\n\n## Root cause\n\nUnder PublicApiAnalyzers **3.3.4** (through v0.7.0), drift in PublicAPI\ndeclarations was emitted below \\`warning\\` severity and slipped past\n\\`TreatWarningsAsErrors=true\\` locally. The 0.7.0 additions —\n\\`UseSeedProfile\\`, \\`UseDiagnosticOutput\\`,\n\\`UseCustomRandomEntityCreator\\`, \\`DbSetAssertions.Should\\`,\n\\`UseSqlite<TDbContext>\\`, etc. — were never folded, and nullability\nannotations (\\`!\\` / \\`?\\`) were missing on many already-declared\nentries.\n\nPublicApiAnalyzers **5.6.0** (bumped in #385) still emits below-warning\nlocally, but under \\`jb inspectcode\\`'s Roslyn hosting they surface at\n\\`--severity=WARNING\\` and land in SARIF. Once #388 gated the analyzer\nto opt-in projects, the 63 real src-side findings were left in view.\n\n## Commit 1 — declare the missing surface\n\nEvery edit is either an **in-place annotation fixup** on an existing\n\\`Shipped.txt\\` line, or a **new declaration** appended to\n\\`Unshipped.txt\\`.\n\n| Project | Shipped fixups (`!`/`?` added) | Unshipped additions |\n|---|--:|--:|\n| Wolfgang.DbContextBuilder-Core          | 19 | 18 |\n| Wolfgang.DbContextBuilder-EF6           | 11 |  2 |\n| Wolfgang.DbContextBuilder.Abstractions  |  1 |  0 |\n| Wolfgang.DbContextBuilder.AutoFixture   |  6 |  1 |\n| Wolfgang.DbContextBuilder.Bogus         |  2 |  0 |\n| **Total**                               | **39** | **21** |\n\n## Commit 2 — fold Unshipped → Shipped for 0.8.1 + sync -Core-EFx\n\n**Fold**: the 21 entries in \\`Unshipped.txt\\` are promoted into\n\\`Shipped.txt\\` for the 0.8.1 release. Each \\`Unshipped.txt\\` is reset\nto the bare \\`#nullable enable\\` header.\n\n| Project | Unshipped before → after | Shipped before → after |\n|---|--:|--:|\n| -Core         | 19 → 1 | 36 → 54 |\n| -EF6          |  3 → 1 | 19 → 21 |\n| .AutoFixture  |  2 → 1 | 16 → 17 |\n\n**Sync**: the 5 sibling packages\n\\`Wolfgang.DbContextBuilder-Core-EF{6,7,8,9,10}\\` compile the **same\nsource files** as \\`-Core\\` (via \\`<Compile\nInclude=\\\"..\\Wolfgang.DbContextBuilder-Core\\*.cs\\\" Link=\\\"...\\\" />\\`) —\nso their assemblies expose an identical public surface. Their\n\\`PublicAPI.Shipped.txt\\` files were lagging at 32 lines each while\n-Core grew to 54. Copied -Core's 54-line file verbatim into all five\nsiblings. \\`dotnet build … -p:TreatWarningsAsErrors=true\\` = 0 Errors\nfor each.\n\n## Verified locally\n\n- \\`dotnet build src/Wolfgang.DbContextBuilder-Core/*.csproj -c Release\n-p:TreatWarningsAsErrors=true\\` → 0 Errors\n- Same for -EF6, Abstractions, AutoFixture, Bogus → 0 Errors each\n- Same for all 5 Core-EF6..10 siblings → 0 Errors each\n\n## Expected effect after merge\n\nNext InspectCode analysis of \\`main\\`: **64 → ~1** (residual is the\nstale SARIF entry on \\`BuildAsyncBenchmarks.SeedCount\\` — already fixed\non main).\n\n## Release-scope for 0.8.1\n\nThis PR aligns \\`Shipped.txt\\` with the actual 0.8.0-and-prior public\nsurface. On tag \\`v0.8.1\\`, all 10 packages will publish with accurate\nPublicAPI baselines going forward.\n\n## References\n\n- #377 (umbrella)\n- #385 (PublicApiAnalyzer 3.3.4 → 5.6.0)\n- #388 (gated analyzer to opt-in projects)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-22T13:44:59-04:00",
          "tree_id": "b97016ae9e9e951e5f6ab2c53bbc3cdb955d3c2e",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/bb510eba11292301ff750ebee67010bfdb22c9bb"
        },
        "date": 1787420817396,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 25729.5361328125,
            "unit": "ns",
            "range": "± 235.38470782720515"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 37728.01161702474,
            "unit": "ns",
            "range": "± 1982.287942894111"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 133658.14111328125,
            "unit": "ns",
            "range": "± 6752.357880869217"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 25253.634552001953,
            "unit": "ns",
            "range": "± 21.591868905176334"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 66242.50162760417,
            "unit": "ns",
            "range": "± 7452.750982721367"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 567098.5983072916,
            "unit": "ns",
            "range": "± 68926.41480940241"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 26211.930419921875,
            "unit": "ns",
            "range": "± 19.022388043061515"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 242803.3976236979,
            "unit": "ns",
            "range": "± 1382.491535322128"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1785300.6588541667,
            "unit": "ns",
            "range": "± 29768.260234002144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6eda60840578b538bd08485ca6efe66ec0a3902",
          "message": "release: finalize v0.8.1 — forwarded PublicAPI declaration + CHANGELOG (#390)\n\n## Summary\n\n**Final PR of the 0.8.1 release cut.** Merges the two remaining pieces\nof the release:\n\n1. Declares the type-forwarded\n\\`ICreateRandomEntities.CreateRandomEntities<TEntity>\\` method entry\nthat Core exposes via \\`[assembly: TypeForwardedTo]\\` from Abstractions\n— closes the last real \\`RS0016\\` alert on \\`main\\`.\n2. Finalizes the \\`## [0.8.1]\\` CHANGELOG entry: sets the date to today\n(2026-08-22), rewrites the summary to acknowledge the PublicAPI metadata\nreconciliation, and attributes every bullet to the PRs that shipped it.\n\n## What's in 0.8.1 (recap of the full cycle)\n\n| PR | Scope |\n|---|---|\n| #379 | Rename \\`.sln.DotSettings\\` → \\`.slnx.DotSettings\\` +\nsolution-wide DO_NOT_SHOW for RS0016/36/37 (tool-wide FP baseline) |\n| #380 | Per-project \\`.csproj.DotSettings\\` for AdventureWorks\nEF-scaffolded generated code |\n| #381 | Per-file \\`#pragma warning disable EF1001\\` for the 3 files\nthat intentionally wrap EF internals |\n| #382 | Triage of residual 41 alerts — real code fixes + narrow\nsuppressions |\n| #384 | Patch-safe NuGet bumps (SQLitePCLRaw, Test.Sdk,\nSystem.Formats.Asn1, System.Text.Json) + \\`<Version>\\` 0.8.0 → 0.8.1 +\ninitial CHANGELOG |\n| #385 | \\`Microsoft.CodeAnalysis.PublicApiAnalyzers\\` 3.3.4 → 5.6.0\n(protected-file bypass) |\n| #386 | Drop unused \\`args\\` from AdventureWorks demo Program.cs +\ntrigger SARIF refresh |\n| #388 | Gate \\`PublicApiAnalyzers\\` PackageReference on\n\\`Exists('PublicAPI.Shipped.txt')\\` — architectural fix, not suppression\n|\n| #389 | Fold 60 missing/un-annotated PublicAPI symbols; sync -Core-EFx\nsiblings; Unshipped → Shipped for 0.8.1 |\n| **#390 (this PR)** | Forwarded\n\\`ICreateRandomEntities.CreateRandomEntities\\` declaration + finalize\nCHANGELOG |\n\n## SemVer classification: **PATCH** (0.8.0 → 0.8.1)\n\nPer \\`feedback_patch_release_scope\\`:\n- **Zero source-code changes** to any public/protected member signature.\n- **Zero new public API surface** — the PublicAPI additions in #389 are\ncatching up on 0.7.0-era symbols that were already publicly usable but\nnever declared in \\`PublicAPI.*.txt\\`. Metadata reconciliation, not new\nsurface.\n- \\`dotnet pack -c Release\\` against the 0.8.0 baseline succeeds without\nApiCompat suppressions (verified locally on this branch).\n\n## Verified locally\n\n- \\`dotnet build src/Wolfgang.DbContextBuilder-Core/*.csproj -c Release\n-p:TreatWarningsAsErrors=true\\` → **0 Errors**\n- \\`dotnet pack src/Wolfgang.DbContextBuilder-Core/*.csproj -c Release\\`\n→ **Wolfgang.DbContextBuilder-Core.0.8.1.nupkg** created;\nPackageValidation vs 0.8.0 baseline passes.\n\n## Test plan\n\n- [ ] \\`Detect .NET Projects\\` guard passes (this PR touches only\n\\`src/**/PublicAPI.Shipped.txt\\` + \\`CHANGELOG.md\\`)\n- [ ] Stage 1/2/3, InspectCode, all security scans green\n- [ ] After merge, tag \\`v0.8.1\\` on main HEAD to trigger\n\\`release.yaml\\` (user tags per \\`feedback_no_create_releases\\`)\n\n## Post-release (opened separately after tag)\n\n- [ ] NuGet flatcontainer indexing for all 10 packages\n- [ ] \\`PackageValidationBaselineVersion\\` 0.8.0 → 0.8.1 across all src\ncsprojs (once CDN has 0.8.1)\n- [ ] Delete \\`vNext\\` locally + branch cleanup\n- [ ] Close umbrella #377 (InspectCode alerts driven from 2,999 to <5)\n\n## References\n\n- #377 (umbrella — InspectCode noise-floor cleanup)\n- Full CHANGELOG entry: [\\`CHANGELOG.md\\` → \\`##\n[0.8.1]\\`](../blob/chore/publicapi-add-forwarded-createrandomentities/CHANGELOG.md)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-22T15:21:25-04:00",
          "tree_id": "1355ee2dc9350139b12154d01f5d29e74fd1954b",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/f6eda60840578b538bd08485ca6efe66ec0a3902"
        },
        "date": 1787426603432,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 39478.630991617836,
            "unit": "ns",
            "range": "± 2087.0553832654796"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 63578.33158365885,
            "unit": "ns",
            "range": "± 1346.7961589649258"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 260827.59765625,
            "unit": "ns",
            "range": "± 15438.322541231153"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 40326.13466389974,
            "unit": "ns",
            "range": "± 1945.965979031518"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 134015.54134114584,
            "unit": "ns",
            "range": "± 6506.618085960926"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 530960.0973307291,
            "unit": "ns",
            "range": "± 57629.7687013959"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 40328.817810058594,
            "unit": "ns",
            "range": "± 1659.9721579370257"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 471243.41796875,
            "unit": "ns",
            "range": "± 12069.962492733937"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 2732503.1692708335,
            "unit": "ns",
            "range": "± 172007.69971360356"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "401da5a63b60cda470c5dc1f32bda981b71f9818",
          "message": "chore(pack): institute PackageValidation baseline 0.8.1 across all 10 src packages (#391)\n\n## Summary\n\nPost-release step for v0.8.1: institute\n\\`PackageValidationBaselineVersion\\` = 0.8.1 across all 10 src packages,\nnow that all are indexed on the NuGet flatcontainer CDN (verified\n2026-08-22 after release.yaml completed).\n\n**This repo has never had \\`<PackageValidationBaselineVersion>\\` set on\nany src project**, so this PR is INSTITUTING the baseline for the first\ntime — matching the fleet convention already in place on ETL-Xml\n(per-csproj, not DBP). Going forward, each release cycle bumps this\nbaseline in a small follow-up PR after CDN indexing confirms.\n\n## Changes\n\nInserted immediately after \\`<IsPackable>true</IsPackable>\\` in each of\nthe 10 src csprojs:\n\n\\`\\`\\`xml\n<EnablePackageValidation>true</EnablePackageValidation>\n\n<PackageValidationBaselineVersion>0.8.1</PackageValidationBaselineVersion>\n\\`\\`\\`\n\nPackages covered (all 10, in lockstep — they ship together):\n\n- Wolfgang.DbContextBuilder-Core\n- Wolfgang.DbContextBuilder-Core-EF{6,7,8,9,10}\n- Wolfgang.DbContextBuilder-EF6 (classic EF6)\n- Wolfgang.DbContextBuilder.Abstractions\n- Wolfgang.DbContextBuilder.AutoFixture\n- Wolfgang.DbContextBuilder.Bogus\n\n## Verified locally\n\n- \\`dotnet pack src/Wolfgang.DbContextBuilder-Core/*.csproj -c Release\\`\n— downloads Wolfgang.DbContextBuilder-Core 0.8.1 from NuGet as the\nbaseline, validates the just-built 0.8.1 against it. **Successfully\ncreates the .nupkg + .snupkg with no ApiCompat suppressions needed** —\nconfirming the metadata reconciliation in #389 was clean.\n- \\`dotnet pack src/Wolfgang.DbContextBuilder.Abstractions/*.csproj -c\nRelease\\` — same clean result on the single-TFM package.\n\n## What this enables\n\nEvery future \\`dotnet pack\\` (local + CI) automatically compares the\nin-flight build against 0.8.1 from NuGet and reports any ABI break as a\nbuild error unless explicitly suppressed in\n\\`CompatibilitySuppressions.xml\\`. Catches accidental breaks the next\ntime someone touches Assertions / SqliteModelCustomizer / any public\nsurface.\n\n## References\n\n- #377 (umbrella)\n- v0.8.1 tag:\n[\\`f6eda60\\`](https://github.com/Chris-Wolfgang/DbContextBuilder/releases/tag/v0.8.1)\n- Fleet memory: \\`feedback_post_deploy_baseline_bump\\` +\n\\`reference_packagevalidation_baseline_timing\\`\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-08-22T18:33:49-04:00",
          "tree_id": "6335df5d7701da490559978cc65be456b75add5c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/401da5a63b60cda470c5dc1f32bda981b71f9818"
        },
        "date": 1787438147926,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 38035.153971354164,
            "unit": "ns",
            "range": "± 1320.277451957207"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 61483.96018473307,
            "unit": "ns",
            "range": "± 922.1172621959743"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 240625.17041015625,
            "unit": "ns",
            "range": "± 17679.55895342945"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 38771.834493001305,
            "unit": "ns",
            "range": "± 1637.0777927774222"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 125089.83740234375,
            "unit": "ns",
            "range": "± 6507.564105261459"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 472545.7649739583,
            "unit": "ns",
            "range": "± 30902.79667647997"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 37460.366149902344,
            "unit": "ns",
            "range": "± 1798.1520599641021"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 448822.4908854167,
            "unit": "ns",
            "range": "± 20412.968759810752"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3892396.578125,
            "unit": "ns",
            "range": "± 1214933.9562474745"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f16dabba6ae324d93b8820e37a2987b41cf02c6",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#403)\n\nFleet sweep for Chris-Wolfgang/repo-template#447 (and baseline item 11),\nproduced by `scripts/pin-actions.ps1 -PinTags` from repo-template#556.\n\n- `uses: owner/repo@v7` → `@<sha> # v7.0.1` (SHA pin, exact tag on that\ncommit)\n- `uses: owner/repo@<sha> # v7` → `# v7.0.1` (comment precision only;\nsame SHA)\n\nOnly the ref/comment text on `uses:` lines changed — nothing else in the\nfiles. Dependabot preserves the precision it finds, so this stays\nconverted on future bumps.\n\n`3 already exact, 42 line(s) rewritten, 42 tag reference(s), 0 pinned\nSHA(s) with no tag`\n\n**Needs the admin bypass** (workflow files → `Detect .NET Projects`\nfails by design).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-09-16T23:27:29-04:00",
          "tree_id": "a8c5afa1e285d361abe0cf1c44eb41615afea1a2",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/5f16dabba6ae324d93b8820e37a2987b41cf02c6"
        },
        "date": 1789615760730,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 31693.931518554688,
            "unit": "ns",
            "range": "± 2091.909987023832"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 44158.34453328451,
            "unit": "ns",
            "range": "± 1917.1326795385148"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 244597.67903645834,
            "unit": "ns",
            "range": "± 16471.4418288461"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 32958.04724121094,
            "unit": "ns",
            "range": "± 1955.026146364448"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 100494.81412760417,
            "unit": "ns",
            "range": "± 5930.596731240175"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 477589.1341145833,
            "unit": "ns",
            "range": "± 79088.81363085787"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 33493.0361328125,
            "unit": "ns",
            "range": "± 1993.2133386888756"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 401930.9388020833,
            "unit": "ns",
            "range": "± 11848.545271100833"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 4227453.552083333,
            "unit": "ns",
            "range": "± 1331421.4670964598"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95cae8c4daf97010ae3aeef625fa28c0877da20d",
          "message": "build(deps): bump the github-actions group across 1 directory with 4 updates (#423)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-20T21:16:43-04:00",
          "tree_id": "14bded915631117c26b277503882433735450504",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/95cae8c4daf97010ae3aeef625fa28c0877da20d"
        },
        "date": 1789954546895,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 38718.45871988932,
            "unit": "ns",
            "range": "± 1679.371153060481"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60347.37827555338,
            "unit": "ns",
            "range": "± 843.7341563160729"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 254217.09537760416,
            "unit": "ns",
            "range": "± 13636.70751572123"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 37856.78077189127,
            "unit": "ns",
            "range": "± 1659.8517354985215"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 127609.43098958333,
            "unit": "ns",
            "range": "± 10419.912540629666"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 477246.169921875,
            "unit": "ns",
            "range": "± 79023.20655140061"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 38228.37919108073,
            "unit": "ns",
            "range": "± 1853.0627747891388"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 447773.8255208333,
            "unit": "ns",
            "range": "± 8833.29272849322"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3383540.7682291665,
            "unit": "ns",
            "range": "± 712958.6386071406"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dacfc06ff4e64a1eb92ba3ce2c174dda928524df",
          "message": "fix(benchmarks): put the UnusedAutoPropertyAccessor suppression below the attribute (#430)\n\nCloses the repository's only remaining non-Scorecard code-scanning alert\n(InspectCode #2869, open since 2026-08-03).\n\nThe suppression was already there - added 2026-08-13 in 31e94ac - but it sat\nABOVE `[Params(1, 10, 100)]`, so the line it disabled the inspection for was the\nattribute, not the property. `// ReSharper disable once` applies to the next\nline, and the next line was not the declaration.\n\nChecked that the alert is current rather than stale before touching anything:\nits most recent instance is commit ecbe528 on refs/heads/main, which is today's\nmerge of #427. So main has been rescanned and it still fires.\n\nThis is the same rule CLAUDE.md already states for analyzer pragmas - place them\ndirectly above the member, not above its [Fact]/[Theory]/[Params] attributes -\napplied to the one place in this repository that was still getting it wrong. The\nexplanatory comment above the attribute stays where it is, because it explains\nthe attribute and the property together.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T12:20:29-04:00",
          "tree_id": "7f57c54b295b001a2353069c0c4d42dca91e723a",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/dacfc06ff4e64a1eb92ba3ce2c174dda928524df"
        },
        "date": 1790180552293,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 26906.96630859375,
            "unit": "ns",
            "range": "± 102.47479738128925"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 38980.654622395836,
            "unit": "ns",
            "range": "± 1612.576852446661"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 131558.90559895834,
            "unit": "ns",
            "range": "± 9951.565472461214"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 26823.06303914388,
            "unit": "ns",
            "range": "± 42.73906905919477"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 64989.076497395836,
            "unit": "ns",
            "range": "± 4573.823564782412"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 420137.9345703125,
            "unit": "ns",
            "range": "± 75415.2351443657"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 26627.91025797526,
            "unit": "ns",
            "range": "± 282.55337594626036"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 351673.8125,
            "unit": "ns",
            "range": "± 8063.951167782832"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1744959.2434895833,
            "unit": "ns",
            "range": "± 29624.460565475794"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b942f4d459c78b616760714c055bbb425398d5e",
          "message": "build(core)!: stop packing the base Wolfgang.DbContextBuilder-Core package (#432)\n\n* build(core)!: stop packing the base Wolfgang.DbContextBuilder-Core package\n\nStep 2 of #362. The package duplicated -Core-EF6 - same EF Core 6, different\nruntime TFM - and net10.0 + EF Core 6 is a pairing that suits nobody: EF Core 6\nconsumers want -Core-EF6, net10 consumers want -Core-EF10.\n\nThe PROJECT is untouched, as the issue requires. Nothing ProjectReferences it;\nthe five -Core-EFx wrappers <Compile Include> its source files, so it remains the\ncanonical source and deleting it would gut all of them. Only IsPackable changes.\n\nPackageValidation is turned off with it: it compares a produced package against\nthe 0.8.1 baseline, and there is no longer a package to compare.\n\nrelease.yaml needs no change - it packs whatever the project loop produces and\npushes whatever .nupkg files appear. Verified by packing every src project:\nnine packages are produced and Wolfgang.DbContextBuilder-Core is not among them.\n\nREADME drops the base -Core row from both the Installation and Supported\nFrameworks tables and gains a short migration note. Already-published versions\nstay on NuGet and keep resolving; the types and namespaces are unchanged, so\nmoving is a package-reference swap.\n\nNot done here, because it is not a repository change: marking the package\ndeprecated on nuget.org with an alternate-package pointer (step 1 of the issue).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(readme): point the NuGet badges at a package that is still published\n\nReview catch. The retirement notice added in this PR was contradicted three\nlines above it: the landing page's primary NuGet version and downloads badges\nstill advertised and linked Wolfgang.DbContextBuilder-Core, the package being\nretired. A visitor would have read \"retired\" and then clicked a badge straight\nat it.\n\nI had noticed this while writing the change and decided the badge target was a\ncall to leave to review - then did not actually say so anywhere, which made it\nan omission rather than a deferral.\n\nRepointed at Wolfgang.DbContextBuilder-Core-EF8, on the grounds that it is what\nthe README's own install example tells people to run:\n\n    dotnet add package Wolfgang.DbContextBuilder-Core-EF8\n\nAll the provider packages ship in lockstep at the same version, so the version\nbadge reads identically whichever is chosen; what actually differs is where the\nbadge sends people and whose download count is shown. -Core-EF10 is an equally\ndefensible pick if the landing page should lead with the newest EF rather than\nthe LTS one - it is a one-word change in two places.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:18:50-04:00",
          "tree_id": "70de0a7639b8df734b5ce98eac79264257ecefaa",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/1b942f4d459c78b616760714c055bbb425398d5e"
        },
        "date": 1790209242258,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 24394.8813273112,
            "unit": "ns",
            "range": "± 95.16121862994903"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 34702.166015625,
            "unit": "ns",
            "range": "± 1688.0215628049853"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 125364.2099609375,
            "unit": "ns",
            "range": "± 10281.107054572076"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 23884.81719970703,
            "unit": "ns",
            "range": "± 52.67256167067502"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 59919.543619791664,
            "unit": "ns",
            "range": "± 4456.857267813696"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 479032.3473307292,
            "unit": "ns",
            "range": "± 111506.8718434728"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 24245.44138590495,
            "unit": "ns",
            "range": "± 151.98052382180882"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 227483.7744140625,
            "unit": "ns",
            "range": "± 1400.7044715145298"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1711150.2395833333,
            "unit": "ns",
            "range": "± 32036.98805058923"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6cd61396bfd7eaa0901152a9146019a5500b2b77",
          "message": "chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#441)\n\nRemove <ImplicitUsings>enable</ImplicitUsings> and <Using Include=\"Xunit\" />\nfrom every multi-target project and add the using directives each file\nneeds. With implicit usings on, the modern TFM slice gets System, System.Linq\netc. globally, so InspectCode (which analyses one slice) flags usings the\nolder TFMs need as RedundantUsingDirective.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-28T10:50:28-04:00",
          "tree_id": "c46c77353e4d7dbce0623346b2014b37de1aae2c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/6cd61396bfd7eaa0901152a9146019a5500b2b77"
        },
        "date": 1790607226647,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 16348.42177327474,
            "unit": "ns",
            "range": "± 22.690219379817485"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 21689.511372884113,
            "unit": "ns",
            "range": "± 228.45309602038444"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 86666.53434244792,
            "unit": "ns",
            "range": "± 13805.011982394837"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 15937.961100260416,
            "unit": "ns",
            "range": "± 63.15586776848905"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 45784.112955729164,
            "unit": "ns",
            "range": "± 557.5885787465667"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 185208.6201171875,
            "unit": "ns",
            "range": "± 9240.920875215059"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 16594.865844726562,
            "unit": "ns",
            "range": "± 277.1243865999839"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 193902.33919270834,
            "unit": "ns",
            "range": "± 11165.98221371562"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1238687.2161458333,
            "unit": "ns",
            "range": "± 125783.5221072776"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "964f4a8645bd6a4d56cadfb4e234f6ead6a9ffc7",
          "message": "deps(efcore): raise the EF Core 8, 9 and 10 floors to the latest patches (#476)\n\n-Core-EF8   [8.0.25,9.0.0)   -> [8.0.31,9.0.0)\n-Core-EF9   [9.0.14,10.0.0)  -> [9.0.20,10.0.0)\n-Core-EF10  [10.0.5,11.0.0)  -> [10.0.12,11.0.0)\n\nThis covers EntityFrameworkCore, .InMemory and .Sqlite in each src package. The\nAdventureWorks-EF8/9/10 test-model projects (EF Core, .Design, .SqlServer, .Tools)\nmove to the same versions, so a test build never mixes EF patches. NuGet resolves\nthe lowest version in range, and Dependabot does not move range floors, so\nconsumers who don't reference EF Core directly were getting the old patches.\n\nUpper bounds are unchanged, so each package still stays on its own EF Core major.\nNo known advisory affects the old floors. This is hygiene, not a security fix.\n\nPart of the TFM/EF alignment reviewed for #362.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-30T11:39:08-04:00",
          "tree_id": "6766c0493a9e56d8e23d099226bbdc01438b7f15",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/964f4a8645bd6a4d56cadfb4e234f6ead6a9ffc7"
        },
        "date": 1790782856090,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 17328.776173909504,
            "unit": "ns",
            "range": "± 45.07333954050984"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 22066.959543863934,
            "unit": "ns",
            "range": "± 177.09456543293976"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 102843.37386067708,
            "unit": "ns",
            "range": "± 19123.043312354286"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 17399.60385131836,
            "unit": "ns",
            "range": "± 688.8612136042959"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 44738.1142578125,
            "unit": "ns",
            "range": "± 2269.0909460738935"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 188459.69010416666,
            "unit": "ns",
            "range": "± 28582.66821060763"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 19311.988911946613,
            "unit": "ns",
            "range": "± 1833.540899992066"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 176138.4490559896,
            "unit": "ns",
            "range": "± 5263.228399055857"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1266490.4270833333,
            "unit": "ns",
            "range": "± 29799.141300717914"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ae2fbaab9b3ebab532e725cdee76a5f8cdf4a45",
          "message": "fix: SeedWithRandom makes colliding random primary keys unique (closes #515) (#520)\n\n* fix: SeedWithRandom makes colliding random primary keys unique (#515)\n\nA random entity creator fills integer primary keys like any other integer (Bogus\ndraws from 1..100,000), so two randomly seeded entities could share a key.\nBuildAsync then threw EF's identity conflict: \"another instance with the same\nkey value for {'Id'} is already being tracked\". That's about 5% of builds at 100\nentities and ~70% at 500. Found by a fuzz property for #291.\n\nBuildAsync now runs EnsureUniqueRandomPrimaryKeys before ReconcileRandomForeignKeys.\nFor each seeded type with a single-property integral primary key (int, long,\nshort, byte):\n- keys given via SeedWith are fixed and never changed;\n- a random entity keeps its random key while it is still free;\n- a colliding one gets the lowest unused value.\nIt runs before FK reconciliation because reconciliation copies principals' key\nVALUES into dependents. Resetting keys to default instead (the first idea) would\nhave wired every reconciled FK to 0, so they are renumbered, not reset. The\nSeedWithRandom remarks on all three overloads describe the behaviour.\n\nTests (the shared Core.Tests.Unit), with a creator that gives every entity the\nsame Id to reproduce the collision deterministically:\n- colliding random keys become unique and the build succeeds;\n- a SeedWith key is kept, and colliding random ones are renumbered around it;\n- under SQLite (FK enforced), every dependent points at a real renumbered principal.\nWith the fix disabled, all three fail with #515's identity-conflict error.\n\nVerified locally:\n- Solution Release build: 0 errors.\n- Every test project on net8/9/10: 24 runs, 0 failures (AutoFixture/Bogus suites included).\n- Core test matrix: 20 runs, 0 failures. Every new src line is covered; test assemblies at 100%.\n\nCloses #515.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: make random keys unique across an inheritance hierarchy, not per CLR type (#515)\n\nEF tracks identity per root entity type: a base and a derived entity share\nthe root's primary key. Grouping by runtime type gave each its own set of\nused keys, so a base and a derived entity could both keep the colliding key\nand the build still threw the identity conflict. Entities are now grouped by\nthe key property FindPrimaryKey returns, which is the root's for every type\nin the hierarchy. New regression test fails before the change with \"The\ninstance of entity type 'HierarchyDog' cannot be tracked\".\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-02T10:02:48-04:00",
          "tree_id": "71e5012ef160ccf99bf30b9f3436048612acdab4",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/5ae2fbaab9b3ebab532e725cdee76a5f8cdf4a45"
        },
        "date": 1790949871378,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 31660.675374348957,
            "unit": "ns",
            "range": "± 509.9162419178426"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 46296.354431152344,
            "unit": "ns",
            "range": "± 1362.2942562963349"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 262635.1943359375,
            "unit": "ns",
            "range": "± 26197.936316607596"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 33468.5224202474,
            "unit": "ns",
            "range": "± 2297.5342823980686"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 100689.92985026042,
            "unit": "ns",
            "range": "± 4854.334394797376"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 488690.0657552083,
            "unit": "ns",
            "range": "± 5396.443526157212"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 33617.00449625651,
            "unit": "ns",
            "range": "± 2163.024873680236"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 417899.9466145833,
            "unit": "ns",
            "range": "± 12488.722297215956"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 4602247.5546875,
            "unit": "ns",
            "range": "± 1243154.1845391968"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b3a679d7f506d5c9eb7db7f6dcc37f6eb222e60",
          "message": "fix: assign random keys left at the default instead of keeping one at 0 (#530) (#532)\n\n* fix: assign random keys left at the default instead of keeping one at 0 (#530)\n\nA creator that leaves a store-generated key at 0 (the shadow workload's,\nand most hand-written ones) means \"let EF generate it\". #520's\nunique-key pass treated 0 as a real key: the first entity kept it as\n\"still free\" and the rest were numbered from 1, so EF generated 1 for\nthe entity at 0 and the build threw the identity conflict #520 was meant\nto prevent. The scheduled shadow run hit it on SeedWithRandom100.\n\nOn a key EF generates, the CLR default now means unset: every entity in\nthe key group left at 0, random or SeedWith, gets the lowest unused\nvalue, as EF would have given it, so generated and assigned keys cannot\ncollide. A SeedWith key that is set is still never changed, and on a\nkey EF never generates 0 stays an ordinary value.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: treat the key's configured sentinel as unset, not a hard-coded 0 (#530)\n\nReview fixes:\n- EF Core 8+ lets a generated key declare its own sentinel (HasSentinel).\n  The unset check hard-coded 0, so with HasSentinel(-1) an explicit 0 was\n  rewritten and entities at -1 were kept, letting EF generate over them.\n  The check now reads IProperty.Sentinel on EF Core 8+ and the CLR default\n  of the key type on EF Core 6/7, which have no per-property sentinel. The\n  sentinel itself is never assigned: EF would read it as unset again.\n- The SeedWithRandom remarks said SeedWith keys are never changed and then\n  that an unset SeedWith key is changed. They now say a key a SeedWith\n  entity sets is never changed, and an unset one is assigned.\n\nThree EF Core 8+ tests (HasSentinel(-1) and HasSentinel(1)) fail on the\nprevious commit and pass now.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-04T19:29:43-04:00",
          "tree_id": "059e6183a7b4b5e5d61a25227f59af6318a7325c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/7b3a679d7f506d5c9eb7db7f6dcc37f6eb222e60"
        },
        "date": 1791156688257,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 37389.61981201172,
            "unit": "ns",
            "range": "± 1730.128437912113"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60139.72375488281,
            "unit": "ns",
            "range": "± 2089.0418735706426"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 264816.68668619794,
            "unit": "ns",
            "range": "± 15383.107422256062"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 39415.01983642578,
            "unit": "ns",
            "range": "± 1497.775185394067"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 133139.40266927084,
            "unit": "ns",
            "range": "± 3979.5428745450727"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 507434.5764973958,
            "unit": "ns",
            "range": "± 49623.22384958716"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 40406.02643839518,
            "unit": "ns",
            "range": "± 1903.5307215287492"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 460218.6282552083,
            "unit": "ns",
            "range": "± 8670.141808262273"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 4100479.6328125,
            "unit": "ns",
            "range": "± 1448352.4233423262"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "235a05f238ca7b63830bc65ea4f9455849a8072f",
          "message": "test(ef6): kill the #531 mutation survivors in the classic EF6 package (#534)\n\nTests for what the survivors showed was unchecked:\n- exception messages on the SeedWith/SeedWithRandom guards and the\n  AutoFixture creator (asserted with StartsWith: .NET Framework appends\n  \"Parameter name: x\");\n- count == 1 for all three SeedWithRandom overloads (`< 1` vs `<= 1`);\n- Build and BuildAsync use a context creator already set on the builder;\n- UseAutoFixture replaces a creator set earlier;\n- EffortDbContextCreator: disposing a context leaves the shared\n  connection alone, and Dispose disposes it exactly once (observed through\n  DbConnection's Disposed event, since Effort keeps the data readable\n  either way);\n- the AutoFixture creator omits self-references and leaves virtual\n  members unset.\n\nAutoFixtureRandomEntityCreator repeated by hand what\nNoCircularReferencesCustomization already does (remove\nThrowingRecursionBehavior, add OmitOnRecursionBehavior), so removing any\none of the three copies changed nothing and the mutants were equivalent.\nThe duplicates are gone; the customization alone now provably matters.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-04T20:55:45-04:00",
          "tree_id": "bc5ec46773c49d4c11c96a0c294efebdf1c2ec2c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/235a05f238ca7b63830bc65ea4f9455849a8072f"
        },
        "date": 1791161948749,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 18777.942545572918,
            "unit": "ns",
            "range": "± 29.64914316524236"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 24351.074584960938,
            "unit": "ns",
            "range": "± 686.7717480403946"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 100622.26285807292,
            "unit": "ns",
            "range": "± 24557.397097187913"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 19156.651641845703,
            "unit": "ns",
            "range": "± 827.2958693266515"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 49679.225911458336,
            "unit": "ns",
            "range": "± 6404.141592194658"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 204880.19108072916,
            "unit": "ns",
            "range": "± 27224.419875035917"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 18947.382751464844,
            "unit": "ns",
            "range": "± 477.88073015724694"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 179460.9181315104,
            "unit": "ns",
            "range": "± 1991.528145845793"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1292383.1614583333,
            "unit": "ns",
            "range": "± 55705.00570033889"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2dde5fa486a767b1c00ab37eb5a6b6b584fd6d64",
          "message": "fix(sqlite): register EF SQLite services once and keep a single model customizer (#549)\n\nThe guard around AddEntityFrameworkSqlite() looked for a ServiceType of\nSqliteOptionsExtension, which is an options extension and never a DI\nservice, so it was always true. It now looks for the\nIDatabaseProvider -> DatabaseProvider<SqliteOptionsExtension> descriptor\nthat AddEntityFrameworkSqlite registers (verified present on EF Core 6-10).\n\nOld IModelCustomizer registrations were removed before\nAddEntityFrameworkSqlite ran, so EF's default ModelCustomizer was\nTryAdd-ed back next to the SQLite one. Removal now runs after EF's\nregistration, leaving exactly one customizer.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-08T08:52:25-04:00",
          "tree_id": "2421597827ac53a15604ea1164f29859cf6e3b34",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/2dde5fa486a767b1c00ab37eb5a6b6b584fd6d64"
        },
        "date": 1791464067494,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 40056.228495279945,
            "unit": "ns",
            "range": "± 1768.2938370296947"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 64759.12801106771,
            "unit": "ns",
            "range": "± 1526.6151511261144"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 258246.4052734375,
            "unit": "ns",
            "range": "± 22867.202388636062"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 38482.126892089844,
            "unit": "ns",
            "range": "± 1889.7457163153667"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 119328.68603515625,
            "unit": "ns",
            "range": "± 13712.838060967586"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 502564.8323567708,
            "unit": "ns",
            "range": "± 29182.65357566183"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 38440.2538655599,
            "unit": "ns",
            "range": "± 1736.2655396692"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 446797.8098958333,
            "unit": "ns",
            "range": "± 12897.896770376121"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3625339.921875,
            "unit": "ns",
            "range": "± 1457654.0689239071"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4216b69465944a71fd049efed88cc0d6dcb412eb",
          "message": "release: v0.9.0 (#629)\n\nBumps every src project from 0.8.1 to 0.9.0 and assembles the eight changelog\nfragments into CHANGELOG.md (scripts/changelog.ps1 assemble). MINOR under the\n0.x rule because of one breaking change: Wolfgang.DbContextBuilder-Core is no\nlonger published (#432; IsPackable=false). Also: THIRD-PARTY-NOTICES.md in every\npackage (#473), the SeedWithRandom key fixes (#515, #530), the SQLite single\nmodel customizer (#549) and the EF Core 8/9/10 floors (#476). Fixes the\nCHANGELOG compare-link footer ([Unreleased] still pointed at v0.8.0, no 0.8.1\nlink). AssemblyVersion stays pinned at 1.0.0.0; PackageValidationBaselineVersion\nstays 0.8.1 until 0.9.0 is on the NuGet CDN.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-09T22:02:32-04:00",
          "tree_id": "352a82e58a9aa9194d78b2b919a1f29db45f4f0f",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/4216b69465944a71fd049efed88cc0d6dcb412eb"
        },
        "date": 1791597861724,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 19521.89882405599,
            "unit": "ns",
            "range": "± 2127.9654654158217"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 24672.338155110676,
            "unit": "ns",
            "range": "± 342.76986974446766"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 86047.57552083333,
            "unit": "ns",
            "range": "± 15068.41839112627"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 18398.86479695638,
            "unit": "ns",
            "range": "± 79.20884591938315"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 49275.961263020836,
            "unit": "ns",
            "range": "± 1169.5631880234862"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 210012.3779296875,
            "unit": "ns",
            "range": "± 16144.18917517842"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 17867.489756266277,
            "unit": "ns",
            "range": "± 135.9112776357112"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 180509.48706054688,
            "unit": "ns",
            "range": "± 2985.9453753797893"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1326143.6171875,
            "unit": "ns",
            "range": "± 65176.79449196893"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "405b5b52bf431c87340a2b2ca8732c28d0795c34",
          "message": "ci(perf): guard pr-benchmarks against missing/zero baselines and split its write job; clean between shadow runs; require the Coyote rewrite (#640)\n\n* ci(perf): guard pr-benchmarks against missing/zero baselines and split its write job; clean between shadow runs; require the Coyote rewrite\n\npr-benchmarks.yaml\n- The job holding pull-requests: write checked out and ran the PR's benchmark\n  code before the commenting action got the token. perf-delta is now\n  read-only and exports the table; a new `comment` job, which never checks out\n  PR code, posts it (#592).\n- A merge-base without a BuildAsyncBenchmarks report failed the gate for a\n  non-perf reason; it now reports \"no baseline\" and passes (#616).\n- A missing or 0 B base allocation aborted jq (divide by zero), and a\n  benchmark added or renamed in the PR was silently dropped from the table;\n  both now show (n/a / \"(new)\") and never count as regressions (#616).\n\nshadow.yaml: `git clean -xdf -e current.json` between the source run and the\n-p:UseBaselinePackage run so their bin/obj cannot mix (#617).\n\ncoyote.yaml: export COYOTE_REQUIRE_REWRITTEN=1 for the suite; the test that\nreads it comes in a later PR of this stack (#618).\n\nRefs #592, #616, #617, #618.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(perf): keep a missing allocation measurement as n/a instead of 0 B\n\nReview on #640: `// 0` turned a missing Memory.BytesAllocatedPerOperation\ninto 0 B, so a missing head measurement against a 100 B base read as a\n-100% allocation change. Missing values now stay null: no percentage unless\nboth sides were measured, and the table prints n/a for an unknown byte\ncount. The explicit 0 B-base handling (#616) applies only when both are\npresent.\n\nVerified by running the step's jq programs on synthetic reports: 100->120 B\nis 20% and regressed; head missing, both missing and a new benchmark without\nmemory data are n/a and not regressed; 0->0 B is 0%.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(perf): skip a merge-base without the benchmark project; guard the comment job\n\nReview on #640:\n- The \"no baseline\" path in Compute delta was unreachable when the\n  merge-base predates the benchmark project: `dotnet run --project` failed\n  first. The merge-base step now skips with a notice when $BENCH_PROJECT\n  does not exist. It also creates ./bdn-artifacts-base, because Compute\n  delta runs `find` on that directory under `set -o pipefail`, and a missing\n  directory would fail the step (reproduced locally) before the\n  missing-report branch.\n- The comment job (pull-requests: write) now skips fork and Dependabot PRs,\n  whose pull_request token is read-only, with the same guard as pr.yaml's\n  inspectcode-upload. They still get the gate, just not the comment.\n- coyote.yaml: the COYOTE_REQUIRE_REWRITTEN comment no longer claims the test\n  reads it yet. The test-side assertion is a non-protected change and comes\n  in a later PR of this stack.\n\nVerified: actionlint and zizmor are clean; a local simulation of the skip\nfollowed by the delta step's report lookup reaches \"baseline=missing\".\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(perf): keep ignored label events out of the benchmark concurrency group\n\nFound on #631: adding the no-changelog label started a pull_request\n`labeled` run. perf-delta skips every label except perf-impact-acknowledged,\nbut the run joined the PR's cancel-in-progress group, so it cancelled the\nin-flight synchronize run. The \"Benchmark delta vs base\" check was left\nCANCELLED (run 38056124215) with a SKIPPED sibling (run 38056124708).\nmain's copy has the same group, which is why #631 hit it.\n\nLabel/unlabel events for any other label now get a group of their own\n(pr-benchmarks-<n>-ignored-<run_id>). Pushes and the override label still\nshare pr-benchmarks-<n>, so a newer run still cancels an older one.\n\nVerified: actionlint (which parses the expression) and zizmor are clean.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-10T13:20:09-04:00",
          "tree_id": "937f614209f02a5ae40cb8413eedb78aee26e1d9",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/405b5b52bf431c87340a2b2ca8732c28d0795c34"
        },
        "date": 1791652923701,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 17023.574564615887,
            "unit": "ns",
            "range": "± 265.2802058652781"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 22868.931752522785,
            "unit": "ns",
            "range": "± 312.28413603314425"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 100779.55224609375,
            "unit": "ns",
            "range": "± 12514.298708318009"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 17615.775655110676,
            "unit": "ns",
            "range": "± 688.1071798406014"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 43709.673828125,
            "unit": "ns",
            "range": "± 2560.904509031141"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 224040.24186197916,
            "unit": "ns",
            "range": "± 8912.171879698422"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 19461.131072998047,
            "unit": "ns",
            "range": "± 1288.8815646866185"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 159576.33365885416,
            "unit": "ns",
            "range": "± 6996.484087107699"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1257571.9739583333,
            "unit": "ns",
            "range": "± 67316.59987328594"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "146505450c1bc05c4b704e2d40cd9baab57d86a9",
          "message": "build: bump PackageValidationBaselineVersion to 0.9.0 (#645)\n\n0.9.0 is on the NuGet flatcontainer for all nine published packages, so the\nnine packable src projects now validate against it (was 0.8.1). The shadow\nsample's BaselineVersion moves with them, as its csproj says it must.\n\n-Core drops the property instead: IsPackable=false and\nEnablePackageValidation=false (since #432) make it inert, and there is no\n-Core 0.9.0 to point it at.\n\nLocal: dotnet pack with package validation passes for -Core-EF10,\nAbstractions and -EF6 against the 0.9.0 baseline; the shadow sample builds\nwith -p:UseBaselinePackage=true (0.9.0).\n\nRefs #628.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-10T22:02:59-04:00",
          "tree_id": "6df2446e56258fb5796632ec713f66f4d61e88d8",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/146505450c1bc05c4b704e2d40cd9baab57d86a9"
        },
        "date": 1791684294762,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 25123.28697713216,
            "unit": "ns",
            "range": "± 103.08177718342755"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 35910.405782063805,
            "unit": "ns",
            "range": "± 1653.8648301924748"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 244471.68098958334,
            "unit": "ns",
            "range": "± 25681.86156529169"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 25054.497965494793,
            "unit": "ns",
            "range": "± 134.19210612110197"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 62358.410807291664,
            "unit": "ns",
            "range": "± 3724.06979807698"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 415214.1201171875,
            "unit": "ns",
            "range": "± 59938.51907437341"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 25149.040517171223,
            "unit": "ns",
            "range": "± 363.72308936792024"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 330096.2122395833,
            "unit": "ns",
            "range": "± 7566.954591234323"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1792964.703125,
            "unit": "ns",
            "range": "± 52941.15746806689"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b47d4899415f71f649b73714ddf9f9740b31dfb2",
          "message": "style(src): formatting sweep (field naming/placement, member spacing, throw layout, newlines) (#656)\n\n- DbContextBuilder: IntegralKeyTypes -> _integralKeyTypes, hoisted into the\n  field block; trailing newline.\n- SqliteModelCustomizer: no blank lines after the class brace; three blank\n  lines between members; the many-to-many backing field and property moved up\n  beside the other field/property pairs; stray blank line before a closing\n  brace removed; trailing newline.\n- DbSetAssertions: the six DbContextAssertionException throws use the Allman\n  argument layout.\n- Stray blank lines after `{` / before `}` removed in the SQLite extensions,\n  both creators and both ICreateRandomEntities; trailing newline on the\n  Abstractions interface.\n- The private UseSqlite helper drops its `this` modifier (callers already use\n  static syntax).\n- SqliteDbContextCreator: comment on why the ctor opens synchronously.\n- Core-EF6..EF10 csproj: the ISeedProfile Compile Include uses `\\` like the\n  other twelve.\n\nNo behaviour change. Closes #574\n\n\n(cherry picked from commit e5fc5ad3072aa318555a265647f2c549f5fb36e6)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T09:07:26-04:00",
          "tree_id": "eacdbc28e073ff65487d0287900bd0ffe2353fad",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/b47d4899415f71f649b73714ddf9f9740b31dfb2"
        },
        "date": 1791724177983,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 18746.09575398763,
            "unit": "ns",
            "range": "± 1967.714299939266"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 23444.045522054035,
            "unit": "ns",
            "range": "± 110.63184936278559"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 96107.95556640625,
            "unit": "ns",
            "range": "± 23206.769370417296"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 94190.50179036458,
            "unit": "ns",
            "range": "± 9347.279751491753"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 17544.788004557293,
            "unit": "ns",
            "range": "± 1472.1901827797708"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 43789.90234375,
            "unit": "ns",
            "range": "± 2050.7100184958267"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 197748.634765625,
            "unit": "ns",
            "range": "± 17788.38767195083"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 402031.3424479167,
            "unit": "ns",
            "range": "± 32280.385155967593"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 16914.42300415039,
            "unit": "ns",
            "range": "± 500.22669241468725"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 165061.09212239584,
            "unit": "ns",
            "range": "± 15255.13408715468"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1228288.8307291667,
            "unit": "ns",
            "range": "± 64286.99123994364"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 2164057.078125,
            "unit": "ns",
            "range": "± 60554.17748746284"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02cabc9eb0e306110f43242b67221aa656769b48",
          "message": "build(src): stop packing icons as content files; csproj hygiene (#657)\n\n* fix(core): drop SQLite services when UseInMemory replaces UseSqlite; reject configuration after Dispose\n\nUseInMemory() now clears ServiceCollection before selecting the InMemory\ncreator. The only registrations there are the SQLite provider's services and\nits IModelCustomizer, and with them left in place BuildAsync built an internal\nservice provider for an InMemory context that held only SQLite services (#558).\n\nEvery configuration entry point (UseInMemory, UseSqlite and the MS SQL flavor,\nUseCustomRandomEntityCreator, UseDbContextOptionsBuilder, UseSeedProfile,\nUseDiagnosticOutput, SeedWith x3, SeedWithRandom x3) and SetCreateDbContext\nnow call a shared ThrowIfDisposed(), which BuildAsync reuses. The SQLite\nextension checks before it registers services or opens a connection (#563).\n\nCloses #558\nCloses #563\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(core): build from a copy of the caller's options builder; document UseSqlite's ObjectDisposedException\n\nReview on #646:\n- BuildAsync applied its per-build configuration to the caller's\n  DbContextOptionsBuilder (UseInternalServiceProvider, LogTo, and\n  SqliteDbContextCreator's UseSqlite). After a SQLite build, that builder still\n  carried the SQLite provider and services, so UseInMemory() and a second\n  BuildAsync failed whenever UseDbContextOptionsBuilder(...) was in use. Each\n  build now works on new DbContextOptionsBuilder<T>(caller.Options), via a\n  CreateOptionsBuilder helper (BuildAsync was at MA0051's 60-line limit).\n- Both public UseSqlite extensions now document ObjectDisposedException.\n- The disposed-builder theory gains a direct SetCreateDbContext case: its own\n  guard was only reached through callers that check first.\n\nTests (new):\n- UseInMemory_after_a_Sqlite_build_with_a_caller_options_builder_builds_an_InMemory_context\n- BuildAsync_does_not_modify_the_caller_options_builder\nBoth failed before the fix and pass after.\n\nVerified: Release build of the solution has 0 warnings; every\nCore.Tests.Unit project passes (net6.0-net10.0).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(core): make BuildAsync re-entrant: seed once, share one service provider\n\nThe first BuildAsync creates and seeds the database; later calls on the same\ncreator return another context over it instead of seeding again, which failed\non a duplicate key on both providers. The EF Core internal service provider\nis built once per builder, shared by every context, and disposed with the\nbuilder (it used to be rebuilt and leaked on every call).\n\nSelecting another provider (SetCreateDbContext with a new creator) disposes\nthe old service provider and resets the seeded state, so the new, empty\ndatabase is seeded by the next build. Seeding methods called after the\ndatabase was seeded throw InvalidOperationException: that data could never\nreach it. The create-and-seed block moved to CreateAndSeedDatabaseAsync to\nkeep BuildAsync under MA0051's 60-line limit.\n\nCloses #559\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit c8ff70447af73c8c01540889b9c18bf2ab6300c1)\n\n* fix: reject a null item in a sequence passed to SeedWith(entity)\n\nSeedWith(new List<Product> { p, null }) binds to the single-entity overload,\nwhich flattened the sequence and rejected string items but stored a null; it\nthen failed inside EF at BuildAsync with ArgumentNullException (Parameter\n'key'). The sequence loop in the Core and EF6 builders now throws\nArgumentException(\"One of the entities is null\", \"entity\") first, matching\nthe params overload, and still atomically (nothing is seeded).\n\nCloses #560\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 033bbe1034f8bff633eca76bf2898e78df0c46d8)\n\n* docs(ef6): document SeedWith(entity)'s null and string sequence items\n\nReview on #648: this PR made the EF6 single-entity SeedWith reject a null or\nstring item inside a sequence (ArgumentException), but its <exception> entry\nstill described only a direct string. It now matches the Core counterpart.\n\nVerified: Release build of the EF6 project has 0 warnings, 0 errors.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit f7a71424a953ba483b22502280f45af9d203e0f3)\n\n* fix(core): reconcile random FKs to seeded principals of a derived type\n\nFindPrincipal looked up seeded entities by the FK principal's exact CLR type.\nWith an inheritance base as principal and only derived instances seeded, the\nlookup missed and a required FK stayed random (an optional one was cleared).\nIt now takes candidates from every seeded type assignable to the principal\ntype, still skipping the dependent itself.\n\nCloses #569\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 809fd6703408ca24e29617bd85b0d055c11b474c)\n\n* fix(autofixture): populate properties that implicitly implement an interface\n\nIgnoreVirtualMembers treated any property with a virtual getter as a\nnavigation. The compiler emits implicit interface implementations as virtual\nfinal, so a plain scalar such as IAuditable.CreatedAt was left unpopulated.\nBoth copies (AutoFixture package and -EF6) now require an overridable getter:\nIsVirtual && !IsFinal.\n\nCloses #561\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 8c24f9d5f0d4ab96ae6fc5198e4960b6fe48710f)\n\n* fix(autofixture): keep omitting a sealed override of a virtual navigation\n\nReview on #650: `IsVirtual && !IsFinal` also stopped omitting a sealed\noverride of an EF navigation, whose getter is virtual and final like an\nimplicit interface implementation's, so AutoFixture would fill that object\ngraph. A virtual getter is now treated as a navigation when it is either\nnon-final or overrides a member declared on another type\n(GetBaseDefinition().DeclaringType != DeclaringType). Declaring types are\ncompared rather than MethodInfos, which differ by ReflectedType when an\ninherited property is read through a derived type. Same change in the EF6\nand AutoFixture creators.\n\nTests (new, in both IgnoreVirtualMembersTests files):\n- Create_when_property_is_a_sealed_override_returns_null\n- CreateRandomEntities_leaves_a_sealed_override_navigation_null\n- Create_when_inherited_property_implements_an_interface_returns_NoSpecimen\n- CreateRandomEntities_populates_an_inherited_interface_property\n- fixtures: abstract NavigationRowBase, SealedOverrideRow, InterfaceRowBase,\n  DerivedInterfaceRow\nThe sealed-override test fails without the fix (all 11 TFMs across the two\nprojects) and passes with it.\n\nVerified: AutoFixture tests (net6.0-net10.0) and EF6 tests (net462-net481)\npass; coverage of the touched src and test assemblies is 100% (coverlet on\nnet10.0, the Microsoft collector on net48).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit e434c67390d69ceebbf621d7cbd065b46684c831)\n\n* test(autofixture): unseal the sealed-override fixture class; give DerivedInterfaceRow a member\n\nInspectCode flagged the `sealed` modifier on SealedOverrideRow.Parent as redundant and\nDerivedInterfaceRow as an empty class. The modifier is not redundant for the test's purpose:\nan override inside a sealed class is not emitted as IL `final`, and the test asserts\nIsVirtual && IsFinal. Keep the member sealed and unseal the class instead; give the empty\nfixture a scalar member.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* fix: correct the database-creation failure messages; cover EF6 InitializeDatabase\n\nCore BuildAsync's wrapped InvalidOperationException now points at\nUseDiagnosticOutput(...) for EF Core's log instead of telling the caller to\nbuild a DbContextOptionsBuilder with LogTo (#565). EF6's message dropped the\n\"(DbConnection, bool) constructor\" hint: a missing constructor throws\nMissingMethodException before InitializeDatabase runs, so it was never the\ncause.\n\nThe [ExcludeFromCodeCoverage] on EF6 InitializeDatabase is removed (it runs on\nevery Build/BuildAsync) and its catch is covered by tests whose context\ncreator returns an already-disposed context (#568).\n\nCloses #565\nCloses #568\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 874576a9f5ce9aa5e74dbdb66ba41873fbb184f8)\n\n* test: assert the corrected failure guidance, not just the message prefix\n\nReview on #651: both failure-path tests checked only the unchanged message\nprefix, so they still passed if the stale advice came back.\n- Core (BuildAsync_when_the_database_cannot_be_created_wraps_the_EF_failure)\n  now asserts that the message names UseDiagnosticOutput(...) and\n  .EnableSensitiveDataLogging() and no longer mentions .LogTo(.\n- EF6 (Build_when_the_database_cannot_be_created_wraps_the_EF_failure) now\n  asserts the two new causes and the absence of the (DbConnection, bool)\n  hint.\n\nVerified: both pass with this PR's messages. With the base branch's two\nDbContextBuilder.cs files checked out, both fail (Core net10.0 1/1, EF6\nnet48 1/2).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit afd841736176679e5efe4e7aa69ae2750a19080f)\n\n* chore(api): drop the stale oblivious duplicate of params SeedWith from PublicAPI.Shipped.txt\n\nAll 7 PublicAPI.Shipped.txt files (Core, Core-EF6..EF10, EF6) listed the\nparams SeedWith overload twice: once annotated (current) and once\nnullable-oblivious (stale). The oblivious line is removed; a Release build of\nthe solution raises no RS0016/RS0017 on any TFM.\n\nCloses #567\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 41dc96cd9eb54d76b7d4ebc0cddd32dcbb176c66)\n\n* docs(xml): XML doc accuracy sweep across Core, SQLite extensions and AutoFixture\n\nMissing tags: ArgumentNullException on UseCustomRandomEntityCreator and the\nSeedWithRandom func overloads; the no-provider InvalidOperationException on\nall SeedWithRandom overloads; BuildAsync's wrapped InvalidOperationException;\n<typeparam> on the three SeedWith overloads; <typeparam>/<param>/\nArgumentNullException/ObjectDisposedException on UseSqlite and\nUseSqliteForMsSqlServer; ArgumentNullException/InvalidOperationException on\nSqliteModelCustomizer.Customize.\n\nCorrections: SqliteModelCustomizer class remarks (computed SQL is passed\nthrough, not removed; default-value and many-to-many items added; no\nDbContext{T}); DefaultValueMap examples use the registered (getdate())/(newid())\nspellings and say other spellings need their own entry (document-only, no\nbehaviour change); single-entity SeedWith explains the List<T> binding and\nflattening; Dispose(bool) no longer claims unmanaged resources; the\nDbContextActivator fallback comment says Activator runs on every Create; the\nAutoFixture creator says the Fixture ctor applies no customizations; the\ncount-only SeedWithRandom comment drops the Select it does not have. Every\nfluent <returns> is \"The builder, for chaining.\"\n\nCloses #566\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 6c54bbc80cb67f01ca48fa95318572d4934c0b9c)\n\n* refactor: dedupe SeedWithRandom tracking and EF6 Build/BuildAsync; no side-effecting Where\n\nCore: the materialise-and-track block repeated in the three SeedWithRandom\noverloads moves to AddRandomlySeeded<TEntity>. EnsureUniqueRandomPrimaryKeys\nreplaces `entities.Where(... !used.Add(...))` with a plain loop and an explicit\ncontinue; the evaluation order (and so which keys are claimed) is unchanged.\n\nEF6: Build and BuildAsync share ResolveContextCreator and PrepareSeedContext,\nleaving only SaveChanges vs SaveChangesAsync in each.\n\nAssertions: Should(DbSet<TEntity>) gets a comment that it duplicates\nShould(IQueryable<TEntity>) and is kept as shipped API.\n\nNo behaviour change. Closes #573\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 18a367ca4525dd79edf1bd0b11830d241d36be72)\n\n* refactor: reword the Should(DbSet) overload note so it does not read as commented-out code\n\nInspectCode (S125) flagged the explanatory comment above the DbSet overload as commented-out\ncode because it spelled out the method signatures. Same information, prose form.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* perf: resolve model metadata once per type when seeding; no discarded Fixture\n\nEnsureUniqueRandomPrimaryKeys and ReconcileRandomForeignKeys looked up the EF\nentity type / primary key for every seeded row; both now build a per-CLR-type\ndictionary first (Distinct().ToDictionary), so N rows of one type cost one\nlookup. Row order and grouping are unchanged.\n\nBoth AutoFixtureRandomEntityCreator copies allocated a Fixture in the property\ninitializer, which the Fixture-taking ctor then discarded; the parameterless\nctor allocates it instead.\n\nAdds an InMemory_SeedWithRandom_ForeignKeys benchmark (random principals plus\nrandom dependents with a required FK) on a separate context so the existing\nseries keep their model.\n\nRefs #572 (Bogus Faker caching and the Activator fallback compile are deferred;\nsee the PR description).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit a6e86aeb90c647fc3b499a5cfa9afafd522d0db1)\n\n* style(src): formatting sweep (field naming/placement, member spacing, throw layout, newlines)\n\n- DbContextBuilder: IntegralKeyTypes -> _integralKeyTypes, hoisted into the\n  field block; trailing newline.\n- SqliteModelCustomizer: no blank lines after the class brace; three blank\n  lines between members; the many-to-many backing field and property moved up\n  beside the other field/property pairs; stray blank line before a closing\n  brace removed; trailing newline.\n- DbSetAssertions: the six DbContextAssertionException throws use the Allman\n  argument layout.\n- Stray blank lines after `{` / before `}` removed in the SQLite extensions,\n  both creators and both ICreateRandomEntities; trailing newline on the\n  Abstractions interface.\n- The private UseSqlite helper drops its `this` modifier (callers already use\n  static syntax).\n- SqliteDbContextCreator: comment on why the ctor opens synchronously.\n- Core-EF6..EF10 csproj: the ISeedProfile Compile Include uses `\\` like the\n  other twelve.\n\nNo behaviour change. Closes #574\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit e5fc5ad3072aa318555a265647f2c549f5fb36e6)\n\n* build(src): stop packing icons as content files; csproj hygiene\n\n#576: the -Core-EFx wrappers and -EF6 declared the PNG/ICO files as <Content>\nitems, which a packable library packs by default, so each package carried\nthem under content/ and contentFiles/ (copied into consuming projects). The\nitems are removed; the root icon still packs via its <None Pack=\"True\">.\n\n#577:\n- coverlet.collector removed from the 7 library projects (tests keep it).\n- <ApplicationIcon> removed from Core and the five wrappers; the per-wrapper\n  dbcontext-builder.ico copies (used only by it and the Content items) are\n  deleted.\n- <PackageRequireLicenseAcceptance> removed from all 10 src csproj (MIT).\n- Retired -Core (IsPackable=false): dead package metadata and Pack items\n  removed.\n- Wrapper ReadMe.md stubs say EF Core N, point classic EF6 users at -EF6, and\n  note the package readme is the root README.\n(The BannedApiAnalyzers 5.6.0 alignment shipped in the protected PR #630.)\n\nCloses #576\nCloses #577\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 72606b4566a4633dd90ccc55b3528ab3f7b72d33)\n(cherry picked from commit 16710442a8b2876386dbdb26c02224d86788d0df)\n\n* ci: re-trigger the PR checks after the base retarget to main\n\nThe base changed from style/src-formatting-sweep to main after the last push; a base\nchange alone does not fire pr.yaml, so the eight required checks never reported.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T15:47:53-04:00",
          "tree_id": "042403d403760624536df242fe64bb7bc9718e76",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/02cabc9eb0e306110f43242b67221aa656769b48"
        },
        "date": 1791748191157,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 24009.66455078125,
            "unit": "ns",
            "range": "± 37.37528957200993"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 35024.16658528646,
            "unit": "ns",
            "range": "± 1588.5718847063642"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 221555.99967447916,
            "unit": "ns",
            "range": "± 14372.105793265273"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 241296.853515625,
            "unit": "ns",
            "range": "± 13186.100561911107"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 25139.63299560547,
            "unit": "ns",
            "range": "± 612.3693600395169"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 62323.636393229164,
            "unit": "ns",
            "range": "± 7492.895530047504"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 436019.7958984375,
            "unit": "ns",
            "range": "± 77673.88051580456"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 815649.80078125,
            "unit": "ns",
            "range": "± 274183.04598141153"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 24329.055033365887,
            "unit": "ns",
            "range": "± 18.97236301900449"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 338230.8984375,
            "unit": "ns",
            "range": "± 9105.587074892788"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1779598.7109375,
            "unit": "ns",
            "range": "± 52461.392550117715"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3516257.09375,
            "unit": "ns",
            "range": "± 69525.79032043368"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ffe50b09938554454e902a910840eb2667f4f05",
          "message": "test(concurrency): assert the Coyote rewrite when required; correct the fuzz count range (#668)\n\nConcurrentBuilderIsolationTests fails when COYOTE_REQUIRE_REWRITTEN=1 (set by\ncoyote.yaml since #640) and the loaded test assembly is not Coyote-rewritten,\ninstead of passing on the un-rewritten smoke path that explores no\ninterleaving. pr.yaml leaves the variable unset, so its un-rewritten run is\nunchanged.\n\nRandomEntityCreatorProperties' doc no longer claims count is fuzzed across\nthe full int range: FsCheck's Int32 arbitrary yields [-size, size], i.e.\n[-100, 100] at the default EndSize; the +/-5,000 guard is reached only by the\npinned unit tests.\n\nCloses #618\n\n\n(cherry picked from commit 1fd2109cd00d277b3e117ccaee53f7889bc7dab5)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T18:54:33-04:00",
          "tree_id": "989cb190dd8a0411b7e255f6a37aef37e1531128",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/0ffe50b09938554454e902a910840eb2667f4f05"
        },
        "date": 1791759409800,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 37517.66315714518,
            "unit": "ns",
            "range": "± 1671.9716116829618"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60222.77217610677,
            "unit": "ns",
            "range": "± 1663.0820160119367"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 255714.43326822916,
            "unit": "ns",
            "range": "± 18018.255755161026"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 274172.4342447917,
            "unit": "ns",
            "range": "± 32739.071852122357"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 37999.11977132162,
            "unit": "ns",
            "range": "± 1636.5472698950794"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 125449.1337890625,
            "unit": "ns",
            "range": "± 13033.59179776212"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 483788.9856770833,
            "unit": "ns",
            "range": "± 23957.71968985736"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 846383.03515625,
            "unit": "ns",
            "range": "± 77838.827081451"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 37637.494079589844,
            "unit": "ns",
            "range": "± 1281.5295146356411"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 434981.2669270833,
            "unit": "ns",
            "range": "± 6764.634924638604"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3829145.5338541665,
            "unit": "ns",
            "range": "± 941134.9334667496"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 7976422.1875,
            "unit": "ns",
            "range": "± 2364677.8911751383"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f17aaa22794b96f75d2991829bbbb712b14efe63",
          "message": "docs(copilot): analyzers apply to projects that inherit the root props (#679)\n\nReview on #679: \"on every project\" was wrong. examples/Directory.Build.props\nand extra-projects/Directory.Build.props stop MSBuild's search without\nimporting the root, so those projects do not load the analyzer set. The\nguidance now names that scope and the two exceptions.\n\n\n(cherry picked from commit 42497a98bc5a94d04048e94160dd3e5977283a5a)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T21:55:30-04:00",
          "tree_id": "4a51fa178f60c8e4fa17dc679ac59d33e9472d2c",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/f17aaa22794b96f75d2991829bbbb712b14efe63"
        },
        "date": 1791770600478,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 40096.81231689453,
            "unit": "ns",
            "range": "± 1527.513511664524"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 63410.66328938802,
            "unit": "ns",
            "range": "± 2290.088722588612"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 263364.9290364583,
            "unit": "ns",
            "range": "± 23297.535462223754"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 10750646.026041666,
            "unit": "ns",
            "range": "± 135740.35143268717"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 303738.2561848958,
            "unit": "ns",
            "range": "± 28123.016660132766"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 39622.260091145836,
            "unit": "ns",
            "range": "± 2315.982170372915"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 134424.75520833334,
            "unit": "ns",
            "range": "± 7395.765247252292"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 496220.4381510417,
            "unit": "ns",
            "range": "± 22268.092343332864"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 11379241.109375,
            "unit": "ns",
            "range": "± 101999.63656420178"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 936573.814453125,
            "unit": "ns",
            "range": "± 134497.64263276666"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 40016.187825520836,
            "unit": "ns",
            "range": "± 1459.3414934871482"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 452669.0813802083,
            "unit": "ns",
            "range": "± 4752.08895544531"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3877056.640625,
            "unit": "ns",
            "range": "± 1452831.6262633181"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 19739033.895833332,
            "unit": "ns",
            "range": "± 584539.7421806155"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 5228418.026041667,
            "unit": "ns",
            "range": "± 180669.70616960514"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0e414936d75b27438a97d7411f3fc0c5a03159f",
          "message": "build: one src/Version.props for the version, AssemblyVersion pin and baseline (#693)\n\n* build: forward slashes in the Version.props import; split a run-on doc line\n\nReview on #693:\n- The ten src csprojs import ../Version.props with forward slashes, the\n  portable spelling. MSBuild accepts either, and the repo already uses both\n  styles; the newer ProjectReference/Compile entries use '/'.\n- The validate-release item in RELEASE-WORKFLOW-SETUP.md is two sentences\n  instead of one comma chain.\n\nVerified: all ten projects still evaluate Version 0.9.0 and baseline 0.9.0\n(dotnet msbuild -getProperty).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit bcab13cf982d82eae6ec8655666419cccde1a1a6)\n(cherry picked from commit 4baa33769e06f1017c18f40beff730973df3a6bb)\n(cherry picked from commit 8c910c3d518778665e6fd3244b72568f9674b44d)\n\n* build: one src/Version.props for the version, AssemblyVersion pin and baseline\n\nAll nine packages ship in lockstep, but <Version>, the AssemblyVersion\n1.0.0.0 pin, the derived FileVersion and PackageValidationBaselineVersion\nwere repeated in every src csproj (10, 10, 10 and 8 copies), so each\nrelease and each baseline bump meant editing ten files by hand.\n\nThey now live once in src/Version.props, which every src csproj imports.\nEffective values are unchanged for every project (Version 0.9.0,\nAssemblyVersion 1.0.0.0, FileVersion 0.9.0.0, baseline 0.9.0); the\nunpackable -Core project ignores the baseline because it sets\nEnablePackageValidation=false.\n\ndocs/RELEASE-WORKFLOW-SETUP.md now points at src/Version.props. The\nrelease.yaml check that reads it is the previous PR in the stack.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 44229083c2b6fac3505b90cc1fdb414145318b4d)\n(cherry picked from commit 1207f95d1ca673305c1085a0cf835b18941e33fe)\n(cherry picked from commit 6c62e0fb172c54a362ddd93ffacea5b3cce719ca)\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T15:52:31-04:00",
          "tree_id": "9b3152edc0eafbd9d5ac590fcecc4afaed081831",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/a0e414936d75b27438a97d7411f3fc0c5a03159f"
        },
        "date": 1791835200732,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 29905.268391927082,
            "unit": "ns",
            "range": "± 2250.177251763766"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 42186.885416666664,
            "unit": "ns",
            "range": "± 1334.8659424403654"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 208892.86197916666,
            "unit": "ns",
            "range": "± 22526.053329195216"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 9381984.903645834,
            "unit": "ns",
            "range": "± 58201.03057982978"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 228935.61881510416,
            "unit": "ns",
            "range": "± 22660.99057366698"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 29336.688975016277,
            "unit": "ns",
            "range": "± 20.894183861154183"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 65783.00634765625,
            "unit": "ns",
            "range": "± 4479.95698911909"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 430659.1077473958,
            "unit": "ns",
            "range": "± 59188.11970229829"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 10286038.903645834,
            "unit": "ns",
            "range": "± 140249.74868670502"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 725714.7708333334,
            "unit": "ns",
            "range": "± 125581.760687611"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 28971.811513264973,
            "unit": "ns",
            "range": "± 59.83180795175996"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 291965.1803385417,
            "unit": "ns",
            "range": "± 7560.876956505443"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3393418.8307291665,
            "unit": "ns",
            "range": "± 1289273.0838536252"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 14894758.8984375,
            "unit": "ns",
            "range": "± 1454189.695484016"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 6997162.786458333,
            "unit": "ns",
            "range": "± 2848331.315147827"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fc81b83affd832f92374258e9161de579782a94",
          "message": "fix(ef6): Build/BuildAsync seed the database only once per builder (#748)\n\n* fix(ef6): Build/BuildAsync seed the database once per creator (#734)\n\nThe classic EF6 DbContextBuilder<T> re-ran the whole seed on every\nBuild()/BuildAsync() call on one builder, re-adding the same instances to\nthe same Effort database. Mirror the EF Core builder's #559 fix:\n\n- remember the creator whose database has been seeded (_seededCreator);\n  later builds on it return a context without seeding again;\n- a new creator (UseEffort) is a new, empty database and is seeded again;\n- every SeedWith/SeedWithRandom overload throws InvalidOperationException\n  after the first build on the current creator (same wording as Core);\n- class and Build/BuildAsync remarks document the contract.\n\nTests: BuildReentrancyTests (9 cases), all failing before the change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(ef6): use AsEnumerable, not ToList, to switch to LINQ-to-Objects\n\nAddresses code-scanning alert 3352 (S2971) on #748. The query only needs\nto leave EF6 so StringComparer.Ordinal can be used; AsEnumerable does that\nwithout materialising a list.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:37:46-05:00",
          "tree_id": "cb89108dd2f9069d90bbe76396906f4099d82b25",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/6fc81b83affd832f92374258e9161de579782a94"
        },
        "date": 1793645560737,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 39630.875244140625,
            "unit": "ns",
            "range": "± 1888.426044615019"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 59989.456034342445,
            "unit": "ns",
            "range": "± 1397.154925264009"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 261625.85188802084,
            "unit": "ns",
            "range": "± 25233.701256845055"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 10523853.90625,
            "unit": "ns",
            "range": "± 109623.36269907915"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 280173.560546875,
            "unit": "ns",
            "range": "± 30608.805243285686"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 39140.90637207031,
            "unit": "ns",
            "range": "± 1613.475752613237"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 118155.36165364583,
            "unit": "ns",
            "range": "± 16297.216361273478"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 482216.7835286458,
            "unit": "ns",
            "range": "± 50467.51922266828"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 11433787.171875,
            "unit": "ns",
            "range": "± 331294.94161133457"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 831657.5924479166,
            "unit": "ns",
            "range": "± 80760.15035084756"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 41137.444356282555,
            "unit": "ns",
            "range": "± 1328.8421865125408"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 479508.9869791667,
            "unit": "ns",
            "range": "± 17794.777137281435"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3517818.4296875,
            "unit": "ns",
            "range": "± 954078.9786608678"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 19903508.104166668,
            "unit": "ns",
            "range": "± 235518.76335653293"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 6593932.921875,
            "unit": "ns",
            "range": "± 2220577.501125857"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83efe6482ac9bc95a9b01229ae4970869bc98499",
          "message": "fix(seeding): check nested-sequence items in every SeedWith overload; clear error for an exhausted byte/short key (#749)\n\n* fix(seeding): validate nested-sequence items in every SeedWith overload; name an exhausted narrow key (#735)\n\n- SeedWith(params) / SeedWith(IEnumerable<T>) flattened a nested\n  IEnumerable<object> item with AddRange, so a null or string inside it\n  slipped through (the bug #560 fixed only for the single-entity\n  overload). All three overloads now go through one AddSequenceItems\n  helper (buffered, per-item null/string check), on the EF Core and EF6\n  builders. This also makes the single-entity overload share the arms,\n  as #740 asked.\n- EnsureUniqueRandomPrimaryKeys converted a long candidate into a byte /\n  short key with Convert.ChangeType, which threw a bare OverflowException\n  past 255 / 32,767 rows. It now throws an InvalidOperationException that\n  names the entity, the key and its largest value.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(seeding): share the integral-key table outside the generic builder; drop redundant type arguments\n\nInspectCode flagged the static Dictionary in DbContextBuilder<T>: a static field in a\ngeneric type is duplicated per closed type. Move it to the non-generic internal\nIntegralKeyTypes class (linked into the five -Core-EFx projects like the other Core\nsources). Also drop the redundant <object> type argument on the two IEnumerable\nSeedWith calls in the new tests; inference picks the same IEnumerable<TEntity> overload.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T13:47:41-05:00",
          "tree_id": "3bdb5690556b8a82b85b6549824506a070b883ca",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/83efe6482ac9bc95a9b01229ae4970869bc98499"
        },
        "date": 1793731835883,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 27765.861078898113,
            "unit": "ns",
            "range": "± 2111.40831883045"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 37614.81951904297,
            "unit": "ns",
            "range": "± 1355.0541919397908"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 192348.3836263021,
            "unit": "ns",
            "range": "± 7788.106567854749"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 8598912.268229166,
            "unit": "ns",
            "range": "± 327159.19039155287"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 217481.7869466146,
            "unit": "ns",
            "range": "± 20228.16020627249"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 26866.025848388672,
            "unit": "ns",
            "range": "± 1209.6487683008754"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 63325.478515625,
            "unit": "ns",
            "range": "± 3888.428913519684"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 441595.6412760417,
            "unit": "ns",
            "range": "± 83611.76579461867"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 9141997.078125,
            "unit": "ns",
            "range": "± 229018.0771686029"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 779087.248046875,
            "unit": "ns",
            "range": "± 217869.0876260333"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 25718.692464192707,
            "unit": "ns",
            "range": "± 649.404783167329"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 284534.0572916667,
            "unit": "ns",
            "range": "± 7707.033379997185"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3553396.5234375,
            "unit": "ns",
            "range": "± 858781.9757118529"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 13033212.028645834,
            "unit": "ns",
            "range": "± 754115.8609351995"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3638587.0677083335,
            "unit": "ns",
            "range": "± 156413.43576045186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ce3a6275e03c149072f96e3bfc6a81b57e32e5c",
          "message": "docs: fix documentation drift from #737 (#753)\n\n- .github/sourcelink/README.md: the consumer references -Core-EF10, not\n  the retired -Core.\n- README / docfx_project/index.md: say the classic -EF6 package is not in\n  the API reference (docs are generated for net10.0; -EF6 is net4x only)\n  and where its surface is documented instead.\n- docs/DOCFX-VERSION-PICKER.md: drop the DateTime-Extensions / D20-Dice\n  provenance notes.\n- Core-EF7..EF10 test wrapper ReadMe.md: \"contains no source of its own;\n  it links ...\" (and no trailing space).\n- EF6 test csproj: the CS1591 suppression is permanent; reword the comment\n  that promised an untracked follow-up.\n\nThe CONTRIBUTING \"(CI mode)\" item is in #723.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T15:05:19-05:00",
          "tree_id": "faed48f79259aa64fce2a3e5c3b82631c106e9dc",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/4ce3a6275e03c149072f96e3bfc6a81b57e32e5c"
        },
        "date": 1793736629439,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 35316.044860839844,
            "unit": "ns",
            "range": "± 2511.9342816913572"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 47466.48474121094,
            "unit": "ns",
            "range": "± 2184.5797511310243"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 263431.9518229167,
            "unit": "ns",
            "range": "± 21557.363809570783"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 11851923.609375,
            "unit": "ns",
            "range": "± 170929.9576553038"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 271687.849609375,
            "unit": "ns",
            "range": "± 26981.8463073881"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 35295.410400390625,
            "unit": "ns",
            "range": "± 2349.5283993325584"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 153659.7820638021,
            "unit": "ns",
            "range": "± 44501.62023350105"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 498542.0048828125,
            "unit": "ns",
            "range": "± 17581.79639372585"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 12597287.880208334,
            "unit": "ns",
            "range": "± 116534.78101636675"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 954706.00390625,
            "unit": "ns",
            "range": "± 140373.64161894552"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 34787.654469807945,
            "unit": "ns",
            "range": "± 2811.0682800559584"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 424646.185546875,
            "unit": "ns",
            "range": "± 11965.383002111645"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3824230.15625,
            "unit": "ns",
            "range": "± 1435399.6356256572"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 18646796.979166668,
            "unit": "ns",
            "range": "± 1132229.5478099484"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 4884922.630208333,
            "unit": "ns",
            "range": "± 127206.04283535591"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "219a303d420d234809b86fab390db55c4fbd6d8e",
          "message": "ci: run the compile-link parity check in Stage 2 and build-pr.ps1 (#755)\n\n* ci: run scripts/compile-link-parity.ps1 in Stage 2 and build-pr.ps1 (#738)\n\n- pr.yaml Stage 2: a step after the TFM parity guard runs main's copy of\n  the script (the same trusted-copy pattern; skips with a notice until\n  the script is on main). A mismatch fails the step.\n- build-pr.ps1 runs it locally; a mismatch is a failure.\n- The script joins the protected-file lists in pr.yaml and\n  protected-files.yaml, and the table in docs/WORKFLOW_SECURITY.md,\n  because CI executes it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore(split): move this PR's protected files to their own PR\n\nThe protected-files guard fails a PR that changes protected files together with anything\nelse, and nothing can bypass it. This commit restores .github/workflows/pr.yaml,\n.github/workflows/protected-files.yaml and scripts/build-pr.ps1 to the base's version, so\nthis PR carries only the docs/WORKFLOW_SECURITY.md row. The same three files are\nre-applied unchanged by the PR stacked directly above this one.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T20:10:44-05:00",
          "tree_id": "d1dae10805799465427fbdd13df3ecf6a78673d8",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/219a303d420d234809b86fab390db55c4fbd6d8e"
        },
        "date": 1793754797091,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 26078.494822184246,
            "unit": "ns",
            "range": "± 1181.866776850246"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 35356.739196777344,
            "unit": "ns",
            "range": "± 1630.379380906546"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 225375.8369140625,
            "unit": "ns",
            "range": "± 13429.956972704009"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 8266377.143229167,
            "unit": "ns",
            "range": "± 47218.323234572345"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 254580.3009440104,
            "unit": "ns",
            "range": "± 22350.262998254046"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 25311.48198445638,
            "unit": "ns",
            "range": "± 73.4722273768179"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 61566.30615234375,
            "unit": "ns",
            "range": "± 5270.465752782289"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 449324.2513020833,
            "unit": "ns",
            "range": "± 80968.58308158797"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 8674609.033854166,
            "unit": "ns",
            "range": "± 57625.20882437703"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 947494.7434895834,
            "unit": "ns",
            "range": "± 232457.69645227384"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 25161.221771240234,
            "unit": "ns",
            "range": "± 194.75430208829613"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 336929.6848958333,
            "unit": "ns",
            "range": "± 11146.679360706761"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1792764.0260416667,
            "unit": "ns",
            "range": "± 46707.70443307628"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 13204421.864583334,
            "unit": "ns",
            "range": "± 147951.16290910516"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3508590.1328125,
            "unit": "ns",
            "range": "± 69947.75506588878"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1560a267d8977317a330079f73ae37ae721452ef",
          "message": "perf(bogus): cache the configured Faker per entity type (#572) (#790)\n\nBogusRandomEntityCreator registered twelve RuleForType rules on a new\nFaker<TEntity> for every CreateRandomEntities call. A static generic holder\nnow builds it once per type; Generate runs under a lock on that instance\nbecause Faker<T> keeps per-instance state.\n\nThe compiled DbContextActivator ctor half of #572 is already in place:\nGetConstructor's default binder matches a non-generic DbContextOptions ctor\ntoo (DbContextActivatorTests proves it), so only unconstructible shapes reach\nActivator. The fallback comment now says so.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T11:58:53-05:00",
          "tree_id": "e0ea9d7b1e9961157683e48d8c921ac79af075af",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/1560a267d8977317a330079f73ae37ae721452ef"
        },
        "date": 1793984483072,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 38828.843811035156,
            "unit": "ns",
            "range": "± 1802.0036277961344"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 61346.433837890625,
            "unit": "ns",
            "range": "± 1628.9796346999915"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 268106.171875,
            "unit": "ns",
            "range": "± 17472.41849518134"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 10006566.447916666,
            "unit": "ns",
            "range": "± 96951.6595819908"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 272317.294921875,
            "unit": "ns",
            "range": "± 25693.69361231938"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 39243.06335449219,
            "unit": "ns",
            "range": "± 1690.447583636218"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 126536.2646484375,
            "unit": "ns",
            "range": "± 11246.67581792211"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 470943.5455729167,
            "unit": "ns",
            "range": "± 27629.024513627894"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 11544809.8125,
            "unit": "ns",
            "range": "± 193379.52308236703"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 895538.6119791666,
            "unit": "ns",
            "range": "± 175591.87696307502"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 38677.77168782552,
            "unit": "ns",
            "range": "± 1575.5885294336235"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 446719.3841145833,
            "unit": "ns",
            "range": "± 8481.284149380335"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 3358521.453125,
            "unit": "ns",
            "range": "± 784092.9969032033"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 19883772.255208332,
            "unit": "ns",
            "range": "± 59920.47916679615"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 7744005.291666667,
            "unit": "ns",
            "range": "± 1829637.2444782197"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58408c96d9de60f2fc35d86370f17ddc771da547",
          "message": "build(deps): Bump the github-actions group with 4 updates (#798)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T16:51:41-05:00",
          "tree_id": "e74267334bdb3eb2f3278935c17881537134614b",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/58408c96d9de60f2fc35d86370f17ddc771da547"
        },
        "date": 1794434184789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 18808.458821614582,
            "unit": "ns",
            "range": "± 350.78417684760313"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 25709.89434814453,
            "unit": "ns",
            "range": "± 425.5863288119853"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 104997.9541015625,
            "unit": "ns",
            "range": "± 23036.560423246046"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 6335227.475260417,
            "unit": "ns",
            "range": "± 247630.61098558933"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 189530.09147135416,
            "unit": "ns",
            "range": "± 28654.359188299866"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 18655.674224853516,
            "unit": "ns",
            "range": "± 454.1804947393223"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 48469.95361328125,
            "unit": "ns",
            "range": "± 3294.8695316688286"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 208130.0703125,
            "unit": "ns",
            "range": "± 23547.368741674378"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 7481538.6484375,
            "unit": "ns",
            "range": "± 354625.5453650054"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 439567.8030598958,
            "unit": "ns",
            "range": "± 73728.32191476347"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 18836.11875406901,
            "unit": "ns",
            "range": "± 291.5178947786361"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 183382.01440429688,
            "unit": "ns",
            "range": "± 4280.61113850175"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1290131.1927083333,
            "unit": "ns",
            "range": "± 53480.29378454126"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 11196535.283854166,
            "unit": "ns",
            "range": "± 752081.3209133139"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3224718.2552083335,
            "unit": "ns",
            "range": "± 657159.3986384788"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87ca59bb6b38b7d2dadd33a09449694d6c40f934",
          "message": "ci: install the .NET 11.0.x SDK and let net11.0 through the TFM filters (#808)\n\nEvery actions/setup-dotnet step now installs 11.0.x beside 10.0.x, and the\nStage 1/2/3 and build-pr.ps1 TFM allowlists accept net11.0, so the\nnet11.0 slots and the global.json 11.0.100 pin (next PR) have an SDK and\nare not filtered out. Stage job names are unchanged, so the required\nchecks on main still match.\n\nRefs #799\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T18:56:45-05:00",
          "tree_id": "d648ad950023ec6d5985ba7faa490c95aa973f07",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/87ca59bb6b38b7d2dadd33a09449694d6c40f934"
        },
        "date": 1795219485472,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 18149.347747802734,
            "unit": "ns",
            "range": "± 913.6286378161205"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 23098.06758626302,
            "unit": "ns",
            "range": "± 1496.1158724215186"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 97070.31315104167,
            "unit": "ns",
            "range": "± 33255.94230889059"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 5950068.696614583,
            "unit": "ns",
            "range": "± 87403.87249710399"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 214266.13444010416,
            "unit": "ns",
            "range": "± 39917.97019738025"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 17663.554931640625,
            "unit": "ns",
            "range": "± 377.3833513860181"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 45441.0908203125,
            "unit": "ns",
            "range": "± 1377.8230980956728"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 206922.234375,
            "unit": "ns",
            "range": "± 23110.5805109464"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 6628024.809895833,
            "unit": "ns",
            "range": "± 186278.63977862845"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 403448.6868489583,
            "unit": "ns",
            "range": "± 45263.37966860501"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 17455.222330729168,
            "unit": "ns",
            "range": "± 451.4667866044859"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 167590.89192708334,
            "unit": "ns",
            "range": "± 5252.294439946988"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1240269.3984375,
            "unit": "ns",
            "range": "± 72918.54764541762"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 9126261.6796875,
            "unit": "ns",
            "range": "± 258184.8558209456"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 2552723.7604166665,
            "unit": "ns",
            "range": "± 72188.4841113492"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b227b3542e8b8381b5ea3ec9ca7c91c0086bcdef",
          "message": "build: add net11.0 to the multi-target packages and test projects (#799, part 2) (#809)\n\n* ci: install the .NET 11.0.x SDK and let net11.0 through the TFM filters\n\nEvery actions/setup-dotnet step now installs 11.0.x beside 10.0.x, and the\nStage 1/2/3 and build-pr.ps1 TFM allowlists accept net11.0, so the\nnet11.0 slots and the global.json 11.0.100 pin (next PR) have an SDK and\nare not filtered out. Stage job names are unchanged, so the required\nchecks on main still match.\n\nRefs #799\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build: add net11.0 to the multi-target packages and test projects\n\nAppends net11.0 after net10.0 in every multi-TFM list #799 names\n(Abstractions, AutoFixture, Bogus and the Core, EF7/8/9, AutoFixture and\nBogus test projects) and moves global.json to 11.0.100 (latestFeature).\nThe net11.0 slots take the net10.0 per-TFM items, so AutoFixture/Bogus\nnet11.0 bind to Core-EF10 and the tests run EF Core 10 on .NET 11. The\nEF6 (.NET Framework only) projects are unchanged.\n\nCloses #799\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(readme): the build now needs the .NET 11 SDK (global.json 11.0.100)\n\nRefs #799\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T20:12:59-05:00",
          "tree_id": "cf77b368119f6149b22c74c09cb64a9180e5bbc8",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/b227b3542e8b8381b5ea3ec9ca7c91c0086bcdef"
        },
        "date": 1795223734264,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 37077.38506062826,
            "unit": "ns",
            "range": "± 1717.7398218116743"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 60292.569315592445,
            "unit": "ns",
            "range": "± 1449.1541744722663"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 267757.4469401042,
            "unit": "ns",
            "range": "± 14551.009599464298"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 10491496.5625,
            "unit": "ns",
            "range": "± 89065.86110835566"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 267992.5891927083,
            "unit": "ns",
            "range": "± 22810.177264870035"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 38478.16245524088,
            "unit": "ns",
            "range": "± 1684.288746366629"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 122588.13216145833,
            "unit": "ns",
            "range": "± 9268.865214480242"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 504269.6796875,
            "unit": "ns",
            "range": "± 38716.65429080583"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 10993040.6328125,
            "unit": "ns",
            "range": "± 83894.2519688628"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 979137.2994791666,
            "unit": "ns",
            "range": "± 100459.11457999898"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 38480.122884114586,
            "unit": "ns",
            "range": "± 1801.2669852560205"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 438491.4427083333,
            "unit": "ns",
            "range": "± 7628.264146849472"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 4472904.166666667,
            "unit": "ns",
            "range": "± 1191771.678817804"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 18319240.140625,
            "unit": "ns",
            "range": "± 373009.74135309225"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 7662097.4375,
            "unit": "ns",
            "range": "± 1797703.156326894"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fcf97695058ad20fefada71675e2d66bcbbdb1f",
          "message": "feat: add the Wolfgang.DbContextBuilder-Core-EF11 package and bind the net11.0 slots to it (#820, part 1) (#821)\n\n* feat: add the Wolfgang.DbContextBuilder-Core-EF11 package and bind the net11.0 slots to it (#820)\n\n- src/Wolfgang.DbContextBuilder-Core-EF11: net11.0, EF Core / InMemory / Sqlite\n  pinned [11.0.0,12.0.0), EF_CORE_11 and EF_CORE_11_OR_GREATER, the same shared-source\n  links as EF10. Every API entry is in PublicAPI.Unshipped.txt (nothing shipped yet),\n  and package validation runs without a baseline until the first release.\n- tests/Wolfgang.DbContextBuilder-Core.Tests.Unit-EF11 and extra-projects/AdventureWorks-EF11\n  (a copy of the EF Core 10 scaffold; SCAFFOLDING.md says why). -Core grants the new\n  test assembly InternalsVisibleTo like the other wrappers.\n- AutoFixture and Bogus: the net11.0 build references -Core-EF11 instead of -Core-EF10;\n  the AutoFixture tests' net11.0 slot uses AdventureWorks-EF11 and the EF_CORE_11 constants.\n- The three new single-TFM csproj files use <TargetFrameworks> (plural): DevSkim\n  DS450000 reads <TargetFramework>net11 as .NET Framework 1.1.\n- slnx, README, docfx pages, examples, copilot-instructions, ADR-0001, SECURITY.md and\n  the compile-link-parity help text name EF11; changelog fragments updated and added.\n\n-Core-EF10 stays on EF Core 10, pinned [10.0.12,11.0.0).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* style(adventureworks-ef11): put each record's opening brace on its own line (#820)\n\nThe copied EF10 scaffold had \"public partial record X{\" in 89 entity\nfiles. Allman style, per review on #821.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T10:23:16-05:00",
          "tree_id": "93b71ca67b356195fb8920794c9f451e2d5adf52",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/5fcf97695058ad20fefada71675e2d66bcbbdb1f"
        },
        "date": 1795965956248,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 25635.60724894206,
            "unit": "ns",
            "range": "± 185.37599848422786"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 37704.57777913412,
            "unit": "ns",
            "range": "± 1826.231193870882"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 232253.6267903646,
            "unit": "ns",
            "range": "± 13709.344210671721"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 8138655.890625,
            "unit": "ns",
            "range": "± 36356.276506206625"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 266478.51969401044,
            "unit": "ns",
            "range": "± 7344.268934432023"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 26551.952901204426,
            "unit": "ns",
            "range": "± 2170.7581075750845"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 62418.170572916664,
            "unit": "ns",
            "range": "± 4041.4831484911265"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 435483.2151692708,
            "unit": "ns",
            "range": "± 50300.74566689194"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 8993640.565104166,
            "unit": "ns",
            "range": "± 93826.26712492607"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 528582.8307291666,
            "unit": "ns",
            "range": "± 46645.670501050314"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 26280.942596435547,
            "unit": "ns",
            "range": "± 316.24022190777913"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 362555.23828125,
            "unit": "ns",
            "range": "± 19373.72103291293"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 2029156.3893229167,
            "unit": "ns",
            "range": "± 280155.05919926544"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 13796808.072916666,
            "unit": "ns",
            "range": "± 534506.6841212183"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3579360.1640625,
            "unit": "ns",
            "range": "± 63336.84167902615"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9bdfac48027bfdd37f2a028e55aa67a90b5c19d",
          "message": "test(stryker): mark the equivalent mutants in the #834 survivor list as ignored (#836)\n\nEach annotation is a 'Stryker disable once <mutator> : <reason>' on the\nmutated line. The sentinel reservation (EnsureUniqueRandomPrimaryKeys)\nand the SqliteModelCustomizer null guard are equivalent only on the\nEF Core 6 build, so their annotation sits under #if and the EF Core 8+\nbuilds keep (and kill) those mutants. Two inline comments restated in the\nmethod summary are dropped to keep EnsureUniqueRandomPrimaryKeys within\nMA0051's 60-line limit.\n\nRefs #834\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T22:46:02-05:00",
          "tree_id": "e06a0d43bf1ad62517cb8104f8974a7706704fd3",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/a9bdfac48027bfdd37f2a028e55aa67a90b5c19d"
        },
        "date": 1796615310799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 19112.577473958332,
            "unit": "ns",
            "range": "± 176.80135592031272"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 26515.460001627605,
            "unit": "ns",
            "range": "± 1284.8851374551425"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 99037.79134114583,
            "unit": "ns",
            "range": "± 24408.081789819338"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 7272856.98046875,
            "unit": "ns",
            "range": "± 277253.81224785495"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 187111.79654947916,
            "unit": "ns",
            "range": "± 28195.190418216414"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 19742.167846679688,
            "unit": "ns",
            "range": "± 1213.567410270492"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 49759.738118489586,
            "unit": "ns",
            "range": "± 4475.642189955846"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 209730.71842447916,
            "unit": "ns",
            "range": "± 24363.96166325017"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 7067441.399739583,
            "unit": "ns",
            "range": "± 577554.2239931888"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 424872.6321614583,
            "unit": "ns",
            "range": "± 41341.114167136715"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 18925.656677246094,
            "unit": "ns",
            "range": "± 359.33440369338825"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 183164.53914388022,
            "unit": "ns",
            "range": "± 5685.3725853311"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1438039.875,
            "unit": "ns",
            "range": "± 58894.037158049214"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 12378794.859375,
            "unit": "ns",
            "range": "± 409193.4031569748"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 2762490.25,
            "unit": "ns",
            "range": "± 107006.72866957235"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc9cb5786f1df6f8c8aa3bfe9ff1045d3c974ec1",
          "message": "Release v0.10.0 — Core-EF11 package for EF Core 11, builder and seeding fixes (#837)\n\n* release: v0.10.0\n\nBump src/Version.props (the single lockstep version for every packable src\nproject) 0.9.0 -> 0.10.0. MINOR per the 0.x policy (last tag v0.9.0); the\ncycle also adds new public surface (the Wolfgang.DbContextBuilder-Core-EF11\npackage and net11.0 builds). Assemble 22 changelog fragments into the\n[0.10.0] section, fix the compare-link footer, and fold the Core-EF11\nPublicAPI.Unshipped.txt entries into its PublicAPI.Shipped.txt.\nAssemblyVersion (1.0.0.0 pin) and PackageValidationBaselineVersion are untouched.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:51:57-05:00",
          "tree_id": "5373e161bbb38bbc92d4ace00a503210b0bcd292",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/bc9cb5786f1df6f8c8aa3bfe9ff1045d3c974ec1"
        },
        "date": 1796666149049,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 18280.469126383465,
            "unit": "ns",
            "range": "± 442.08382059739256"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 25083.38335164388,
            "unit": "ns",
            "range": "± 181.79546074300842"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 88071.51171875,
            "unit": "ns",
            "range": "± 15007.612246496836"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 6734513.444010417,
            "unit": "ns",
            "range": "± 114389.5119972215"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 239031.8466796875,
            "unit": "ns",
            "range": "± 30703.472580744638"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 18470.80823771159,
            "unit": "ns",
            "range": "± 135.73820485915812"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 48107.5791015625,
            "unit": "ns",
            "range": "± 3397.6828355117736"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 206848.248046875,
            "unit": "ns",
            "range": "± 17350.29954460093"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 6965587.494791667,
            "unit": "ns",
            "range": "± 236069.77192210392"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 431640.4895833333,
            "unit": "ns",
            "range": "± 55998.13061415468"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 18783.32517496745,
            "unit": "ns",
            "range": "± 378.8667680527717"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 174648.22094726562,
            "unit": "ns",
            "range": "± 2389.2880722724067"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1354990.6223958333,
            "unit": "ns",
            "range": "± 112946.46660264696"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 9606615.809895834,
            "unit": "ns",
            "range": "± 484918.1401291204"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3091792.6901041665,
            "unit": "ns",
            "range": "± 314541.24418886466"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bde7e2f9c03fd539e7f0f4756cf36fe238dd40f",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.0 (#838)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:21:51-05:00",
          "tree_id": "6dcbef7741916cdcaebf030d712470b2c1e04a08",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/8bde7e2f9c03fd539e7f0f4756cf36fe238dd40f"
        },
        "date": 1796700383250,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 1)",
            "value": 27837.590789794922,
            "unit": "ns",
            "range": "± 1752.1314750272313"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 1)",
            "value": 37793.741760253906,
            "unit": "ns",
            "range": "± 2548.2885675389234"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 1)",
            "value": 241045.36067708334,
            "unit": "ns",
            "range": "± 35727.07230169262"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 1)",
            "value": 8683525.453125,
            "unit": "ns",
            "range": "± 59081.79931208813"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 1)",
            "value": 260935.45670572916,
            "unit": "ns",
            "range": "± 9800.053105444089"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 10)",
            "value": 26655.24688720703,
            "unit": "ns",
            "range": "± 64.61898417445973"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 10)",
            "value": 57430.91552734375,
            "unit": "ns",
            "range": "± 1243.8710391834493"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 10)",
            "value": 443233.9889322917,
            "unit": "ns",
            "range": "± 64725.26044105233"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 10)",
            "value": 9408987.447916666,
            "unit": "ns",
            "range": "± 494607.38853207295"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 10)",
            "value": 954254.8854166666,
            "unit": "ns",
            "range": "± 109288.41911175312"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_NoSeed(SeedCount: 100)",
            "value": 27935.37479654948,
            "unit": "ns",
            "range": "± 1490.7654231940605"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWith(SeedCount: 100)",
            "value": 339269.3216145833,
            "unit": "ns",
            "range": "± 10975.201578821929"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom(SeedCount: 100)",
            "value": 1834991.5807291667,
            "unit": "ns",
            "range": "± 15204.217930335262"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.Sqlite_SeedWith(SeedCount: 100)",
            "value": 13353843.859375,
            "unit": "ns",
            "range": "± 2743827.7437950503"
          },
          {
            "name": "Wolfgang.DbContextBuilderCore.Benchmarks.BuildAsyncBenchmarks.InMemory_SeedWithRandom_ForeignKeys(SeedCount: 100)",
            "value": 3891537.5885416665,
            "unit": "ns",
            "range": "± 74294.31474549233"
          }
        ]
      }
    ]
  }
}