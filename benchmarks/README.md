# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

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
| CPU frequency current (MHz) | 2200.0 |
| CPU frequency min (MHz) | — |
| CPU frequency max (MHz) | 2200.0 |
| Total RAM (GB) | 15.8 |
| Available RAM (GB) | 4.93 |
| Swap total / used (GB) | 24.0 / 3.97 |
| Disk free / total (GB) | 5.43 / 551.37 (D:\) |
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
| Timestamp (UTC) | 2026-12-29T18:31:30Z |
| Mode | dev |
| Engine version | 1.1.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Workload manifest version | workloads.v1 |
| Workload manifest SHA-256 | c212765f53ab04f5ff6f96468bba0fb3dc69deaec52ffbae6825cc90d0e416a5 |
| Workload checksums recorded | 7 file(s) |
| Git commit | c297b116d1a32a77845fb084d46b0e8765ad87ab |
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
| [Ada](reports/languages/ada.md) | `passed` | 8.97 | 6.55 | 6.35 – 6.66 | — | 39,798.6 | 4.3 | 734 | 100.0% | 100.0% |
| [AutoHotkey](reports/languages/autohotkey.md) | `passed` | 33.20 | 33.65 | 29.61 – 39.34 | 15.62 | 10,571.3 | 15.7 | 719 | 100.0% | 100.0% |
| [AutoIt](reports/languages/autoit.md) | `passed` | 34.24 | 30.23 | 27.60 – 35.51 | 15.62 | 4,641.2 | 12.9 | 636 | 100.0% | 100.0% |
| [AWK](reports/languages/awk.md) | `passed` | 20.62 | 19.78 | 13.60 – 27.53 | 15.62 | 18,777.9 | 9.9 | 449 | 100.0% | 100.0% |
| [C](reports/languages/c.md) | `passed` | 73.60 | 6.55 | 6.39 – 6.70 | — | 53,526.9 | 4.3 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 44.79 | 43.98 | 37.33 – 53.39 | 31.25 | 18,247.6 | 21.7 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 84.59 | 6.88 | 6.29 – 8.19 | 0.000 | 48,343.9 | 4.9 | 543 | 100.0% | 100.0% |
| [Civet](reports/languages/civet.md) | `passed` | 42.06 | 35.13 | 34.29 – 36.16 | 31.25 | 23,909.3 | 30.5 | 485 | 100.0% | 100.0% |
| [Clojure](reports/languages/clojure.md) | `passed` | 23.13 | 21.01 | 17.70 – 26.38 | 0.000 | 21,520.1 | 30.6 | 367 | 100.0% | 100.0% |
| [COBOL](reports/languages/cobol.md) | `passed` | 72.62 | 14.97 | 11.47 – 22.45 | 0.000 | 6,204.7 | 8.4 | 1,221 | 100.0% | 100.0% |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 37.18 | 39.84 | 33.71 – 48.92 | 31.25 | 23,386.2 | 32.4 | 356 | 100.0% | 100.0% |
| [Crystal](reports/languages/crystal.md) | `passed` | 145.9 | 11.11 | 5.12 – 24.26 | 0.000 | 36,082.8 | 11.9 | 448 | 100.0% | 100.0% |
| [D](reports/languages/d.md) | `passed` | 1,420.7 | 11.82 | 9.90 – 15.84 | 0.000 | 48,497.1 | 8.3 | 609 | 100.0% | 100.0% |
| [Dart](reports/languages/dart.md) | `passed` | 907.2 | 13.94 | 13.63 – 14.66 | 0.000 | 40,662.2 | 14.8 | 559 | 100.0% | 100.0% |
| [Elixir](reports/languages/elixir.md) | `passed` | 599.2 | 596.1 | 583.5 – 603.8 | 1,843.8 | 1,618.0 | 106.9 | 554 | 100.0% | 100.0% |
| [Elm](reports/languages/elm.md) | `passed` | 42.85 | 39.83 | 38.12 – 43.30 | 15.62 | 9,073.5 | 44.0 | 802 | 100.0% | 100.0% |
| [Erlang](reports/languages/erlang.md) | `passed` | 370.5 | 353.9 | 347.3 – 369.8 | 1,375.0 | 2,688.8 | 75.5 | 561 | 100.0% | 100.0% |
| [F#](reports/languages/fsharp.md) | `passed` | 79.07 | 58.43 | 52.14 – 69.71 | 46.88 | 16,167.0 | 24.0 | 443 | 100.0% | 100.0% |
| [Fennel](reports/languages/fennel.md) | `passed` | 23.01 | 7.11 | 5.12 – 10.87 | — | 44,520.7 | 4.4 | 7,611 | 100.0% | 100.0% |
| [Fortran](reports/languages/fortran.md) | `passed` | 90.41 | 9.91 | 7.85 – 15.99 | 0.000 | 12,598.6 | 6.1 | 827 | 100.0% | 100.0% |
| [FreeBASIC](reports/languages/freebasic.md) | `passed` | 49.91 | 6.88 | 6.42 – 7.05 | — | 54,137.8 | 3.8 | 807 | 100.0% | 100.0% |
| [Gleam](reports/languages/gleam.md) | `passed` | 61.51 | 60.21 | 56.51 – 66.30 | 46.88 | 9,944.4 | 47.5 | 948 | 100.0% | 100.0% |
| [Go](reports/languages/go.md) | `passed` | 14.22 | 6.56 | 6.31 – 7.13 | — | 59,965.4 | 6.1 | 570 | 100.0% | 100.0% |
| [Groovy](reports/languages/groovy.md) | `passed` | 1,844.1 | 1,854.7 | 1,786.7 – 1,923.4 | 7,156.2 | 360.65 | 366.6 | 616 | 100.0% | 100.0% |
| [Haskell](reports/languages/haskell.md) | `passed` | 14.50 | 10.49 | 8.81 – 14.43 | 0.000 | 25,670.3 | 14.4 | 298 | 100.0% | 100.0% |
| [Haxe](reports/languages/haxe.md) | `passed` | 40.21 | 36.11 | 34.66 – 38.07 | 15.62 | 20,465.7 | 37.3 | 586 | 100.0% | 100.0% |
| [Hy](reports/languages/hy.md) | `passed` | 311.2 | 220.5 | 202.1 – 240.0 | 140.6 | 4,796.5 | 36.3 | 376 | 100.0% | 100.0% |
| [J](reports/languages/j.md) | `passed` | 48.43 | 47.07 | 43.94 – 52.53 | 46.88 | 11,098.4 | 59.3 | 657 | 100.0% | 100.0% |
| [Janet](reports/languages/janet.md) | `passed` | 17.00 | 10.91 | 10.19 – 11.91 | 0.000 | 37,021.2 | 8.7 | 411 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 54.09 | 49.84 | 48.10 – 52.64 | 46.88 | 10,943.1 | 47.3 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 36.37 | 38.37 | 29.85 – 50.53 | 31.25 | 20,654.9 | 32.5 | 442 | 100.0% | 100.0% |
| [JScript](reports/languages/jscript.md) | `passed` | 51.79 | 34.15 | 31.68 – 38.71 | 31.25 | 14,484.7 | 17.6 | 641 | 100.0% | 100.0% |
| [Julia](reports/languages/julia.md) | `passed` | 662.2 | 652.7 | 641.2 – 670.0 | 625.0 | 1,445.5 | 200.1 | 456 | 100.0% | 100.0% |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 108.4 | 81.62 | 76.38 – 88.90 | 93.75 | 7,586.7 | 54.6 | 393 | 100.0% | 100.0% |
| [LiveScript](reports/languages/livescript.md) | `passed` | 37.76 | 39.82 | 34.50 – 41.82 | 15.62 | 19,694.9 | 32.4 | 352 | 100.0% | 100.0% |
| [Lua](reports/languages/lua.md) | `passed` | 7.21 | 6.89 | 3.12 – 17.73 | 0.000 | 56,268.6 | 4.3 | 729 | 100.0% | 100.0% |
| [Neko](reports/languages/neko.md) | `passed` | 11.76 | 13.77 | 7.94 – 21.64 | 15.62 | 45,584.7 | 6.4 | 790 | 100.0% | 100.0% |
| [Nim](reports/languages/nim.md) | `passed` | 106.9 | 6.65 | 6.33 – 7.10 | — | 46,706.0 | 5.2 | 431 | 100.0% | 100.0% |
| [Odin](reports/languages/odin.md) | `passed` | 84.70 | 8.11 | 1.80 – 21.66 | 0.000 | 53,174.4 | 3.8 | 689 | 100.0% | 100.0% |
| [Pascal](reports/languages/pascal.md) | `passed` | 78.53 | 9.45 | 7.06 – 14.55 | 0.000 | 42,083.0 | 6.9 | 820 | 100.0% | 100.0% |
| [Perl](reports/languages/perl.md) | `passed` | 27.30 | 28.22 | 25.28 – 30.37 | 15.62 | 18,895.7 | 11.1 | 442 | 100.0% | 100.0% |
| [PHP](reports/languages/php.md) | `passed` | 32.19 | 25.88 | 20.05 – 41.66 | 15.62 | 23,091.7 | 16.2 | 560 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 266.1 | 242.6 | 240.1 – 244.3 | 296.9 | 751.23 | 176.8 | 549 | 100.0% | 100.0% |
| [Prolog](reports/languages/prolog.md) | `passed` | 73.34 | 71.65 | 65.95 – 83.65 | 62.50 | 10,203.0 | 16.9 | 478 | 100.0% | 100.0% |
| [PureScript](reports/languages/purescript.md) | `passed` | 65.55 | 60.39 | 54.41 – 68.42 | 46.88 | 9,832.1 | 46.1 | 1,374 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 52.68 | 45.82 | 39.18 – 59.90 | 31.25 | 15,723.4 | 21.8 | 386 | 100.0% | 100.0% |
| [R](reports/languages/r.md) | `passed` | 237.9 | 244.9 | 235.2 – 253.9 | 203.1 | 2,047.2 | 93.1 | 383 | 100.0% | 100.0% |
| [Racket](reports/languages/racket.md) | `passed` | 224.2 | 231.7 | 226.5 – 234.3 | 203.1 | 3,908.4 | 120.4 | 290 | 100.0% | 100.0% |
| [Raku](reports/languages/raku.md) | `passed` | 868.6 | 888.6 | 877.9 – 894.1 | 1,234.4 | 675.24 | 217.4 | 510 | 100.0% | 100.0% |
| [ReScript](reports/languages/rescript.md) | `passed` | 44.38 | 38.25 | 32.72 – 46.81 | 31.25 | 18,146.9 | 34.2 | 584 | 100.0% | 100.0% |
| [Ruby](reports/languages/ruby.md) | `passed` | 175.2 | 163.1 | 156.6 – 173.5 | 140.6 | 5,641.5 | 18.8 | 413 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 82.18 | 6.96 | 6.33 – 8.26 | — | 65,616.3 | 3.9 | 598 | 100.0% | 100.0% |
| [Scala](reports/languages/scala.md) | `passed` | 154.1 | 153.2 | 148.4 – 166.8 | 171.9 | 4,592.5 | 64.9 | 357 | 100.0% | 100.0% |
| [Tcl](reports/languages/tcl.md) | `passed` | 17.57 | 16.72 | 10.44 – 29.23 | 15.62 | 20,558.9 | 10.3 | 497 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 80.56 | 69.06 | 64.22 – 75.03 | 62.50 | 11,685.3 | 50.9 | 518 | 100.0% | 100.0% |
| [V](reports/languages/v.md) | `passed` | 158.6 | 8.04 | 2.07 – 20.92 | 15.62 | 38,182.6 | 6.1 | 565 | 100.0% | 100.0% |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 54.14 | 50.45 | 49.46 – 51.46 | 31.25 | 18,115.1 | 21.0 | 636 | 100.0% | 100.0% |
| [VBScript](reports/languages/vbscript.md) | `passed` | 39.61 | 30.03 | 29.94 – 30.30 | 31.25 | 12,767.8 | 13.8 | 969 | 100.0% | 100.0% |
| [Wren](reports/languages/wren.md) | `passed` | 259.6 | 255.8 | 249.7 – 261.6 | 328.1 | 3,617.8 | 96.3 | 686 | 100.0% | 100.0% |
| [Zig](reports/languages/zig.md) | `passed` | 49.25 | 6.87 | -9.38 – 50.32 | 0.000 | 49,957.9 | 3.6 | 515 | 100.0% | 100.0% |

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
| [AWK](reports/languages/awk.md) | `passed` | 1.0.0 |  |
| [C](reports/languages/c.md) | `passed` | 1.0.0 |  |
| [C#](reports/languages/csharp.md) | `passed` | 1.0.0 |  |
| [C++](reports/languages/cpp.md) | `passed` | 1.0.0 |  |
| [Civet](reports/languages/civet.md) | `passed` | 1.0.0 |  |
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
| [Haskell](reports/languages/haskell.md) | `passed` | 1.0.0 |  |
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

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T17:50:58Z · `git_commit`: b03bc639d5b2a77e44ec04aad86866a338ad3de9 · tracked languages: 121

| Field | Value |
| --- | --- |
| discovered | 121 |
| implemented | 57 |
| executable | 57 |
| test_verified | 57 |
| benchmarked | 57 |
| failed | 0 |
| awaiting_runtime | 60 |
| not_implemented | 64 |
| planned | 4 |
| target_languages | 1500 |
| coverage_percent | 3.8 |
| coverage_percent_of_discovered | 47.1074 |

## Results files

- [latest.json](results/latest.json) — latest raw result (full raw samples, aggregates, statuses, hardware/environment metadata)
- [latest.csv](results/latest.csv) — flat rows per language × metric/workload
- Raw result history: `results/raw/` (12 run file(s), timestamped filenames)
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
