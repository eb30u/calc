# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

## Overview

This directory is the generated home of the Polycalc benchmark platform. Deterministic workloads (`workloads.v1`) are evaluated by the centralized engine (`benchmarks/runner/bench.py`) against the independent high-precision reference (`benchmarks/runner/reference.py`), with reporting in `benchmarks/runner/report.py`.

Every timing is an end-to-end subprocess measurement. Unavailable metrics are shown as `—` here and carry an explicit status and reason in the per-language reports; values are never fabricated. Only verified results (overall status `passed` and metric status `passed`) are ranked.

## Methodology

- [Benchmark methodology](../docs/BENCHMARK_METHODOLOGY.md)
- [Known limitations](../docs/LIMITATIONS.md)
- [Security model](../docs/SECURITY.md)
- [Workload manifest](workloads/v1/manifest.json) — version `workloads.v1`, deterministic seed and sizes
- [Benchmark engine source](runner/bench.py) · [workload generator](workloads/generate.py) · [report generator](runner/report.py)
- [Correctness test report](reports/tests.md) and [correctness.json](results/correctness.json)

### Metric definitions (short)

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e p50 (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`; the headline aggregate is the p50 of the warm samples. Full statistics (mean, median, min/max, stdev, variance, SEM, CI95, p25/p50/p75/p90/p95/p99, IQR, CV%) are stored in JSON and per-language reports. CI95 uses t(df=n-1) for small samples and 1.96 above n=31 (n=1 dispersion fields are null).
- **Single-expression workloads:** separate-process end-to-end latency for `simple`, `trig`, `nested` (core) plus `precision` and an `error` case when `--single-expressions all` (default in official mode). Error cases expect exit 1 and `Error: <kind>` on stderr.
- **Startup sequence (ms):** durations of the first up to 5 launches after build (including the cold launch) so warm-up is visible.
- **CPU time (ms):** psutil process-tree user+system CPU time sampled every ~5 ms (lower bound; final exit time between polls may be missed). Utilization may exceed 100% on multi-core runs.
- **Batch throughput (expr/s):** each workload is evaluated through the stdin protocol by sequential repeated processes (`--repeats`; default quick 1 / dev 2 / official 5); every repeat is verified. Includes process startup and I/O. The representative workload is `mixed_1000` when present, else `mixed_100`, else the largest verified workload; headline value is p50 across repeats.
- **Peak RAM (MB):** peak process-tree RSS sampled with `psutil` every ~5 ms during batch runs; a lower bound, not an exact peak. Workload values are the max across repeats (repeat-level stats stored); the representative value is the peak of the representative batch workload (`mixed_1000`, else `mixed_100`, else the largest workload).
- **Accuracy errors:** every verified workload records numeric/error case counts, max/mean absolute and relative error, and RMSE against the high-precision reference.
- **Source LOC:** non-empty, non-comment-ish lines of manifest source files (heuristic; per-file bytes/LOC/comments/blanks/total lines and SHA-256 are stored). **Coverage:** fraction of the 9 spec categories declared supported.
- **In-process computation / parsing / startup-only / IPC latency:** not separately measurable across the CLI process boundary; reported as `unavailable` with reasons in per-language reports.

## Hardware and environment

| Field | Value |
| --- | --- |
| Platform | Windows-11-10.0.26300-SP0 |
| OS version | 10.0.26300 |
| OS build | 10.0.26300 |
| Machine | AMD64 |
| Architecture | AMD64 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| Processor | Intel64 Family 6 Model 183 Stepping 1, GenuineIntel |
| CPU count (logical) | 24 |
| CPU count (physical) | 16 |
| CPU frequency current (MHz) | 1466.0 |
| CPU frequency min (MHz) | — |
| CPU frequency max (MHz) | 2200.0 |
| Total RAM (GB) | 15.8 |
| Available RAM (GB) | 4.8 |
| Swap total / used (GB) | 24.0 / 3.21 |
| Disk free / total (GB) | 5.73 / 400.28 (C:\) |
| Locale | Persian_Iran.1252 |
| Timezone | Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Python | 3.14.2 |
| Python implementation | CPython |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| psutil | 7.2.2 |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

### Run environment

| Field | Value |
| --- | --- |
| Timestamp (UTC) | 2026-12-29T15:00:36Z |
| Mode | dev |
| Engine version | 1.1.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Workload manifest version | workloads.v1 |
| Workload manifest SHA-256 | c212765f53ab04f5ff6f96468bba0fb3dc69deaec52ffbae6825cc90d0e416a5 |
| Workload checksums recorded | 7 file(s) |
| Git commit | ffc1c30c2b760a71a8fb95b3aa05615e8e364fa6 |
| Git branch | main |
| Quick mode | False |
| Warm samples requested (per expression) | 5 |
| Batch repeats requested | 2 |
| Single-expression set | core |
| Single expressions | simple, trig, nested |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Per-process timeout (s) | 20.0 |
| Build timeout (s) | 120.0 |
| Output cap (bytes) | 1048576 |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

### Environment policy

- Run commands: policy allowlist; denylist stripped.
- Build commands: policy allowlist + essential non-secret Windows toolchain variables; denylist stripped.
- Denied environment variables present and stripped: APIFY_TOKEN, GAPGPT_API_KEY, GIMI_API_KEY, GITHUB_PERSONAL_ACCESS_TOKEN, OPENAI_API_KEY, XINGCHI_API_KEY.
- Working directory: subprocesses run in each implementation directory with a sanitized environment; no temp copy and no OS-level filesystem/network sandbox.
- Network isolation: `False` (policy intent only; see docs/SECURITY.md).

## Summary

> **Indicative/development numbers.** This summary is from a dev-mode run; do not cite it as an official ranking. See the mode warning at the top.

| Language | Status | Cold startup (ms) | Warm e2e p50 (ms) | Warm 95% CI (ms) | CPU time (ms) | Batch throughput (expr/s) | Peak RAM (MB) | Source LOC | Tests pass rate | Coverage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](reports/languages/ada.md) | `passed` | 10.19 | 7.49 | 2.30 – 18.37 | 31.25 | 41,739.6 | 4.4 | 734 | 100.0% | 100.0% |
| [AutoHotkey](reports/languages/autohotkey.md) | `passed` | 39.74 | 32.89 | 31.31 – 34.98 | 15.62 | 11,073.5 | 14.2 | 719 | 100.0% | 100.0% |
| [AutoIt](reports/languages/autoit.md) | `passed` | 36.24 | 34.99 | 28.77 – 37.54 | 15.62 | 4,727.9 | 12.9 | 636 | 100.0% | 100.0% |
| [C](reports/languages/c.md) | `passed` | 57.77 | 7.10 | 0.253 – 21.54 | 15.62 | 59,856.8 | 3.8 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 57.38 | 60.36 | 54.97 – 62.75 | 15.62 | 17,482.3 | 19.2 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 67.04 | 20.58 | 16.89 – 23.75 | — | 21,619.4 | 4.7 | 543 | 100.0% | 100.0% |
| [Clojure](reports/languages/clojure.md) | `passed` | 34.81 | 23.19 | 20.64 – 28.96 | 0.000 | 21,819.9 | 32.8 | 367 | 100.0% | 100.0% |
| [COBOL](reports/languages/cobol.md) | `passed` | 68.12 | 14.47 | 14.16 – 15.05 | 0.000 | 5,859.7 | 8.6 | 1,221 | 100.0% | 100.0% |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 49.92 | 45.27 | 39.81 – 55.33 | 31.25 | 18,326.1 | 32.4 | 356 | 100.0% | 100.0% |
| [Crystal](reports/languages/crystal.md) | `passed` | 163.5 | 24.25 | 19.68 – 33.83 | 7.81 | 15,712.7 | 11.0 | 448 | 100.0% | 100.0% |
| [D](reports/languages/d.md) | `passed` | 1,412.2 | 29.06 | 24.97 – 40.51 | 15.62 | 14,940.6 | 8.5 | 609 | 100.0% | 100.0% |
| [Dart](reports/languages/dart.md) | `passed` | 921.4 | 27.94 | 21.01 – 33.03 | — | 18,868.5 | 15.8 | 559 | 100.0% | 100.0% |
| [Elixir](reports/languages/elixir.md) | `passed` | 624.1 | 602.6 | 541.4 – 734.2 | 3,250.0 | 1,274.5 | 107.2 | 554 | 100.0% | 100.0% |
| [Elm](reports/languages/elm.md) | `passed` | 54.87 | 59.97 | 49.47 – 64.20 | 15.62 | 8,193.8 | 40.8 | 802 | 100.0% | 100.0% |
| [Erlang](reports/languages/erlang.md) | `passed` | 508.6 | 348.8 | 332.5 – 391.8 | 1,234.4 | 2,113.1 | 76.7 | 561 | 100.0% | 100.0% |
| [F#](reports/languages/fsharp.md) | `passed` | 87.72 | 67.82 | 64.46 – 71.48 | 46.88 | 9,888.4 | 24.4 | 443 | 100.0% | 100.0% |
| [Fennel](reports/languages/fennel.md) | `passed` | 27.93 | 27.39 | 24.19 – 29.49 | — | 14,961.4 | 4.4 | 7,611 | 100.0% | 100.0% |
| [Fortran](reports/languages/fortran.md) | `passed` | 83.51 | 25.48 | 17.90 – 34.08 | 46.88 | 10,259.7 | 5.4 | 827 | 100.0% | 100.0% |
| [FreeBASIC](reports/languages/freebasic.md) | `passed` | 83.09 | 17.18 | 13.70 – 25.95 | — | 16,346.6 | 3.8 | 807 | 100.0% | 100.0% |
| [Gleam](reports/languages/gleam.md) | `passed` | 82.11 | 83.10 | 75.80 – 88.99 | 46.88 | 8,606.5 | 49.6 | 948 | 100.0% | 100.0% |
| [Go](reports/languages/go.md) | `passed` | 37.22 | 24.13 | 23.22 – 24.93 | — | 20,953.7 | 6.1 | 570 | 100.0% | 100.0% |
| [Groovy](reports/languages/groovy.md) | `passed` | 1,841.0 | 1,827.4 | 1,804.0 – 1,840.2 | 6,875.0 | 378.74 | 373.6 | 616 | 100.0% | 100.0% |
| [Haxe](reports/languages/haxe.md) | `passed` | 44.00 | 58.54 | 48.09 – 67.50 | 15.62 | 16,452.3 | 28.8 | 586 | 100.0% | 100.0% |
| [Hy](reports/languages/hy.md) | `passed` | 314.3 | 218.7 | 200.3 – 281.9 | 187.5 | 3,799.1 | 31.7 | 376 | 100.0% | 100.0% |
| [J](reports/languages/j.md) | `passed` | 59.81 | 58.70 | 56.59 – 63.28 | 15.62 | 9,481.6 | 65.6 | 657 | 100.0% | 100.0% |
| [Janet](reports/languages/janet.md) | `passed` | 35.02 | 30.04 | 23.53 – 34.37 | — | 17,139.2 | 9.3 | 411 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 75.99 | 85.57 | 72.38 – 105.9 | 31.25 | 7,565.7 | 43.1 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 48.64 | 40.79 | 35.45 – 58.65 | 15.62 | 13,155.9 | 31.3 | 442 | 100.0% | 100.0% |
| [JScript](reports/languages/jscript.md) | `passed` | 48.39 | 39.66 | 36.68 – 44.99 | 15.62 | 8,981.8 | 18.3 | 641 | 100.0% | 100.0% |
| [Julia](reports/languages/julia.md) | `passed` | 781.5 | 680.8 | 633.0 – 766.2 | 640.6 | 1,416.1 | 199.7 | 456 | 100.0% | 100.0% |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 92.42 | 103.1 | 91.76 – 121.8 | 109.4 | 7,090.8 | 57.9 | 393 | 100.0% | 100.0% |
| [LiveScript](reports/languages/livescript.md) | `passed` | 61.49 | 54.78 | 52.00 – 60.08 | 15.62 | 16,838.0 | 25.6 | 352 | 100.0% | 100.0% |
| [Lua](reports/languages/lua.md) | `passed` | 27.17 | 28.89 | 28.13 – 30.70 | — | 35,986.6 | — | 729 | 100.0% | 100.0% |
| [Neko](reports/languages/neko.md) | `passed` | 32.09 | 30.82 | 29.52 – 32.65 | — | 18,534.7 | 6.5 | 790 | 100.0% | 100.0% |
| [Nim](reports/languages/nim.md) | `passed` | 99.07 | 25.39 | 21.28 – 28.61 | — | 19,423.5 | 4.2 | 431 | 100.0% | 100.0% |
| [Odin](reports/languages/odin.md) | `passed` | 102.7 | 26.53 | 24.86 – 27.85 | — | 24,773.8 | 3.9 | 689 | 100.0% | 100.0% |
| [Pascal](reports/languages/pascal.md) | `passed` | 61.81 | 26.05 | 22.80 – 32.05 | — | 14,344.0 | 6.8 | 820 | 100.0% | 100.0% |
| [Perl](reports/languages/perl.md) | `passed` | 37.84 | 32.32 | 29.11 – 35.91 | 15.62 | 14,306.1 | 11.1 | 442 | 100.0% | 100.0% |
| [PHP](reports/languages/php.md) | `passed` | 64.45 | 50.66 | 44.70 – 55.50 | 15.62 | 11,518.9 | 16.2 | 560 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 297.8 | 270.4 | 258.2 – 275.2 | 328.1 | 787.49 | 186.6 | 549 | 100.0% | 100.0% |
| [Prolog](reports/languages/prolog.md) | `passed` | 68.87 | 70.72 | 60.87 – 81.04 | 31.25 | 8,974.8 | 15.8 | 478 | 100.0% | 100.0% |
| [PureScript](reports/languages/purescript.md) | `passed` | 83.48 | 72.18 | 67.53 – 80.49 | 46.88 | 9,166.0 | 41.3 | 1,374 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 67.52 | 61.86 | 48.43 – 70.77 | 31.25 | 12,173.1 | 21.6 | 386 | 100.0% | 100.0% |
| [R](reports/languages/r.md) | `passed` | 258.0 | 254.3 | 249.3 – 264.2 | 187.5 | 2,012.6 | 91.5 | 383 | 100.0% | 100.0% |
| [Racket](reports/languages/racket.md) | `passed` | 306.3 | 236.7 | 226.0 – 250.6 | 203.1 | 3,852.3 | 120.5 | 290 | 100.0% | 100.0% |
| [Raku](reports/languages/raku.md) | `passed` | 892.6 | 883.4 | 849.8 – 904.7 | 1,281.2 | 487.86 | 220.7 | 510 | 100.0% | 100.0% |
| [ReScript](reports/languages/rescript.md) | `passed` | 43.73 | 55.06 | 44.59 – 60.07 | 0.000 | 16,283.5 | 34.2 | 584 | 100.0% | 100.0% |
| [Ruby](reports/languages/ruby.md) | `passed` | 176.0 | 167.3 | 156.1 – 184.6 | 140.6 | 5,225.3 | 18.9 | 413 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 96.30 | 21.62 | 18.79 – 26.94 | — | 17,760.8 | 3.9 | 598 | 100.0% | 100.0% |
| [Scala](reports/languages/scala.md) | `passed` | 169.2 | 176.3 | 163.3 – 186.0 | 187.5 | 4,278.5 | 64.0 | 357 | 100.0% | 100.0% |
| [Tcl](reports/languages/tcl.md) | `passed` | 40.49 | 33.68 | 29.61 – 36.85 | 15.62 | 13,683.3 | 9.9 | 497 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 79.38 | 91.10 | 71.23 – 98.90 | 46.88 | 10,104.0 | 50.8 | 518 | 100.0% | 100.0% |
| [V](reports/languages/v.md) | `passed` | 188.3 | 24.20 | 20.91 – 29.76 | 15.62 | 20,668.4 | 6.1 | 565 | 100.0% | 100.0% |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 58.58 | 63.57 | 59.54 – 67.40 | 15.62 | 14,288.1 | 17.9 | 636 | 100.0% | 100.0% |
| [VBScript](reports/languages/vbscript.md) | `passed` | 67.29 | 36.45 | 33.84 – 40.24 | 15.62 | 9,670.4 | 13.8 | 969 | 100.0% | 100.0% |
| [Wren](reports/languages/wren.md) | `passed` | 324.1 | 298.5 | 287.3 – 309.6 | 312.5 | 3,206.8 | 89.7 | 686 | 100.0% | 100.0% |
| [Zig](reports/languages/zig.md) | `passed` | 109.3 | 18.82 | -1.18 – 57.09 | — | 28,114.5 | 3.6 | 515 | 100.0% | 100.0% |

`—` means unavailable or not passed; check the per-language report for the status and reason. Warm p50 is over `samples_requested` separate process launches; CPU time is the p50 of warm single-expression process-tree CPU samples (lower bound); batch throughput is the p50 across `repeats_requested` sequential verified repeats (see environment rows above). Tests pass rate prefers `benchmarks/results/correctness.json` and falls back to the benchmark run snapshot. Coverage comes from the manifest `supported` categories (or correctness data as fallback).

## Rankings and detailed reports

- [Latency ranking](reports/ranking_latency.md) — cold startup and warm single-expression end-to-end latency (p50/p95/p99).
- [Throughput ranking](reports/ranking_throughput.md) — batch throughput per representative workload and per workload id.
- [Memory report](reports/memory.md) — peak RSS (lower bound), source and artifact sizes.
- [Accuracy report](reports/accuracy.md) — benchmark output verification and shared-test pass rates.
- [Coverage report](reports/coverage.md) — feature/category coverage ranking and matrix.
- [Tests report](reports/tests.md) — shared correctness test results and category breakdown.

### Language reports

| Language | Status | Implementation version | Error |
| --- | --- | --- | --- |
| [Ada](reports/languages/ada.md) | `passed` | 1.0.0 |  |
| [AutoHotkey](reports/languages/autohotkey.md) | `passed` | 1.0.0 |  |
| [AutoIt](reports/languages/autoit.md) | `passed` | 1.0.0 |  |
| [C](reports/languages/c.md) | `passed` | 1.0.0 |  |
| [C#](reports/languages/csharp.md) | `passed` | 1.0.0 |  |
| [C++](reports/languages/cpp.md) | `passed` | 1.0.0 |  |
| [Clojure](reports/languages/clojure.md) | `passed` | 1.0.0 |  |
| [COBOL](reports/languages/cobol.md) | `passed` | 1.0.0 |  |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 1.0.0 |  |
| [Crystal](reports/languages/crystal.md) | `passed` | 1.0.0 |  |
| [D](reports/languages/d.md) | `passed` | 1.0.0 |  |
| [Dart](reports/languages/dart.md) | `passed` | 1.0.0 |  |
| [Elixir](reports/languages/elixir.md) | `passed` | 1.0.0 |  |
| [Elm](reports/languages/elm.md) | `passed` | 1.0.0 |  |
| [Erlang](reports/languages/erlang.md) | `passed` | 1.0.0 |  |
| [F#](reports/languages/fsharp.md) | `passed` | 1.0.0 |  |
| [Fennel](reports/languages/fennel.md) | `passed` | 1.0.0 |  |
| [Fortran](reports/languages/fortran.md) | `passed` | 1.0.0 |  |
| [FreeBASIC](reports/languages/freebasic.md) | `passed` | 1.0.0 |  |
| [Gleam](reports/languages/gleam.md) | `passed` | 1.0.0 |  |
| [Go](reports/languages/go.md) | `passed` | 1.0.0 |  |
| [Groovy](reports/languages/groovy.md) | `passed` | 1.0.0 |  |
| [Haxe](reports/languages/haxe.md) | `passed` | 1.0.0 |  |
| [Hy](reports/languages/hy.md) | `passed` | 1.0.0 |  |
| [J](reports/languages/j.md) | `passed` | 1.0.0 |  |
| [Janet](reports/languages/janet.md) | `passed` | 1.0.0 |  |
| [Java](reports/languages/java.md) | `passed` | 1.0.0 |  |
| [JavaScript](reports/languages/javascript.md) | `passed` | 1.0.0 |  |
| [JScript](reports/languages/jscript.md) | `passed` | 1.0.0 |  |
| [Julia](reports/languages/julia.md) | `passed` | 1.0.0 |  |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 1.0.0 |  |
| [LiveScript](reports/languages/livescript.md) | `passed` | 1.0.0 |  |
| [Lua](reports/languages/lua.md) | `passed` | 1.0.0 |  |
| [Neko](reports/languages/neko.md) | `passed` | 1.0.0 |  |
| [Nim](reports/languages/nim.md) | `passed` | 1.0.0 |  |
| [Odin](reports/languages/odin.md) | `passed` | 1.0.0 |  |
| [Pascal](reports/languages/pascal.md) | `passed` | 1.0.0 |  |
| [Perl](reports/languages/perl.md) | `passed` | 1.0.0 |  |
| [PHP](reports/languages/php.md) | `passed` | 1.0.0 |  |
| [PowerShell](reports/languages/powershell.md) | `passed` | 1.0.0 |  |
| [Prolog](reports/languages/prolog.md) | `passed` | 1.0.0 |  |
| [PureScript](reports/languages/purescript.md) | `passed` | 1.0.0 |  |
| [Python](reports/languages/python.md) | `passed` | 1.0.0 |  |
| [R](reports/languages/r.md) | `passed` | 1.0.0 |  |
| [Racket](reports/languages/racket.md) | `passed` | 1.0.0 |  |
| [Raku](reports/languages/raku.md) | `passed` | 1.0.0 |  |
| [ReScript](reports/languages/rescript.md) | `passed` | 1.0.0 |  |
| [Ruby](reports/languages/ruby.md) | `passed` | 1.0.0 |  |
| [Rust](reports/languages/rust.md) | `passed` | 1.0.0 |  |
| [Scala](reports/languages/scala.md) | `passed` | 1.0.0 |  |
| [Tcl](reports/languages/tcl.md) | `passed` | 1.0.0 |  |
| [TypeScript](reports/languages/typescript.md) | `passed` | 1.0.0 |  |
| [V](reports/languages/v.md) | `passed` | 1.0.0 |  |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 1.0.0 |  |
| [VBScript](reports/languages/vbscript.md) | `passed` | 1.0.0 |  |
| [Wren](reports/languages/wren.md) | `passed` | 1.0.0 |  |
| [Zig](reports/languages/zig.md) | `passed` | 1.0.0 |  |

## Project progress

Source: [../registry/progress.json](../registry/progress.json).

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T14:07:16Z · `git_commit`: 4d80db85a71ac2cfede7ce4966b8089da8a147f5 · tracked languages: 117

| Field | Value |
| --- | --- |
| discovered | 117 |
| implemented | 47 |
| executable | 47 |
| test_verified | 47 |
| benchmarked | 47 |
| failed | 0 |
| awaiting_runtime | 66 |
| not_implemented | 70 |
| planned | 4 |
| target_languages | 1500 |
| coverage_percent | 3.1333 |
| coverage_percent_of_discovered | 40.1709 |

## Results files

- [latest.json](results/latest.json) — latest raw result (full raw samples, aggregates, statuses, hardware/environment metadata)
- [latest.csv](results/latest.csv) — flat rows per language × metric/workload
- Raw result history: `results/raw/` (11 run file(s), timestamped filenames)
- [correctness.json](results/correctness.json) — shared correctness test results
- [registry/progress.json](../registry/progress.json) — project progress tracker output

## Limitations

- Single-expression numbers include process spawn/runtime startup and are dominated by interpreter startup for several languages; use batch throughput to compare amortized evaluation speed.
- Peak memory is a sampled lower bound; short-lived peaks may be missed. CPU time is likewise a lower bound sampled from the process tree (~5 ms polling).
- Confidence intervals and percentiles from small dev/quick sample counts are coarse and indicative only. CI95 uses the t distribution for 2<=n<=31 (1.96 above that); n=1 dispersion fields are null.
- Batch repeats are sequential (never concurrent); every repeat's outputs are verified against the reference.
- Dev-mode sample counts are small; dev results are indicative only and are never official records. CI runners are shared and noisy and never produce official records.
- Subprocesses run with a sanitized environment and timeouts/output caps, but no OS-level filesystem or network sandbox on Windows.
- Full list: [docs/LIMITATIONS.md](../docs/LIMITATIONS.md).

## Regenerating

```powershell
py benchmarks/workloads/generate.py --write-defaults
py tests/engine.py --all
py benchmarks/runner/bench.py --all --mode dev
py benchmarks/runner/report.py
```
