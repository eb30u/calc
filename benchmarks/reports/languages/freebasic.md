# FreeBASIC (`freebasic`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\freebasic\calc.exe"`
- **Run flags:** []
- **Build command:** `fbc -O 2 calc.bas`
- **Build flags:** ["-O", "2", "calc.bas"]
- **Toolchain:** fbc
- **Compiler/runtime metadata:** fbc (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| fbc | FreeBASIC Compiler - Version 1.10.1 (2023-12-24), built for win64 (64bit) | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\freebasic\FreeBASIC-1.10.1-win64\fbc.EXE" --version |  |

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
| Working directory | implementations/freebasic |
| Concurrency | sequential (single benchmark process at a time) |
| Clock | time.perf_counter (monotonic high-resolution) |
| Memory sampling | psutil process-tree RSS every ~5 ms during batch repeats |
| CPU sampling | psutil process-tree cpu_times (user+system) every ~5 ms during all runs; lower bound |
| Statistics | {"ci95_method": "t-distribution df=n-1 (two-sided 95%) for 2<=n<=31; 1.96 normal approximation for n>31; null for n=1", "percentile_method": "linear interpolation between closest ranks"} |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

## Environment

| Field | Value |
| --- | --- |
| Run timestamp (UTC) | 2026-12-29T15:00:36Z |
| Mode | dev |
| Engine / schema / workloads | 1.1.0 / 1.0.0 / workloads.v1 |
| Git commit | ffc1c30c2b760a71a8fb95b3aa05615e8e364fa6 |
| Git branch | main |
| Platform | Windows-11-10.0.26300-SP0 |
| OS build | 10.0.26300 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| CPU logical / physical | 24 / 16 |
| CPU freq current / max (MHz) | 1466.0 / 2200.0 |
| Total / available RAM (GB) | 15.8 / 4.8 |
| Swap total / used (GB) | 24.0 / 3.21 |
| Disk free / total (GB) | 5.73 / 400.28 (C:\) |
| Locale / timezone | Persian_Iran.1252 / Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Python / psutil | 3.14.2 / 7.2.2 |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

## Metrics

| Metric | Status | Value | Unit | p50 | CI95 low | CI95 high | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 392.6 | ms | 392.6014 | — | — | 392.6014 | 392.6014 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 83.09 | ms | 83.0937 | — | — | 83.0937 | 83.0937 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 17.18 | ms | 17.1819 | 13.697488 | 25.948552 | 25.27858 | 25.341716 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | unavailable | — | ms | — | — | — | — | — | — | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | unavailable | — | ms | — | — | — | — | — | — | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | unavailable | — | ms | — | — | — | — | — | — | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 16,346.6 | expr/s | 16346.583687 | -3480.724956 | 36173.89233 | 17750.982416 | 17875.817858 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 3.8 | MB | 3.875 | 3.031232 | 4.718768 | 3.934765 | 3.940078 | 2 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.941406 MB (trig_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 79.5 KiB | bytes | 81408.0 | — | — | 81408.0 | 81408.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 24.5 KiB | bytes | 25099.0 | — | — | 25099.0 | 25099.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.bas |
| Source LOC (lines) | passed | 807 | lines | 807.0 | — | — | 807.0 | 807.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 392.6014 | 392.6014 | 392.6014 | 392.6014 | — | — | 392.6014 | 392.6014 | 392.6014 | 392.6014 |
| cold_startup_ms | passed | 1 | 83.0937 | 83.0937 | 83.0937 | 83.0937 | — | — | 83.0937 | 83.0937 | 83.0937 | 83.0937 |
| warm_e2e_ms | passed | 5 | 19.82302 | 17.1819 | 15.0784 | 25.3575 | 4.933325 | 24.337698 | 17.1819 | 25.27858 | 25.341716 | 25.3575, 17.1819, 15.0784, 16.5344, 24.9629 |
| cpu_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 16346.583687 | 16346.583687 | 14786.140655 | 17907.026719 | 2206.799699 | 4869964.912235 | 16346.583687 | 17750.982416 | 17875.817858 | 17907.026719, 14786.140655 |
| peak_memory_mb | passed | 2 | 3.875 | 3.875 | 3.808594 | 3.941406 | 0.093912 | 0.00882 | 3.875 | 3.934765 | 3.940078 | 3.808594, 3.941406 |
| artifact_size_bytes | passed | 1 | 81408.0 | 81408.0 | 81408.0 | 81408.0 | — | — | 81408.0 | 81408.0 | 81408.0 | 81408 |
| source_size_bytes | passed | 1 | 25099.0 | 25099.0 | 25099.0 | 25099.0 | — | — | 25099.0 | 25099.0 | 25099.0 | 25099 |
| loc | passed | 1 | 807.0 | 807.0 | 807.0 | 807.0 | — | — | 807.0 | 807.0 | 807.0 | 807 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 392.6014 | 392.6014 | 392.6014 | 392.6014 | 392.6014 | 392.6014 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 83.0937 | 83.0937 | 83.0937 | 83.0937 | 83.0937 | 83.0937 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 16.5344 | 17.1819 | 24.9629 | 25.19966 | 25.27858 | 25.341716 | 8.4285 | 24.88685 | 2.20625 | 13.697488 | 25.948552 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 15566.362171 | 16346.583687 | 17126.805203 | 17594.938113 | 17750.982416 | 17875.817858 | 1560.443032 | 13.500067 | 1560.443032 | -3480.724956 | 36173.89233 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 3.841797 | 3.875 | 3.908203 | 3.928125 | 3.934765 | 3.940078 | 0.066406 | 2.423542 | 0.066406 | 3.031232 | 4.718768 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 81408.0 | 81408.0 | 81408.0 | 81408.0 | 81408.0 | 81408.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 25099.0 | 25099.0 | 25099.0 | 25099.0 | 25099.0 | 25099.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 807.0 | 807.0 | 807.0 | 807.0 | 807.0 | 807.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| CPU time, total (ms) | cpu_time_ms | unavailable | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | cpu_user_ms | unavailable | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | cpu_system_ms | unavailable | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |

## Startup sequence (first launches after build)

- Durations (ms): 83.0937, 25.3575, 17.1819, 15.0784, 16.5344

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 83.09 | passed | 0 | — |
| 2 | simple | warm_sample_1 | 25.36 | passed | 0 | — |
| 3 | simple | warm_sample_2 | 17.18 | passed | 0 | — |
| 4 | simple | warm_sample_3 | 15.08 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 16.53 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 17.18 | 13.70 | 25.95 | 25.28 | 15.08 | 25.36 | — | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 23.94 | 16.50 | 35.72 | 36.03 | 17.18 | 37.87 | — | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 19.50 | 15.60 | 24.65 | 24.53 | 16.34 | 25.03 | — | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 17.50 | 58.10 | — | 2/2 | — | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 23.80 | 4,203.9 | — | 2/2 | — | 7.1054273576e-15 | 6.955479802e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 61.74 | 16,346.6 | 3.8 | 2/2 | 0.000 | 1.42108547152e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 37.91 | 2,842.9 | 3.9 | 2/2 | 15.62 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 28.82 | 3,486.3 | — | 2/2 | — | 1.13686837722e-13 | 8.28966525053e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 20.45 | 2,464.0 | — | 2/2 | — | 7.1054273576e-15 | 3.88578058619e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 27.95 | 1,791.6 | — | 2/2 | — | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 19.76 | 50.62 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 15.25 | 65.58 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 6.955479802e-16 · mean abs 5.38180611187e-16 · mean rel 5.98654003165e-17 · RMSE 1.59116931883e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 24.44 | 4,091.2 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 6.955479802e-16 |  |
| 2 | passed | 23.17 | 4,316.7 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 6.955479802e-16 |  |

- **mixed_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 1.42108547152e-14 · max rel 9.02071241352e-15 · mean abs 4.85164650925e-16 · mean rel 6.10206477034e-17 · RMSE 1.58839155077e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 55.84 | 17,907.0 | 1000/1000 | 100.0% | 3.8 | 0.000 | 0.0 | 0 | passed | 1.42108547152e-14 | 9.02071241352e-15 |  |
| 2 | passed | 67.63 | 14,786.1 | 1000/1000 | 100.0% | 3.8 | 0.000 | 0.0 | 0 | passed | 1.42108547152e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 3.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 3.804688/3.808594/3.806641 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 4.30314421249e-16 · mean rel 2.27178293534e-16 · RMSE 1.22818076074e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 48.10 | 2,078.9 | 100/100 | 100.0% | 3.9 | 15.62 | 32.482247 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 27.72 | 3,606.9 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 3.9 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 3.941406/3.941406/3.941406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.13686837722e-13 · max rel 8.28966525053e-16 · mean abs 4.89547638538e-15 · mean rel 1.11237592176e-16 · RMSE 2.01971967413e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 26.84 | 3,726.2 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.13686837722e-13 | 8.28966525053e-16 |  |
| 2 | passed | 30.80 | 3,246.3 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.13686837722e-13 | 8.28966525053e-16 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 3.88578058619e-16 · mean abs 2.09065078617e-16 · mean rel 6.85979449328e-17 · RMSE 1.01289472391e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 18.65 | 2,680.3 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 3.88578058619e-16 |  |
| 2 | passed | 22.25 | 2,247.6 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 3.88578058619e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 29.07 | 1,720.1 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |
| 2 | passed | 26.84 | 1,863.1 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.13686837722e-13 · max rel 9.02071241352e-15 · max RMSE 2.01971967413e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 24.5 KiB · 807 non-empty/non-comment-ish lines · 1 comment-ish lines · 86 blank lines · 894 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.bas | 25099 | 807 | 1 | 86 | 894 | 158f703c7a1a8630… |


- Artifact: `calc.exe` · 79.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 81408 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
