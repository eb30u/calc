# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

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
| Available RAM (GB) | 6.43 |
| Swap total / used (GB) | 24.0 / 6.32 |
| Disk free / total (GB) | 6.96 / 400.28 (C:\) |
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
| Timestamp (UTC) | 2026-12-29T14:06:20Z |
| Mode | dev |
| Engine version | 1.1.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Workload manifest version | workloads.v1 |
| Workload manifest SHA-256 | c212765f53ab04f5ff6f96468bba0fb3dc69deaec52ffbae6825cc90d0e416a5 |
| Workload checksums recorded | 7 file(s) |
| Git commit | 4d80db85a71ac2cfede7ce4966b8089da8a147f5 |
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
| [AutoHotkey](reports/languages/autohotkey.md) | `passed` | 137.8 | 117.0 | 103.2 – 122.6 | 62.50 | 3,312.9 | 14.4 | 719 | 100.0% | 100.0% |
| [AutoIt](reports/languages/autoit.md) | `passed` | 45.24 | 45.28 | 35.19 – 64.20 | 15.62 | 4,528.7 | 12.9 | 636 | 100.0% | 100.0% |
| [C](reports/languages/c.md) | `passed` | 79.72 | 24.81 | 23.61 – 25.86 | — | 16,180.6 | 3.8 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 63.14 | 57.92 | 56.61 – 61.38 | 15.62 | 13,577.1 | 19.4 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 57.17 | 25.08 | 21.23 – 30.34 | 0.000 | 19,966.4 | 4.7 | 543 | 100.0% | 100.0% |
| [Clojure](reports/languages/clojure.md) | `passed` | 50.16 | 35.47 | 34.87 – 36.01 | — | 13,373.7 | 29.2 | 367 | 100.0% | 100.0% |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 39.24 | 50.39 | 38.28 – 65.33 | 15.62 | 13,690.1 | 44.8 | 356 | 100.0% | 100.0% |
| [D](reports/languages/d.md) | `passed` | 1,322.9 | 24.89 | 20.61 – 29.86 | — | 16,858.6 | 8.5 | 609 | 100.0% | 100.0% |
| [Dart](reports/languages/dart.md) | `passed` | 878.7 | 24.30 | 20.02 – 32.10 | 15.62 | 13,898.1 | 14.9 | 559 | 100.0% | 100.0% |
| [Elixir](reports/languages/elixir.md) | `passed` | 599.3 | 591.1 | 564.6 – 612.2 | 3,468.8 | 1,564.7 | 107.5 | 554 | 100.0% | 100.0% |
| [Erlang](reports/languages/erlang.md) | `passed` | 389.3 | 359.7 | 349.8 – 374.9 | 1,562.5 | 2,527.8 | 76.2 | 561 | 100.0% | 100.0% |
| [F#](reports/languages/fsharp.md) | `passed` | 121.4 | 67.17 | 60.60 – 70.85 | 46.88 | 16,373.1 | 18.8 | 443 | 100.0% | 100.0% |
| [Fennel](reports/languages/fennel.md) | `passed` | 24.94 | 30.98 | 28.38 – 33.12 | — | 15,341.8 | 4.3 | 7,611 | 100.0% | 100.0% |
| [Fortran](reports/languages/fortran.md) | `passed` | 79.54 | 24.01 | 22.18 – 26.03 | — | 10,126.5 | 5.9 | 827 | 100.0% | 100.0% |
| [FreeBASIC](reports/languages/freebasic.md) | `passed` | 76.38 | 24.83 | 21.21 – 29.31 | — | 18,720.6 | 3.8 | 807 | 100.0% | 100.0% |
| [Gleam](reports/languages/gleam.md) | `passed` | 87.30 | 78.25 | 74.86 – 82.47 | 62.50 | 8,026.3 | 60.5 | 948 | 100.0% | 100.0% |
| [Go](reports/languages/go.md) | `passed` | 32.10 | 23.74 | 20.64 – 24.90 | — | 19,190.7 | 6.3 | 570 | 100.0% | 100.0% |
| [Groovy](reports/languages/groovy.md) | `passed` | 1,915.6 | 1,863.6 | 1,844.5 – 1,898.0 | 6,843.8 | 352.92 | 458.0 | 616 | 100.0% | 100.0% |
| [Haxe](reports/languages/haxe.md) | `passed` | 56.71 | 55.29 | 45.25 – 62.45 | 0.000 | 12,976.4 | 45.0 | 586 | 100.0% | 100.0% |
| [J](reports/languages/j.md) | `passed` | 52.39 | 64.51 | 56.08 – 71.72 | 15.62 | 9,733.3 | 76.4 | 657 | 100.0% | 100.0% |
| [Janet](reports/languages/janet.md) | `passed` | 33.40 | 24.26 | 19.05 – 34.31 | — | 16,132.4 | 9.4 | 411 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 70.76 | 80.18 | 71.44 – 83.94 | 31.25 | 8,198.5 | 42.1 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 40.28 | 41.51 | 35.56 – 56.40 | 15.62 | 14,087.6 | 44.7 | 442 | 100.0% | 100.0% |
| [JScript](reports/languages/jscript.md) | `passed` | 49.33 | 38.19 | 30.66 – 51.74 | 15.62 | 11,617.8 | 17.0 | 641 | 100.0% | 100.0% |
| [Julia](reports/languages/julia.md) | `passed` | 662.8 | 658.9 | 652.0 – 671.3 | 609.4 | 1,437.0 | 201.1 | 456 | 100.0% | 100.0% |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 117.6 | 101.7 | 87.57 – 113.5 | 109.4 | 6,691.9 | 57.7 | 393 | 100.0% | 100.0% |
| [Lua](reports/languages/lua.md) | `passed` | 27.22 | 29.85 | 28.78 – 31.54 | — | 17,708.5 | 4.3 | 729 | 100.0% | 100.0% |
| [Nim](reports/languages/nim.md) | `passed` | 95.41 | 24.63 | 21.19 – 31.52 | 0.000 | 19,619.7 | 4.2 | 431 | 100.0% | 100.0% |
| [Odin](reports/languages/odin.md) | `passed` | 78.11 | 24.15 | 22.04 – 27.83 | — | 17,547.8 | 3.9 | 689 | 100.0% | 100.0% |
| [Pascal](reports/languages/pascal.md) | `passed` | 99.83 | 23.23 | 22.35 – 24.28 | — | 20,176.4 | 6.8 | 820 | 100.0% | 100.0% |
| [Perl](reports/languages/perl.md) | `passed` | 39.94 | 35.01 | 31.56 – 41.57 | 15.62 | 11,976.4 | 11.0 | 442 | 100.0% | 100.0% |
| [PHP](reports/languages/php.md) | `passed` | 58.75 | 38.17 | 32.37 – 50.53 | 15.62 | 12,817.1 | 16.2 | 560 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 271.2 | 256.1 | 250.8 – 264.8 | 296.9 | 790.57 | 174.3 | 549 | 100.0% | 100.0% |
| [Prolog](reports/languages/prolog.md) | `passed` | 74.62 | 69.63 | 61.50 – 86.76 | 46.88 | 7,946.9 | 16.9 | 478 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 49.75 | 46.46 | 44.53 – 50.90 | 31.25 | 13,446.7 | 21.7 | 386 | 100.0% | 100.0% |
| [R](reports/languages/r.md) | `passed` | 270.0 | 253.3 | 249.8 – 255.4 | 203.1 | 2,039.5 | 93.4 | 383 | 100.0% | 100.0% |
| [Raku](reports/languages/raku.md) | `passed` | 848.7 | 842.4 | 828.8 – 860.2 | 1,203.1 | 485.41 | 217.1 | 510 | 100.0% | 100.0% |
| [Ruby](reports/languages/ruby.md) | `passed` | 188.9 | 169.9 | 156.9 – 177.6 | 140.6 | 5,216.0 | 18.7 | 413 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 100.6 | 23.91 | 22.83 – 24.51 | — | 19,629.0 | 4.0 | 598 | 100.0% | 100.0% |
| [Scala](reports/languages/scala.md) | `passed` | 183.5 | 171.5 | 166.6 – 173.5 | 203.1 | 4,506.0 | 57.5 | 357 | 100.0% | 100.0% |
| [Tcl](reports/languages/tcl.md) | `passed` | 33.08 | 31.61 | 27.99 – 38.05 | 15.62 | 15,402.1 | 10.0 | 497 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 69.96 | 75.33 | 65.04 – 87.64 | 46.88 | 9,497.0 | 62.2 | 518 | 100.0% | 100.0% |
| [V](reports/languages/v.md) | `passed` | 116.8 | 19.81 | 18.76 – 21.98 | — | 19,728.1 | 6.1 | 565 | 100.0% | 100.0% |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 55.67 | 52.86 | 49.11 – 58.38 | 15.62 | 12,316.9 | 22.3 | 636 | 100.0% | 100.0% |
| [VBScript](reports/languages/vbscript.md) | `passed` | 36.12 | 42.45 | 35.41 – 54.60 | 15.62 | 11,124.0 | 13.8 | 969 | 100.0% | 100.0% |
| [Wren](reports/languages/wren.md) | `passed` | 807.4 | 769.2 | 762.3 – 774.8 | 953.1 | 1,156.0 | 98.4 | 686 | 100.0% | 100.0% |
| [Zig](reports/languages/zig.md) | `passed` | 74.98 | 25.08 | 6.63 – 63.76 | — | 19,386.2 | 3.5 | 515 | 100.0% | 100.0% |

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
| [AutoHotkey](reports/languages/autohotkey.md) | `passed` | 1.0.0 |  |
| [AutoIt](reports/languages/autoit.md) | `passed` | 1.0.0 |  |
| [C](reports/languages/c.md) | `passed` | 1.0.0 |  |
| [C#](reports/languages/csharp.md) | `passed` | 1.0.0 |  |
| [C++](reports/languages/cpp.md) | `passed` | 1.0.0 |  |
| [Clojure](reports/languages/clojure.md) | `passed` | 1.0.0 |  |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 1.0.0 |  |
| [D](reports/languages/d.md) | `passed` | 1.0.0 |  |
| [Dart](reports/languages/dart.md) | `passed` | 1.0.0 |  |
| [Elixir](reports/languages/elixir.md) | `passed` | 1.0.0 |  |
| [Erlang](reports/languages/erlang.md) | `passed` | 1.0.0 |  |
| [F#](reports/languages/fsharp.md) | `passed` | 1.0.0 |  |
| [Fennel](reports/languages/fennel.md) | `passed` | 1.0.0 |  |
| [Fortran](reports/languages/fortran.md) | `passed` | 1.0.0 |  |
| [FreeBASIC](reports/languages/freebasic.md) | `passed` | 1.0.0 |  |
| [Gleam](reports/languages/gleam.md) | `passed` | 1.0.0 |  |
| [Go](reports/languages/go.md) | `passed` | 1.0.0 |  |
| [Groovy](reports/languages/groovy.md) | `passed` | 1.0.0 |  |
| [Haxe](reports/languages/haxe.md) | `passed` | 1.0.0 |  |
| [J](reports/languages/j.md) | `passed` | 1.0.0 |  |
| [Janet](reports/languages/janet.md) | `passed` | 1.0.0 |  |
| [Java](reports/languages/java.md) | `passed` | 1.0.0 |  |
| [JavaScript](reports/languages/javascript.md) | `passed` | 1.0.0 |  |
| [JScript](reports/languages/jscript.md) | `passed` | 1.0.0 |  |
| [Julia](reports/languages/julia.md) | `passed` | 1.0.0 |  |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 1.0.0 |  |
| [Lua](reports/languages/lua.md) | `passed` | 1.0.0 |  |
| [Nim](reports/languages/nim.md) | `passed` | 1.0.0 |  |
| [Odin](reports/languages/odin.md) | `passed` | 1.0.0 |  |
| [Pascal](reports/languages/pascal.md) | `passed` | 1.0.0 |  |
| [Perl](reports/languages/perl.md) | `passed` | 1.0.0 |  |
| [PHP](reports/languages/php.md) | `passed` | 1.0.0 |  |
| [PowerShell](reports/languages/powershell.md) | `passed` | 1.0.0 |  |
| [Prolog](reports/languages/prolog.md) | `passed` | 1.0.0 |  |
| [Python](reports/languages/python.md) | `passed` | 1.0.0 |  |
| [R](reports/languages/r.md) | `passed` | 1.0.0 |  |
| [Raku](reports/languages/raku.md) | `passed` | 1.0.0 |  |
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

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T11:26:40Z · `git_commit`: be71b8905a7b33f534e4caa7b72292bcf252bf49 · tracked languages: 117

| Field | Value |
| --- | --- |
| discovered | 117 |
| implemented | 47 |
| executable | 47 |
| test_verified | 47 |
| benchmarked | 37 |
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
- Raw result history: `results/raw/` (9 run file(s), timestamped filenames)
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
