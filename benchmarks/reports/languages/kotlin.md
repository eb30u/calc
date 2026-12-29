# Kotlin (`kotlin`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `java -jar calc.jar`
- **Run flags:** ["-jar", "calc.jar"]
- **Build command:** `cmd /c kotlinc Calc.kt -include-runtime -d calc.jar`
- **Build flags:** ["/c", "kotlinc", "Calc.kt", "-include-runtime", "-d", "calc.jar"]
- **Toolchain:** kotlinc, java
- **Compiler/runtime metadata:** kotlinc (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | D:\Polycalc\.tools\portable\jdk17\bin\java.EXE -version |  |
| kotlinc | info: kotlinc-jvm 2.5.0 (JRE 17.0.20.1+1) | passed | D:\Polycalc\.tools\kotlin\kotlinc\bin\kotlinc.BAT -version |  |

## Measurement context

| Field | Value |
| --- | --- |
| Mode | dev |
| Quick mode | False |
| Samples requested (per expression) | 5 |
| Single-expression mode | core |
| Single expressions | simple, trig, nested |
| Batch repeats requested | 2 |
| Per-process timeout (s) | 20.0 |
| Build timeout (s) | 120.0 |
| Output cap (bytes) | 1048576 |
| Verification tolerance | 1e-09 |
| Env policy | run commands: policy allowlist + denylist stripped; build commands: allowlist + essential non-secret toolchain variables; denylist stripped |
| Working directory | implementations/kotlin |
| Concurrency | sequential (single benchmark process at a time) |
| Clock | time.perf_counter (monotonic high-resolution) |
| Memory sampling | psutil process-tree RSS every ~5 ms during batch repeats |
| CPU sampling | psutil process-tree cpu_times (user+system) every ~5 ms during all runs; lower bound |
| Statistics | {"ci95_method": "t-distribution df=n-1 (two-sided 95%) for 2<=n<=31; 1.96 normal approximation for n>31; null for n=1", "percentile_method": "linear interpolation between closest ranks"} |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

## Environment

| Field | Value |
| --- | --- |
| Run timestamp (UTC) | 2026-12-29T18:31:30Z |
| Mode | dev |
| Engine / schema / workloads | 1.1.0 / 1.0.0 / workloads.v1 |
| Git commit | c297b116d1a32a77845fb084d46b0e8765ad87ab |
| Git branch | main |
| Platform | Windows-11-10.0.26300-SP0 |
| OS build | 10.0.26300 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| CPU logical / physical | 24 / 16 |
| CPU freq current / max (MHz) | 2200.0 / 2200.0 |
| Total / available RAM (GB) | 15.8 / 4.93 |
| Swap total / used (GB) | 24.0 / 3.97 |
| Disk free / total (GB) | 5.43 / 551.37 (D:\) |
| Locale / timezone | Persian_Iran.1252 / Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Python / psutil | 3.14.2 / 7.2.2 |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

## Metrics

| Metric | Status | Value | Unit | p50 | CI95 low | CI95 high | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 4,821.1 | ms | 4821.1365 | — | — | 4821.1365 | 4821.1365 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 108.4 | ms | 108.4248 | — | — | 108.4248 | 108.4248 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 81.62 | ms | 81.6174 | 76.378323 | 88.899717 | 89.32616 | 90.733232 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 93.75 | ms | 93.75 | 69.988725 | 117.511275 | 109.375 | 109.375 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 46.88 | ms | 46.875 | 33.156421 | 60.593579 | 59.375 | 61.875 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 46.88 | ms | 46.875 | 27.474 | 66.276 | 62.5 | 62.5 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 7,586.7 | expr/s | 7586.683665 | 6840.321992 | 8333.045337 | 7639.549608 | 7644.248803 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 54.6 | MB | 46.621094 | 44.534664 | 50.584756 | 52.708985 | 54.185547 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 54.554688 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 5.6 MiB | bytes | 5893651.0 | — | — | 5893651.0 | 5893651.0 | 1 | largest compiled artifact: calc.jar (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 14.4 KiB | bytes | 14784.0 | — | — | 14784.0 | 14784.0 | 1 | sum of 1 source/build file(s) listed in manifest: Calc.kt |
| Source LOC (lines) | passed | 393 | lines | 393.0 | — | — | 393.0 | 393.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 4821.1365 | 4821.1365 | 4821.1365 | 4821.1365 | — | — | 4821.1365 | 4821.1365 | 4821.1365 | 4821.1365 |
| cold_startup_ms | passed | 1 | 108.4248 | 108.4248 | 108.4248 | 108.4248 | — | — | 108.4248 | 108.4248 | 108.4248 | 108.4248 |
| warm_e2e_ms | passed | 5 | 82.63902 | 81.6174 | 77.6589 | 91.085 | 5.042183 | 25.423609 | 81.6174 | 89.32616 | 90.733232 | 77.6589, 82.2908, 91.085, 80.543, 81.6174 |
| cpu_time_ms | passed | 5 | 93.75 | 93.75 | 62.5 | 109.375 | 19.136639 | 366.210938 | 93.75 | 109.375 | 109.375 | 62.5, 93.75, 93.75, 109.375, 109.375 |
| cpu_user_ms | passed | 5 | 46.875 | 46.875 | 31.25 | 62.5 | 11.048543 | 122.070312 | 46.875 | 59.375 | 61.875 | 31.25, 46.875, 62.5, 46.875, 46.875 |
| cpu_system_ms | passed | 5 | 46.875 | 46.875 | 31.25 | 62.5 | 15.625 | 244.140625 | 46.875 | 62.5 | 62.5 | 31.25, 46.875, 31.25, 62.5, 62.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 7586.683665 | 7586.683665 | 7527.943727 | 7645.423602 | 83.070816 | 6900.760515 | 7586.683665 | 7639.549608 | 7644.248803 | 7527.943727, 7645.423602 |
| peak_memory_mb | passed | 7 | 47.55971 | 46.621094 | 45.28125 | 54.554688 | 3.270866 | 10.698563 | 46.621094 | 52.708985 | 54.185547 | 45.28125, 46.972656, 54.554688, 45.550781, 48.402344, 46.621094, 45.535156 |
| artifact_size_bytes | passed | 1 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | — | — | 5893651.0 | 5893651.0 | 5893651.0 | 5893651 |
| source_size_bytes | passed | 1 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | — | — | 14784.0 | 14784.0 | 14784.0 | 14784 |
| loc | passed | 1 | 393.0 | 393.0 | 393.0 | 393.0 | — | — | 393.0 | 393.0 | 393.0 | 393 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 4821.1365 | 4821.1365 | 4821.1365 | 4821.1365 | 4821.1365 | 4821.1365 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 108.4248 | 108.4248 | 108.4248 | 108.4248 | 108.4248 | 108.4248 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 80.543 | 81.6174 | 82.2908 | 87.56732 | 89.32616 | 90.733232 | 1.7478 | 6.101455 | 2.254933 | 76.378323 | 88.899717 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 93.75 | 93.75 | 109.375 | 109.375 | 109.375 | 109.375 | 15.625 | 20.412415 | 8.558165 | 69.988725 | 117.511275 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 46.875 | 46.875 | 46.875 | 56.25 | 59.375 | 61.875 | 0.0 | 23.570226 | 4.941059 | 33.156421 | 60.593579 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 46.875 | 62.5 | 62.5 | 62.5 | 62.5 | 31.25 | 33.333333 | 6.987712 | 27.474 | 66.276 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 7557.313696 | 7586.683665 | 7616.053633 | 7633.675614 | 7639.549608 | 7644.248803 | 58.739937 | 1.094956 | 58.739937 | 6840.321992 | 8333.045337 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 45.542969 | 46.621094 | 47.6875 | 50.863282 | 52.708985 | 54.185547 | 2.144531 | 6.877388 | 1.236271 | 44.534664 | 50.584756 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 393.0 | 393.0 | 393.0 | 393.0 | 393.0 | 393.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |

## Startup sequence (first launches after build)

- Durations (ms): 108.4248, 77.6589, 82.2908, 91.085, 80.543

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 108.4 | passed | 0 | 93.75 |
| 2 | simple | warm_sample_1 | 77.66 | passed | 0 | 62.50 |
| 3 | simple | warm_sample_2 | 82.29 | passed | 0 | 93.75 |
| 4 | simple | warm_sample_3 | 91.08 | passed | 0 | 93.75 |
| 5 | simple | warm_sample_4 | 80.54 | passed | 0 | 109.4 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 81.62 | 76.38 | 88.90 | 89.33 | 77.66 | 91.08 | 93.75 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 85.14 | 81.07 | 90.03 | 89.26 | 81.55 | 89.28 | 93.75 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 81.47 | 76.45 | 89.48 | 90.10 | 79.68 | 92.18 | 109.4 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 80.57 | 12.41 | 45.3 | 2/2 | 70.31 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 91.28 | 1,097.3 | 47.0 | 2/2 | 117.2 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 131.8 | 7,586.7 | 54.6 | 2/2 | 140.6 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 90.13 | 1,109.6 | 45.6 | 2/2 | 109.4 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 106.3 | 944.16 | 48.4 | 2/2 | 125.0 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 85.71 | 584.76 | 46.6 | 2/2 | 132.8 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 102.9 | 486.12 | 45.5 | 2/2 | 125.0 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 80.47 | 12.43 | 1/1 | 100.0% | 45.3 | 78.12 | 97.085509 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 80.67 | 12.40 | 1/1 | 100.0% | 45.3 | 62.50 | 77.475753 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 45.3 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 45.28125/45.28125/45.28125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 94.93 | 1,053.4 | 100/100 | 100.0% | 46.6 | 93.75 | 98.758435 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 87.63 | 1,141.1 | 100/100 | 100.0% | 47.0 | 140.6 | 160.468356 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 47.0 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 46.550781/46.972656/46.761719 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 132.8 | 7,527.9 | 1000/1000 | 100.0% | 54.6 | 140.6 | 105.861709 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 130.8 | 7,645.4 | 1000/1000 | 100.0% | 54.1 | 140.6 | 107.513769 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 54.6 MB · status `passed` · polls 12 · repeats 2 · repeat min/max/mean 54.121094/54.554688/54.337891 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.13890724839e-16 · mean rel 2.01080295345e-16 · RMSE 7.7129848124e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 89.55 | 1,116.7 | 100/100 | 100.0% | 45.4 | 109.4 | 122.134515 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 90.71 | 1,102.5 | 100/100 | 100.0% | 45.6 | 109.4 | 120.580816 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 45.6 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 45.40625/45.550781/45.478516 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 99.93 | 1,000.7 | 100/100 | 100.0% | 48.3 | 171.9 | 171.99161 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 112.7 | 887.65 | 100/100 | 100.0% | 48.4 | 78.12 | 69.347727 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 48.4 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 48.332031/48.402344/48.367188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 89.90 | 556.20 | 50/50 | 100.0% | 46.6 | 171.9 | 191.192731 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 81.52 | 613.33 | 50/50 | 100.0% | 46.5 | 93.75 | 114.998645 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 46.6 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 46.484375/46.621094/46.552734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 103.6 | 482.48 | 50/50 | 100.0% | 45.5 | 140.6 | 135.696372 | 0 | passed | — | — |  |
| 2 | passed | 102.1 | 489.77 | 50/50 | 100.0% | 45.4 | 109.4 | 107.13691 | 0 | passed | — | — |  |

- **errors_50 memory:** 45.5 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 45.445312/45.535156/45.490234 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.8283600292e-14 · numeric cases 1351 (compared 1351) · error cases 50
- Notes: batch outputs verified against the high-precision reference; tolerance 1e-9 (abs(actual-expected) <= 1e-9 * max(1, abs(expected))); stdin mode must exit 0 and print one line per expression; every repeat is verified; per-workload correctness details are from the best repeat with aggregate verified counts across repeats

### Shared test vectors (from correctness.json)

- Status: `passed` · passed 186/186 · pass rate 100.0% · failed 0 · skipped 0 · timeouts 0 · categories 10/10

## Feature coverage

- Coverage: 100.0% (9/9 spec categories)
- Category counts: covered 9 · missing 0 · total 9
- Supported (manifest): arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans
- Covered: arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans
- Missing: none
- Features declared true: 30/35 · false: 5 · mandatory tier 17 · optional tier 18
- Features declared false: arbitrary_precision, complex_numbers, matrix_operations, symbolic_math, unit_conversion

## Source and artifact

- Source total: 14.4 KiB · 393 non-empty/non-comment-ish lines · 19 comment-ish lines · 39 blank lines · 451 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| Calc.kt | 14784 | 393 | 19 | 39 | 451 | 0d0fb5aeb9ed5dc4… |


- Artifact: `calc.jar` · 5.6 MiB · largest compiled artifact: calc.jar (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.jar | 5893651 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
