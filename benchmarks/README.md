# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| Available RAM (GB) | 3.84 |
| Swap total / used (GB) | 24.0 / 4.93 |
| Disk free / total (GB) | 7.47 / 400.28 (C:\) |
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
| Timestamp (UTC) | 2026-12-29T10:49:29Z |
| Mode | dev |
| Engine version | 1.1.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Workload manifest version | workloads.v1 |
| Workload manifest SHA-256 | c212765f53ab04f5ff6f96468bba0fb3dc69deaec52ffbae6825cc90d0e416a5 |
| Workload checksums recorded | 7 file(s) |
| Git commit | 4255de580729f45a56039e776315b20923d5250e |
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
| [C](reports/languages/c.md) | `passed` | 57.88 | 23.19 | 21.92 – 24.76 | — | 18,633.0 | 3.8 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 61.08 | 59.97 | 57.21 – 61.91 | 31.25 | 15,515.4 | 18.7 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 163.6 | 25.85 | 21.97 – 28.79 | — | 17,984.2 | 4.7 | 543 | 100.0% | 100.0% |
| [Clojure](reports/languages/clojure.md) | `passed` | 69.48 | 36.83 | 26.48 – 63.33 | 15.62 | 16,559.7 | 33.6 | 367 | 100.0% | 100.0% |
| [CoffeeScript](reports/languages/coffeescript.md) | `passed` | 71.36 | 66.14 | 57.41 – 71.56 | 31.25 | 12,448.9 | 46.7 | 356 | 100.0% | 100.0% |
| [D](reports/languages/d.md) | `passed` | 1,432.6 | 44.07 | 31.22 – 64.74 | 15.62 | 10,123.5 | 8.5 | 609 | 100.0% | 100.0% |
| [Dart](reports/languages/dart.md) | `passed` | 938.2 | 26.59 | 20.48 – 40.11 | 23.44 | 18,402.0 | 15.8 | 559 | 100.0% | 100.0% |
| [Elixir](reports/languages/elixir.md) | `passed` | 1,615.4 | 694.0 | 635.2 – 731.6 | 2,625.0 | 1,528.8 | 107.4 | 554 | 100.0% | 100.0% |
| [Erlang](reports/languages/erlang.md) | `passed` | 436.9 | 383.9 | 366.1 – 396.3 | 1,718.8 | 2,520.2 | 76.2 | 561 | 100.0% | 100.0% |
| [F#](reports/languages/fsharp.md) | `passed` | 79.68 | 72.26 | 69.87 – 77.35 | 46.88 | 14,120.9 | 20.1 | 443 | 100.0% | 100.0% |
| [Fortran](reports/languages/fortran.md) | `passed` | 333.2 | 26.91 | 20.91 – 34.40 | — | 8,492.3 | 5.4 | 827 | 100.0% | 100.0% |
| [Gleam](reports/languages/gleam.md) | `passed` | 106.7 | 78.23 | 73.41 – 90.50 | 62.50 | 7,593.7 | 60.8 | 948 | 100.0% | 100.0% |
| [Go](reports/languages/go.md) | `passed` | 163.0 | 24.96 | 23.90 – 26.23 | — | 17,702.2 | 6.3 | 570 | 100.0% | 100.0% |
| [Groovy](reports/languages/groovy.md) | `passed` | 2,048.7 | 1,933.2 | 1,861.5 – 1,966.4 | 7,234.4 | 355.69 | 399.5 | 616 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 55.13 | 76.78 | 69.81 – 83.91 | 31.25 | 8,461.8 | 45.7 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 48.96 | 48.52 | 33.49 – 64.07 | 15.62 | 16,336.3 | 46.9 | 442 | 100.0% | 100.0% |
| [Julia](reports/languages/julia.md) | `passed` | 863.8 | 669.0 | 660.7 – 677.5 | 625.0 | 1,383.1 | 200.6 | 456 | 100.0% | 100.0% |
| [Kotlin](reports/languages/kotlin.md) | `passed` | 105.8 | 91.34 | 75.08 – 114.5 | 93.75 | 6,057.7 | 56.6 | 393 | 100.0% | 100.0% |
| [Lua](reports/languages/lua.md) | `passed` | 32.39 | 32.76 | 30.73 – 37.13 | — | 22,195.9 | 4.4 | 729 | 100.0% | 100.0% |
| [Nim](reports/languages/nim.md) | `passed` | 103.3 | 28.34 | 24.87 – 31.10 | — | 19,494.6 | 4.2 | 431 | 100.0% | 100.0% |
| [Odin](reports/languages/odin.md) | `passed` | 107.8 | 21.58 | 18.44 – 25.84 | — | 16,427.8 | 3.9 | 689 | 100.0% | 100.0% |
| [Pascal](reports/languages/pascal.md) | `passed` | 111.2 | 25.47 | 18.12 – 36.04 | 0.000 | 18,100.3 | 6.8 | 820 | 100.0% | 100.0% |
| [Perl](reports/languages/perl.md) | `passed` | 66.67 | 36.03 | 34.52 – 39.26 | 15.62 | 12,554.0 | 11.1 | 442 | 100.0% | 100.0% |
| [PHP](reports/languages/php.md) | `passed` | 81.00 | 45.51 | 38.24 – 51.26 | 15.62 | 13,003.5 | 16.2 | 560 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 301.4 | 271.5 | 267.4 – 280.4 | 312.5 | 778.12 | 152.7 | 549 | 100.0% | 100.0% |
| [Prolog](reports/languages/prolog.md) | `passed` | 103.5 | 78.94 | 75.04 – 81.81 | 46.88 | 7,602.9 | 15.8 | 478 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 67.97 | 50.75 | 48.22 – 54.23 | 15.62 | 12,044.0 | 21.7 | 386 | 100.0% | 100.0% |
| [R](reports/languages/r.md) | `passed` | 274.2 | 255.7 | 245.1 – 271.8 | 156.2 | 1,999.4 | 94.3 | 383 | 100.0% | 100.0% |
| [Raku](reports/languages/raku.md) | `passed` | 887.0 | 865.5 | 855.0 – 882.3 | 1,250.0 | 391.21 | 217.3 | 510 | 100.0% | 100.0% |
| [Ruby](reports/languages/ruby.md) | `passed` | 172.6 | 162.9 | 157.1 – 175.7 | 140.6 | 5,131.3 | 18.8 | 413 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 102.5 | 24.05 | 10.63 – 37.05 | 0.000 | 17,288.3 | 3.9 | 598 | 100.0% | 100.0% |
| [Scala](reports/languages/scala.md) | `passed` | 172.0 | 172.9 | 154.8 – 179.3 | 187.5 | 4,163.6 | 62.8 | 357 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 99.15 | 71.40 | 61.94 – 102.4 | 46.88 | 8,908.7 | 64.3 | 518 | 100.0% | 100.0% |
| [V](reports/languages/v.md) | `passed` | 183.1 | 29.66 | 26.46 – 30.64 | — | 11,776.9 | 6.1 | 565 | 100.0% | 100.0% |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 50.51 | 57.71 | 54.93 – 64.65 | 15.62 | 11,979.3 | 21.1 | 636 | 100.0% | 100.0% |
| [VBScript](reports/languages/vbscript.md) | `passed` | 44.06 | 44.35 | 37.69 – 50.31 | 15.62 | 10,830.5 | 13.8 | 969 | 100.0% | 100.0% |
| [Zig](reports/languages/zig.md) | `passed` | 94.51 | 26.53 | 13.42 – 31.30 | — | 17,315.8 | 3.5 | 515 | 100.0% | 100.0% |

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
| [Fortran](reports/languages/fortran.md) | `passed` | 1.0.0 |  |
| [Gleam](reports/languages/gleam.md) | `passed` | 1.0.0 |  |
| [Go](reports/languages/go.md) | `passed` | 1.0.0 |  |
| [Groovy](reports/languages/groovy.md) | `passed` | 1.0.0 |  |
| [Java](reports/languages/java.md) | `passed` | 1.0.0 |  |
| [JavaScript](reports/languages/javascript.md) | `passed` | 1.0.0 |  |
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
| [TypeScript](reports/languages/typescript.md) | `passed` | 1.0.0 |  |
| [V](reports/languages/v.md) | `passed` | 1.0.0 |  |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 1.0.0 |  |
| [VBScript](reports/languages/vbscript.md) | `passed` | 1.0.0 |  |
| [Zig](reports/languages/zig.md) | `passed` | 1.0.0 |  |

## Project progress

Source: [../registry/progress.json](../registry/progress.json).

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T10:05:23Z · `git_commit`: 5dad39ed01b44c003c46573b69f1dc890304125e · tracked languages: 110

| Field | Value |
| --- | --- |
| discovered | 110 |
| implemented | 27 |
| executable | 27 |
| test_verified | 27 |
| benchmarked | 17 |
| failed | 0 |
| awaiting_runtime | 77 |
| not_implemented | 83 |
| planned | 6 |
| target_languages | 1500 |
| coverage_percent | 1.8 |
| coverage_percent_of_discovered | 24.5455 |

## Results files

- [latest.json](results/latest.json) — latest raw result (full raw samples, aggregates, statuses, hardware/environment metadata)
- [latest.csv](results/latest.csv) — flat rows per language × metric/workload
- Raw result history: `results/raw/` (8 run file(s), timestamped filenames)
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
