window.BENCHMARK_DATA = {
  "lastUpdate": 1797749036984,
  "repoUrl": "https://github.com/Chris-Wolfgang/DbContextBuilder",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bd6b789ba60fe4f2edfadba698c88517bb27392c",
          "message": "ci(docfx): retry the gh-pages push after rebasing onto a newer tip (#527)\n\nThe docs deploy pushed to gh-pages once. benchmarks.yaml's /dev/bench chart\nand the stryker.yaml publish job's /dev/stryker chart also push there, and\none landing between the deploy's fetch and its push made the release's docs\ndeploy fail as non-fast-forward. Those writers touch only dev/, which the\ndeploy preserves, so on a rejected push the deploy now fetches gh-pages,\nrebases its single commit onto the new tip and pushes again, up to 5 tries.\nA rebase conflict aborts the rebase and fails the deploy.\n\nA shared concurrency group was the alternative; GitHub keeps one pending\njob per group, so a queued release deploy could be cancelled.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-03T02:47:15Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/bd6b789ba60fe4f2edfadba698c88517bb27392c"
        },
        "date": 1791105949679,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 90.65,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "cf291d1dd9f2b40950e0d5edfe9231172112c58d",
          "message": "ci(stryker): give the full run 240 minutes; it outgrew 120 (#300)\n\nThe full run took 54 min on 2026-09-30 (run 36770590098), 76 min on\n2026-10-04 (37188029950), and was cancelled at the 120-minute limit on\n2026-10-05 (37318653068) with 1240 mutants still in its test phase. A\nthird of detected mutants are timeouts (370 of 1074, 374 of 1173), each\nwaiting out Stryker's per-mutant timeout, so the run grows with the test\nsuite. 240 stays under GitHub's 360-minute job limit. Raising Stryker's\nconcurrency instead would load the runner and turn more mutants into\nload-sensitive timeouts, moving the score.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-05T15:45:37Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/cf291d1dd9f2b40950e0d5edfe9231172112c58d"
        },
        "date": 1791219940251,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.59,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "876cf4a9e7a135c82a9236216848f75eff59d7a6",
          "message": "exp: additional-timeout 30000 for a measurement run (#544); not for merge",
          "timestamp": "2026-10-05T15:49:43Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/876cf4a9e7a135c82a9236216848f75eff59d7a6"
        },
        "date": 1791220211708,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.59,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "ae054afbc584418761170c175473936e07094021",
          "message": "exp: unit tests only (test-case-filter) for a measurement run (#544); not for merge",
          "timestamp": "2026-10-05T17:17:32Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/ae054afbc584418761170c175473936e07094021"
        },
        "date": 1791225765040,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.59,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "33d9b767e8951a221dd8e6f4a8efef9dc9e3c026",
          "message": "exp: coverage-analysis off for a measurement run (#544); not for merge",
          "timestamp": "2026-10-05T18:44:26Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/33d9b767e8951a221dd8e6f4a8efef9dc9e3c026"
        },
        "date": 1791228843803,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 99.6,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2dde5fa486a767b1c00ab37eb5a6b6b584fd6d64",
          "message": "fix(sqlite): register EF SQLite services once and keep a single model customizer (#549)\n\nThe guard around AddEntityFrameworkSqlite() looked for a ServiceType of\nSqliteOptionsExtension, which is an options extension and never a DI\nservice, so it was always true. It now looks for the\nIDatabaseProvider -> DatabaseProvider<SqliteOptionsExtension> descriptor\nthat AddEntityFrameworkSqlite registers (verified present on EF Core 6-10).\n\nOld IModelCustomizer registrations were removed before\nAddEntityFrameworkSqlite ran, so EF's default ModelCustomizer was\nTryAdd-ed back next to the SQLite one. Removal now runs after EF's\nregistration, leaving exactly one customizer.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-08T12:52:25Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/2dde5fa486a767b1c00ab37eb5a6b6b584fd6d64"
        },
        "date": 1791472493309,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 91.71,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "473552758938ac7d8b7bb134c4ce577edc0fc94a",
          "message": "ci(stryker): measure AutoFixture and Bogus in project mode; re-base their floors (#552) (#555)\n\n* ci(stryker): ratchet the Core, EF6 and repository mutation floors up\n\nThe full run on main @ 2dde5fa (run 37784524025, 2026-10-08) measured\nCore 93.33 %, EF6 94.79 % and the repository 91.71 %. Lock that in:\nCore 75 -> 90, EF6 90 -> 92, break 75 -> 88 (each about 3 points under\nits score), with low/high moved to 90/95 since Stryker needs low >= break.\n\nAutoFixture (22.22 %) and Bogus (57.14 %) keep their floors: CI does not\ncredit their own unit tests with kills (#552), so those scores are\nunder-measured and get re-based once that is fixed.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(stryker): measure AutoFixture and Bogus in project mode; re-base their floors (#552)\n\nGives AutoFixture.Tests.Unit and Bogus.Tests.Unit their own\nstryker-config.json (project mode, run by the workflow after the umbrella\nrun once #554 is in) and leaves both packages out of the root config's\nmutate list. Solution mode lost their kills (#552); project mode, run\nlocally with the same settings on 2026-10-08, measures AutoFixture 96.30 %\n(26 of 27) and Bogus 100 % (7 of 7).\n\nFloors re-based on those scores, a correction like #544's: AutoFixture\n20 -> 92 (allows one more survivor), Bogus 50 -> 100 (no survivor, as the\ndocs already say for a 7-mutant package). The docs explain the mode and\nmark which scores came from where.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-09T00:35:06Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/473552758938ac7d8b7bb134c4ce577edc0fc94a"
        },
        "date": 1791512586255,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 93.55,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "146505450c1bc05c4b704e2d40cd9baab57d86a9",
          "message": "build: bump PackageValidationBaselineVersion to 0.9.0 (#645)\n\n0.9.0 is on the NuGet flatcontainer for all nine published packages, so the\nnine packable src projects now validate against it (was 0.8.1). The shadow\nsample's BaselineVersion moves with them, as its csproj says it must.\n\n-Core drops the property instead: IsPackable=false and\nEnablePackageValidation=false (since #432) make it inert, and there is no\n-Core 0.9.0 to point it at.\n\nLocal: dotnet pack with package validation passes for -Core-EF10,\nAbstractions and -EF6 against the 0.9.0 baseline; the shadow sample builds\nwith -p:UseBaselinePackage=true (0.9.0).\n\nRefs #628.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T02:02:59Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/146505450c1bc05c4b704e2d40cd9baab57d86a9"
        },
        "date": 1791706949177,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 94.58,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "24bbc24cc0f1a9444d84bab838a6fef738786ddc",
          "message": "chore: drop nonexistent issue-template labels; ignore docfx API output; step-into consumer defaults to -Core-EF10 (#686)\n\n- BUG_REPORT and feature_request no longer apply needs-triage /\n  feature-request: neither label exists, and GitHub silently drops unknown\n  form labels.\n- .gitignore ignores docfx_project/api/ (docfx metadata output) and drops the\n  TestResults/ rule [Tt]est[Rr]esult*/ already covers.\n- .github/sourcelink/consumer/StepIntoConsumer.csproj's default\n  LibraryProject is -Core-EF10 (the workflow already passes it since #639),\n  not the retired -Core.\n\nCloses #627\nCloses #591 (netcoredbg checksum still open - see PR body)\n\n\n(cherry picked from commit 65c549efaa121efb93ba2bcc6bc11fdac741854d)\n(cherry picked from commit 81e8cf0400471201fcfa5f66dd7979ed85628883)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T18:21:06Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/24bbc24cc0f1a9444d84bab838a6fef738786ddc"
        },
        "date": 1791829495781,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 94.95,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cc819d2b9e2a2c57678a7415a098b336e280679a",
          "message": "ci: key stryker's Dependabot skip on the actor too; drop stale pull_request_target wording (#592) (#722)\n\n#592 asked for every Dependabot exemption to key on both the PR author and the actor,\nso a person pushing to a Dependabot branch still gets the full checks. pr.yaml and\nprotected-files.yaml already do; stryker.yaml's job condition still skipped on\n`pull_request.user.login == 'dependabot[bot]'` alone. It now skips only when the\nauthor and the actor are both Dependabot.\n\nTwo pr.yaml comments still described the old pull_request_target setup: the changelog\njob's fail-closed note (it said a first-adoption PR could not reach the job because\npull_request_target runs main's pr.yaml) and the \"jobs don't share workspaces under\npull_request_target\" note. pr.yaml runs on pull_request now; the comments say what\nactually happens. No behaviour change in pr.yaml.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-13T02:52:12Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/cc819d2b9e2a2c57678a7415a098b336e280679a"
        },
        "date": 1792306739350,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 94.95,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534863141a3596e1798edf7b8f0c5ebfb4bbc8e9",
          "message": "ci: reproducible-build gate rebuilds twice on the reference runner; cross-OS informational (#795)\n\n* ci: reproducible-build gate rebuilds twice on the reference runner; cross-OS is informational\n\nThe guarantee anyone can rely on is that the same commit and SDK give the same bytes on the same kind of runner. release.yaml packs on windows-latest, so that is the reference. The old gate failed on any Ubuntu/Windows difference, which is not promised. Adds a manual verify-release job that compares a published release's assemblies and symbols with a fresh rebuild of its tag.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(repro): verify-release can rebuild with the exact SDK the release used\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(repro): fix the global.json line in the SDK pin step\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci(repro): disable runtime roll-forward when rebuilding with a pinned SDK\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T13:57:25Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/534863141a3596e1798edf7b8f0c5ebfb4bbc8e9"
        },
        "date": 1794145088006,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 96.92,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e3844164ff3dd6c412e6438b0c7f73556d2759cf",
          "message": "docs(reproducible-build): describe the global.json SDK pin (#804)\n\nOnce #800 adds global.json (10.0.100, latestFeature), the verifier doc's\n\"there is no global.json pin\" text is wrong. Say what the pin does and that\nan exact rebuild still overwrites it with the release's SDK.\n\nRefs #796\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T18:35:32Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/e3844164ff3dd6c412e6438b0c7f73556d2759cf"
        },
        "date": 1794753834087,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.36,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d2bb6be07cf9efc9305efafd9d67143650e27103",
          "message": "docs(readme): state the five-leg CI test matrix and the per-leg TFM rule (#811)\n\nRefs #797\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T13:35:26Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/d2bb6be07cf9efc9305efafd9d67143650e27103"
        },
        "date": 1795358961258,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.36,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c2d93c3adb4d67d5cdabba1ea46109023a807e7a",
          "message": "chore: protected config for the Core-EF11 package (#820, part 0) (#823)\n\n* chore: protected config for the Core-EF11 package (#820)\n\nProtected files only, split out of #821 (the Protected Files Guard rejects them\nalongside the package):\n- license-audit: allow SPDX \"blessing\" and override SQLite 3.53.4 to it. EF Core 11\n  Sqlite brings SQLitePCLRaw 3.x, which depends on the SQLite package; its licence is\n  a file reading \"SQLite is Public Domain\" (sqlite.org/copyright.html), which\n  nuget-license cannot map.\n- extra-projects/AdventureWorks-EF11: the scaffolder-noise DotSettings and the\n  Models/Generated/.editorconfig, copied unchanged from AdventureWorks-EF10.\n- scripts/compile-link-parity.ps1: help text names EF6..EF11 (comment only).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore(inspectcode): DotSettings for the Core.Tests.Unit-EF11 link wrapper (#820, #824)\n\nThe same per-project file #826 adds to Core.Tests.Unit and its EF7-EF10 wrappers:\nthe EF11 wrapper compiles the same test models, so it needs the same\nUnusedAutoPropertyAccessor exclusion.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(compile-link-parity): skip a wrapper folder that has no project yet (#820)\n\n#823 lands tests/...Core.Tests.Unit-EF11/*.csproj.DotSettings before #821\nadds the project, and the script threw 'No .csproj in ...' on that folder\n(Stage 2, run 45953762186). Skip a folder with no .csproj and no tracked .cs\nfiles, with a warning; a folder with .cs files and no .csproj still fails.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: move the Core.Tests.Unit-EF11 DotSettings out of the protected-config PR (#820)\n\nThe tests/...Tests.Unit-EF11 folder held only this file, so main's\ncompile-link-parity script (which CI runs) failed with \"No .csproj\" on\nStage 2 Windows. The file comes back in its own protected-only PR stacked\non #821, once the wrapper project exists.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T03:42:14Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/c2d93c3adb4d67d5cdabba1ea46109023a807e7a"
        },
        "date": 1795934697209,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.36,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9c9275cbf4fd11453fc29aee7bc9f83eb0452338",
          "message": "build(deps): bump the net8.0+ xunit.runner.visualstudio refs to 4.0.1 (#833)\n\n* build(deps): bump the net8.0+ xunit.runner.visualstudio refs to 4.0.1\n\nDependabot cannot offer this bump because it checks the runner version against every framework in the project, and the .NET Framework targets block 3.x/4.x.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build(deps): bump the remaining net8.0+ xunit.runner.visualstudio refs to 4.0.1\n\nThe detector missed the EF7, AutoFixture and Bogus test projects' modern-slot refs, so the PR left them on 3.0.1.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-trigger PR checks (pull_request event lost in the 2026-12-02 GitHub Actions outage)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-03T01:41:14Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/9c9275cbf4fd11453fc29aee7bc9f83eb0452338"
        },
        "date": 1796539874690,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 97.36,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a3c6a3a7487ffe2c41149e805ef958f0252b43a9",
          "message": "docs: say the .NET 11 SDK is a build requirement, not a consumer TFM limit (#840)\n\nSame rewording as ETL-SqlBulkCopy#745 (d6b4714).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-10T01:50:38Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/a3c6a3a7487ffe2c41149e805ef958f0252b43a9"
        },
        "date": 1797144780416,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "965dacbcfecc760f598fa628e6f9969379b3d7b6",
          "message": "build(deps): Bump the github-actions group with 4 updates (#844)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action) and [marocchino/sticky-pull-request-comment](https://github.com/marocchino/sticky-pull-request-comment).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/init` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/analyze` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `marocchino/sticky-pull-request-comment` from 3.0.5 to 4.0.0\n- [Release notes](https://github.com/marocchino/sticky-pull-request-comment/releases)\n- [Commits](https://github.com/marocchino/sticky-pull-request-comment/compare/5770ad5eb8f42dd2c4f34da00c94c5381e49af88...ce9fea08e4be7d9049893dc16adce10d344b6b2c)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: marocchino/sticky-pull-request-comment\n  dependency-version: 4.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T01:30:45Z",
          "url": "https://github.com/Chris-Wolfgang/DbContextBuilder/commit/965dacbcfecc760f598fa628e6f9969379b3d7b6"
        },
        "date": 1797749034857,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      }
    ]
  }
}