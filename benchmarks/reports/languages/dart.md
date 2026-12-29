# Dart (`dart`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\dart\calc.exe"`
- **Run flags:** []
- **Build command:** `dart compile exe calc.dart -o calc.exe`
- **Build flags:** ["compile", "exe", "calc.dart", "-o", "calc.exe"]
- **Toolchain:** dart
- **Compiler/runtime metadata:** dart (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| dart | Dart SDK version: 3.14.1 (stable) (Tue Nov 17 00:01:24 2026 -0800) on "windows_x64" | passed | C:\Users\LENOVO\AppData\Local\Microsoft\WinGet\Packages\Google.DartSDK_Microsoft.Winget.Source_8wekyb3d8bbwe\dart-sdk\bin\dart.EXE --version |  |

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
| Working directory | implementations/dart |
| Concurrency | sequential (single benchmark process at a time) |
| Clock | time.perf_counter (monotonic high-resolution) |
| Memory sampling | psutil process-tree RSS every ~5 ms during batch repeats |
| CPU sampling | psutil process-tree cpu_times (user+system) every ~5 ms during all runs; lower bound |
| Statistics | {"ci95_method": "t-distribution df=n-1 (two-sided 95%) for 2<=n<=31; 1.96 normal approximation for n>31; null for n=1", "percentile_method": "linear interpolation between closest ranks"} |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

## Environment

| Field | Value |
| --- | --- |
| Run timestamp (UTC) | 2026-12-29T10:49:29Z |
| Mode | dev |
| Engine / schema / workloads | 1.1.0 / 1.0.0 / workloads.v1 |
| Git commit | 4255de580729f45a56039e776315b20923d5250e |
| Git branch | main |
| Platform | Windows-11-10.0.26300-SP0 |
| OS build | 10.0.26300 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| CPU logical / physical | 24 / 16 |
| CPU freq current / max (MHz) | 2200.0 / 2200.0 |
| Total / available RAM (GB) | 15.8 / 3.84 |
| Swap total / used (GB) | 24.0 / 4.93 |
| Disk free / total (GB) | 7.47 / 400.28 (C:\) |
| Locale / timezone | Persian_Iran.1252 / Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Python / psutil | 3.14.2 / 7.2.2 |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

## Metrics

| Metric | Status | Value | Unit | p50 | CI95 low | CI95 high | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 2,407.4 | ms | 2407.3836 | — | — | 2407.3836 | 2407.3836 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 938.2 | ms | 938.17 | — | — | 938.17 | 938.17 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 26.59 | ms | 26.5898 | 20.482212 | 40.107948 | 38.9137 | 38.9521 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 23.44 | ms | 23.4375 | -75.829724 | 122.704724 | 30.46875 | 31.09375 | 2 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 2 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 7.81 | ms | 7.8125 | -91.454724 | 107.079724 | 14.84375 | 15.46875 | 2 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 18,402.0 | expr/s | 18401.969727 | 4532.033528 | 32271.905927 | 19384.398615 | 19471.725627 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 15.8 | MB | 13.619141 | -14.150867 | 41.389149 | 15.586133 | 15.760977 | 2 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 15.804688 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 6.1 MiB | bytes | 6409728.0 | — | — | 6409728.0 | 6409728.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 17.0 KiB | bytes | 17413.0 | — | — | 17413.0 | 17413.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.dart |
| Source LOC (lines) | passed | 559 | lines | 559.0 | — | — | 559.0 | 559.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 2407.3836 | 2407.3836 | 2407.3836 | 2407.3836 | — | — | 2407.3836 | 2407.3836 | 2407.3836 | 2407.3836 |
| cold_startup_ms | passed | 1 | 938.17 | 938.17 | 938.17 | 938.17 | — | — | 938.17 | 938.17 | 938.17 | 938.17 |
| warm_e2e_ms | passed | 5 | 30.29508 | 26.5898 | 23.1748 | 38.9617 | 7.902998 | 62.457382 | 26.5898 | 38.9137 | 38.9521 | 38.9617, 38.7217, 26.5898, 23.1748, 24.0274 |
| cpu_time_ms | passed | 2 | 23.4375 | 23.4375 | 15.625 | 31.25 | 11.048543 | 122.070312 | 23.4375 | 30.46875 | 31.09375 | 15.625, 31.25 |
| cpu_user_ms | passed | 2 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625, 15.625 |
| cpu_system_ms | passed | 2 | 7.8125 | 7.8125 | 0.0 | 15.625 | 11.048543 | 122.070312 | 7.8125 | 14.84375 | 15.46875 | 0.0, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 18401.969727 | 18401.969727 | 17310.382075 | 19493.55738 | 1543.738063 | 2383127.206181 | 18401.969727 | 19384.398615 | 19471.725627 | 17310.382075, 19493.55738 |
| peak_memory_mb | passed | 2 | 13.619141 | 13.619141 | 11.433594 | 15.804688 | 3.09083 | 9.553231 | 13.619141 | 15.586133 | 15.760977 | 11.433594, 15.804688 |
| artifact_size_bytes | passed | 1 | 6409728.0 | 6409728.0 | 6409728.0 | 6409728.0 | — | — | 6409728.0 | 6409728.0 | 6409728.0 | 6409728 |
| source_size_bytes | passed | 1 | 17413.0 | 17413.0 | 17413.0 | 17413.0 | — | — | 17413.0 | 17413.0 | 17413.0 | 17413 |
| loc | passed | 1 | 559.0 | 559.0 | 559.0 | 559.0 | — | — | 559.0 | 559.0 | 559.0 | 559 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 2407.3836 | 2407.3836 | 2407.3836 | 2407.3836 | 2407.3836 | 2407.3836 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 938.17 | 938.17 | 938.17 | 938.17 | 938.17 | 938.17 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 24.0274 | 26.5898 | 38.7217 | 38.8657 | 38.9137 | 38.9521 | 14.6943 | 26.086738 | 3.534328 | 20.482212 | 40.107948 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 19.53125 | 23.4375 | 27.34375 | 29.6875 | 30.46875 | 31.09375 | 7.8125 | 47.140452 | 7.8125 | -75.829724 | 122.704724 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 0.0 | 15.625 | 15.625 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 3.90625 | 7.8125 | 11.71875 | 14.0625 | 14.84375 | 15.46875 | 7.8125 | 141.421356 | 7.8125 | -91.454724 | 107.079724 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 17856.175901 | 18401.969727 | 18947.763554 | 19275.239849 | 19384.398615 | 19471.725627 | 1091.587652 | 8.388983 | 1091.587652 | 4532.033528 | 32271.905927 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 12.526367 | 13.619141 | 14.711915 | 15.367579 | 15.586133 | 15.760977 | 2.185547 | 22.694752 | 2.185547 | -14.150867 | 41.389149 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 6409728.0 | 6409728.0 | 6409728.0 | 6409728.0 | 6409728.0 | 6409728.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 17413.0 | 17413.0 | 17413.0 | 17413.0 | 17413.0 | 17413.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 559.0 | 559.0 | 559.0 | 559.0 | 559.0 | 559.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 938.17, 38.9617, 38.7217, 26.5898, 23.1748

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 938.2 | passed | 0 | — |
| 2 | simple | warm_sample_1 | 38.96 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 38.72 | passed | 0 | 31.25 |
| 4 | simple | warm_sample_3 | 26.59 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 23.17 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 26.59 | 20.48 | 40.11 | 38.91 | 23.17 | 38.96 | 23.44 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 25.31 | 23.19 | 27.53 | 27.17 | 23.30 | 27.22 | — | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 27.21 | 22.04 | 37.45 | 38.23 | 24.71 | 40.45 | 0.000 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 35.45 | 28.42 | — | 2/2 | 31.25 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 39.47 | 2,747.1 | 11.4 | 2/2 | 15.62 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 54.53 | 18,402.0 | 15.8 | 2/2 | 7.81 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 32.19 | 3,255.3 | — | 2/2 | 0.000 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 25.20 | 3,970.2 | — | 2/2 | — | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 37.34 | 1,339.1 | — | 2/2 | 7.81 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 25.42 | 1,973.0 | — | 2/2 | — | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 32.34 | 30.92 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 38.56 | 25.93 | 1/1 | 100.0% | — | 31.25 | 81.033915 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.0982776868e-16 · mean rel 3.75491582229e-17 · RMSE 5.82082266288e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 28.46 | 3,513.2 | 100/100 | 100.0% | — | — | — | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 50.48 | 1,981.0 | 100/100 | 100.0% | 11.4 | 15.62 | 30.952607 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 11.4 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 11.433594/11.433594/11.433594 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.51438295698e-16 · mean rel 3.65380715184e-17 · RMSE 1.82978415032e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.77 | 17,310.4 | 1000/1000 | 100.0% | 15.8 | 15.62 | 27.047472 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 51.30 | 19,493.6 | 1000/1000 | 100.0% | 15.8 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 15.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 15.785156/15.804688/15.794922 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.16111170888e-16 · mean rel 2.00292915854e-16 · RMSE 7.68897627562e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 39.08 | 2,558.8 | 100/100 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 25.30 | 3,951.9 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 25.70 | 3,891.8 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 24.70 | 4,048.7 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 37.68 | 1,326.9 | 50/50 | 100.0% | — | 15.62 | 41.465091 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 37.00 | 1,351.3 | 50/50 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 26.78 | 1,866.9 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |
| 2 | passed | 24.05 | 2,079.2 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.82836070336e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 17.0 KiB · 559 non-empty/non-comment-ish lines · 37 comment-ish lines · 59 blank lines · 655 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.dart | 17413 | 559 | 37 | 59 | 655 | 7f1a271d5fa21996… |


- Artifact: `calc.exe` · 6.1 MiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 6409728 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
