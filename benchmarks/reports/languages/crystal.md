# Crystal (`crystal`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `D:\Polycalc\implementations\crystal\calc.exe`
- **Run flags:** []
- **Build command:** `crystal build calc.cr -o calc.exe`
- **Build flags:** ["build", "calc.cr", "-o", "calc.exe"]
- **Toolchain:** crystal
- **Compiler/runtime metadata:** crystal (compiler, version 1.22.3)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| crystal | Crystal 1.22.3 [3462c07] (2026-11-13) | passed | D:\Polycalc\.tools\crystal\crystal.EXE --version |  |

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
| Working directory | implementations/crystal |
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
| Build time (ms) | passed | 1,461.3 | ms | 1461.328 | — | — | 1461.328 | 1461.328 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 145.9 | ms | 145.8946 | — | — | 145.8946 | 145.8946 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 11.11 | ms | 11.1142 | 5.116974 | 24.257106 | 25.17766 | 27.791132 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 0.000 | ms | 0.0 | -4.376365 | 16.876365 | 15.625 | 15.625 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 36,082.8 | expr/s | 36082.757452 | -73510.363801 | 145675.878705 | 43845.406581 | 44535.419837 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 11.9 | MB | 11.339844 | 7.892633 | 19.692188 | 23.333984 | 27.266797 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 28.25 MB (errors_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 1.1 MiB | bytes | 1120768.0 | — | — | 1120768.0 | 1120768.0 | 1 | largest compiled artifact: calc.exe (3 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 11.5 KiB | bytes | 11806.0 | — | — | 11806.0 | 11806.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.cr |
| Source LOC (lines) | passed | 448 | lines | 448.0 | — | — | 448.0 | 448.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1461.328 | 1461.328 | 1461.328 | 1461.328 | — | — | 1461.328 | 1461.328 | 1461.328 | 1461.328 |
| cold_startup_ms | passed | 1 | 145.8946 | 145.8946 | 145.8946 | 145.8946 | — | — | 145.8946 | 145.8946 | 145.8946 | 145.8946 |
| warm_e2e_ms | passed | 5 | 14.68704 | 11.1142 | 10.8245 | 28.4445 | 7.707452 | 59.404817 | 11.1142 | 25.17766 | 27.791132 | 12.1103, 28.4445, 11.1142, 10.8245, 10.9417 |
| cpu_time_ms | passed | 5 | 6.25 | 0.0 | 0.0 | 15.625 | 8.558165 | 73.242188 | 0.0 | 15.625 | 15.625 | 0.0, 15.625, 0.0, 0.0, 15.625 |
| cpu_user_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 0.0, 15.625, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 0.0, 0.0, 0.0, 0.0, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 36082.757452 | 36082.757452 | 27457.591753 | 44707.923151 | 12197.826309 | 148786966.670412 | 36082.757452 | 43845.406581 | 44535.419837 | 44707.923151, 27457.591753 |
| peak_memory_mb | passed | 7 | 13.792411 | 11.339844 | 11.140625 | 28.25 | 6.379201 | 40.694211 | 11.339844 | 23.333984 | 27.266797 | 11.289062, 11.339844, 11.863281, 11.355469, 11.140625, 11.308594, 28.25 |
| artifact_size_bytes | passed | 1 | 1120768.0 | 1120768.0 | 1120768.0 | 1120768.0 | — | — | 1120768.0 | 1120768.0 | 1120768.0 | 1120768 |
| source_size_bytes | passed | 1 | 11806.0 | 11806.0 | 11806.0 | 11806.0 | — | — | 11806.0 | 11806.0 | 11806.0 | 11806 |
| loc | passed | 1 | 448.0 | 448.0 | 448.0 | 448.0 | — | — | 448.0 | 448.0 | 448.0 | 448 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1461.328 | 1461.328 | 1461.328 | 1461.328 | 1461.328 | 1461.328 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 145.8946 | 145.8946 | 145.8946 | 145.8946 | 145.8946 | 145.8946 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 10.9417 | 11.1142 | 12.1103 | 21.91082 | 25.17766 | 27.791132 | 1.1686 | 52.477913 | 3.446877 | 5.116974 | 24.257106 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 136.930639 | 3.827328 | -4.376365 | 16.876365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 31770.174603 | 36082.757452 | 40395.340302 | 42982.890011 | 43845.406581 | 44535.419837 | 8625.165699 | 33.805139 | 8625.165699 | -73510.363801 | 145675.878705 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 11.298828 | 11.339844 | 11.609375 | 18.417969 | 23.333984 | 27.266797 | 0.310547 | 46.251533 | 2.411112 | 7.892633 | 19.692188 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 1120768.0 | 1120768.0 | 1120768.0 | 1120768.0 | 1120768.0 | 1120768.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 11806.0 | 11806.0 | 11806.0 | 11806.0 | 11806.0 | 11806.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 448.0 | 448.0 | 448.0 | 448.0 | 448.0 | 448.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 145.8946, 12.1103, 28.4445, 11.1142, 10.8245

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 145.9 | passed | 0 | 0.000 |
| 2 | simple | warm_sample_1 | 12.11 | passed | 0 | 0.000 |
| 3 | simple | warm_sample_2 | 28.44 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 11.11 | passed | 0 | 0.000 |
| 5 | simple | warm_sample_4 | 10.82 | passed | 0 | 0.000 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 11.11 | 5.12 | 24.26 | 25.18 | 10.82 | 28.44 | 0.000 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 15.31 | 6.73 | 25.79 | 26.53 | 10.50 | 29.25 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 10.48 | 7.95 | 16.19 | 16.64 | 10.25 | 17.95 | 0.000 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 16.90 | 61.50 | 11.3 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 13.41 | 7,458.0 | 11.3 | 2/2 | 0.000 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 29.39 | 36,082.8 | 11.9 | 2/2 | 7.81 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 13.55 | 7,384.2 | 11.4 | 2/2 | 31.25 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 14.65 | 7,224.1 | 11.1 | 2/2 | 31.25 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 13.48 | 3,713.4 | 11.3 | 2/2 | 0.000 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 62.95 | 799.10 | 28.2 | 2/2 | 39.06 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 20.19 | 49.52 | 1/1 | 100.0% | 11.2 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 13.61 | 73.48 | 1/1 | 100.0% | 11.3 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 11.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.21875/11.289062/11.253906 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 13.45 | 7,433.6 | 100/100 | 100.0% | 11.3 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 13.36 | 7,482.3 | 100/100 | 100.0% | 11.3 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 11.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.253906/11.339844/11.296875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.43161929994e-16 · mean rel 2.47798069258e-17 · RMSE 1.82855403631e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 22.37 | 44,707.9 | 1000/1000 | 100.0% | 10.7 | 15.62 | 69.85613 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 36.42 | 27,457.6 | 1000/1000 | 100.0% | 11.9 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 11.9 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 10.714844/11.863281/11.289062 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.11392723034e-16 · mean rel 1.77322268268e-16 · RMSE 7.68431594699e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 13.78 | 7,258.2 | 100/100 | 100.0% | 11.4 | 46.88 | 340.226164 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 13.32 | 7,510.2 | 100/100 | 100.0% | 11.2 | 15.62 | 117.347092 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 11.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.214844/11.355469/11.285156 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 18.07 | 5,532.5 | 100/100 | 100.0% | 11.1 | 15.62 | 86.445845 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 11.22 | 8,915.8 | 100/100 | 100.0% | — | 46.88 | 417.926017 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 11.1 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 11.140625/11.140625/11.140625 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 13.08 | 3,823.6 | 50/50 | 100.0% | 11.3 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 13.88 | 3,603.2 | 50/50 | 100.0% | 11.3 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 11.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.28125/11.308594/11.294922 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 67.81 | 737.32 | 50/50 | 100.0% | 28.2 | 31.25 | 46.082406 | 0 | passed | — | — |  |
| 2 | passed | 58.08 | 860.88 | 50/50 | 100.0% | 28.2 | 46.88 | 80.707089 | 0 | passed | — | — |  |

- **errors_50 memory:** 28.2 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 28.222656/28.25/28.236328 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.82836070336e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 11.5 KiB · 448 non-empty/non-comment-ish lines · 4 comment-ish lines · 37 blank lines · 489 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.cr | 11806 | 448 | 4 | 37 | 489 | cc7d2893a70c21f5… |


- Artifact: `calc.exe` · 1.1 MiB · largest compiled artifact: calc.exe (3 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 1120768 |
| iconv-2.dll | 954368 |
| gc.dll | 146432 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
