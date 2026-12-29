# ReScript (`rescript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node run.js`
- **Run flags:** ["run.js"]
- **Build command:** `cmd /c rescript build`
- **Build flags:** ["/c", "rescript", "build"]
- **Toolchain:** rescript, node
- **Compiler/runtime metadata:** ReScript (compiler, version 12.3.1)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** Build with `cmd /c rescript build` (ReScript 12.3.1); run.js is a thin Node I/O shim around the ReScript handle() function, with all calculator logic in src/Main.res and only JavaScript Math for floating-point primitives.

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| node | v24.13.0 | passed | D:\Polycalc\.tools\portable\nodejs\node.EXE --version |  |
| rescript | rescript 12.3.1 | passed | D:\Polycalc\.env\npm\node_modules\.bin\rescript.CMD --version |  |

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
| Working directory | implementations/rescript |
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
| Build time (ms) | passed | 119.4 | ms | 119.4478 | — | — | 119.4478 | 119.4478 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 44.38 | ms | 44.3751 | — | — | 44.3751 | 44.3751 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 38.25 | ms | 38.2521 | 32.724746 | 46.814414 | 47.46886 | 49.273212 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 31.25 | ms | 31.25 | 17.531421 | 44.968579 | 43.75 | 46.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | 1.906421 | 29.343579 | 28.125 | 30.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | -8.136275 | 39.386275 | 40.625 | 45.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 18,146.9 | expr/s | 18146.91413 | -4455.927355 | 40749.755615 | 19747.908114 | 19890.21869 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 34.2 | MB | 28.082031 | 26.706991 | 34.067563 | 35.384766 | 35.801953 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 35.90625 MB (trig_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 19.4 KiB | bytes | 19834.0 | — | — | 19834.0 | 19834.0 | 1 | sum of 3 source/build file(s) listed in manifest: src/Main.res, rescript.json, run.js |
| Source LOC (lines) | passed | 584 | lines | 584.0 | — | — | 584.0 | 584.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 119.4478 | 119.4478 | 119.4478 | 119.4478 | — | — | 119.4478 | 119.4478 | 119.4478 | 119.4478 |
| cold_startup_ms | passed | 1 | 44.3751 | 44.3751 | 44.3751 | 44.3751 | — | — | 44.3751 | 44.3751 | 44.3751 | 44.3751 |
| warm_e2e_ms | passed | 5 | 39.76958 | 38.2521 | 35.8213 | 49.7243 | 5.673704 | 32.190915 | 38.2521 | 47.46886 | 49.273212 | 38.2521, 36.6031, 49.7243, 35.8213, 38.4471 |
| cpu_time_ms | passed | 5 | 31.25 | 31.25 | 15.625 | 46.875 | 11.048543 | 122.070312 | 31.25 | 43.75 | 46.25 | 31.25, 31.25, 46.875, 15.625, 31.25 |
| cpu_user_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 31.25 | 11.048543 | 122.070312 | 15.625 | 28.125 | 30.625 | 15.625, 15.625, 0.0, 15.625, 31.25 |
| cpu_system_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 46.875 | 19.136639 | 366.210938 | 15.625 | 40.625 | 45.625 | 15.625, 15.625, 46.875, 0.0, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 18146.91413 | 18146.91413 | 16368.031926 | 19925.796334 | 2515.719339 | 6328843.791416 | 18146.91413 | 19747.908114 | 19890.21869 | 16368.031926, 19925.796334 |
| peak_memory_mb | passed | 7 | 30.387277 | 28.082031 | 26.527344 | 35.90625 | 3.979351 | 15.835234 | 28.082031 | 35.384766 | 35.801953 | 26.527344, 28.082031, 34.167969, 35.90625, 27.953125, 26.582031, 33.492188 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 19834.0 | 19834.0 | 19834.0 | 19834.0 | — | — | 19834.0 | 19834.0 | 19834.0 | 19834 |
| loc | passed | 1 | 584.0 | 584.0 | 584.0 | 584.0 | — | — | 584.0 | 584.0 | 584.0 | 584 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 119.4478 | 119.4478 | 119.4478 | 119.4478 | 119.4478 | 119.4478 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 44.3751 | 44.3751 | 44.3751 | 44.3751 | 44.3751 | 44.3751 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 36.6031 | 38.2521 | 38.4471 | 45.21342 | 47.46886 | 49.273212 | 1.844 | 14.266441 | 2.537357 | 32.724746 | 46.814414 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 31.25 | 31.25 | 31.25 | 40.625 | 43.75 | 46.25 | 0.0 | 35.355339 | 4.941059 | 17.531421 | 44.968579 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 0.0 | 70.710678 | 4.941059 | 1.906421 | 29.343579 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 15.625 | 15.625 | 34.375 | 40.625 | 45.625 | 15.625 | 122.474487 | 8.558165 | -8.136275 | 39.386275 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 17257.473028 | 18146.91413 | 19036.355232 | 19570.019893 | 19747.908114 | 19890.21869 | 1778.882204 | 13.86307 | 1778.882204 | -4455.927355 | 40749.755615 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 27.267578 | 28.082031 | 33.830078 | 34.863281 | 35.384766 | 35.801953 | 6.5625 | 13.095451 | 1.504053 | 26.706991 | 34.067563 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 19834.0 | 19834.0 | 19834.0 | 19834.0 | 19834.0 | 19834.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 584.0 | 584.0 | 584.0 | 584.0 | 584.0 | 584.0 | 0.0 | — | — | — | — | undefined (n=1) |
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
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 44.3751, 38.2521, 36.6031, 49.7243, 35.8213

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 44.38 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 38.25 | passed | 0 | 31.25 |
| 3 | simple | warm_sample_2 | 36.60 | passed | 0 | 31.25 |
| 4 | simple | warm_sample_3 | 49.72 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 35.82 | passed | 0 | 15.62 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 38.25 | 32.72 | 46.81 | 47.47 | 35.82 | 49.72 | 31.25 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 37.43 | 35.94 | 40.10 | 40.31 | 36.91 | 40.97 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 39.88 | 32.68 | 57.61 | 58.50 | 37.05 | 60.65 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 37.59 | 26.60 | 26.5 | 2/2 | 15.62 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 44.66 | 2,270.4 | 28.1 | 2/2 | 23.44 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 55.64 | 18,146.9 | 34.2 | 2/2 | 54.69 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 39.48 | 2,547.5 | 35.9 | 2/2 | 54.69 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 39.62 | 2,524.7 | 28.0 | 2/2 | 31.25 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 41.10 | 1,217.9 | 26.6 | 2/2 | 23.44 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 39.41 | 1,272.2 | 33.5 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 37.85 | 26.42 | 1/1 | 100.0% | 22.3 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 37.33 | 26.79 | 1/1 | 100.0% | 26.5 | 31.25 | 83.71485 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 26.5 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 22.265625/26.527344/24.396484 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 49.92 | 2,003.1 | 100/100 | 100.0% | 28.1 | 31.25 | 62.598405 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 39.41 | 2,537.6 | 100/100 | 100.0% | 27.4 | 15.62 | 39.650618 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 28.1 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 27.367188/28.082031/27.724609 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.38665526744e-16 · mean rel 2.45921412687e-17 · RMSE 1.83407905904e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 61.09 | 16,368.0 | 1000/1000 | 100.0% | 34.2 | 78.12 | 127.875249 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 50.19 | 19,925.8 | 1000/1000 | 100.0% | 34.2 | 31.25 | 62.268114 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 34.2 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 34.15625/34.167969/34.162109 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.12780501814e-16 · mean rel 1.8137711444e-16 · RMSE 7.6851680461e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 36.49 | 2,740.6 | 100/100 | 100.0% | 26.7 | 78.12 | 214.111489 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 42.47 | 2,354.5 | 100/100 | 100.0% | 35.9 | 31.25 | 73.576847 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 35.9 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 26.679688/35.90625/31.292969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 38.93 | 2,568.4 | 100/100 | 100.0% | 28.0 | 31.25 | 80.263006 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 40.31 | 2,481.1 | 100/100 | 100.0% | 27.7 | 31.25 | 77.532843 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 28.0 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 27.746094/27.953125/27.849609 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 39.79 | 1,256.6 | 50/50 | 100.0% | 16.6 | 31.25 | 78.538703 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 42.40 | 1,179.2 | 50/50 | 100.0% | 26.6 | 15.62 | 36.85072 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 26.6 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 16.59375/26.582031/21.587891 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 41.50 | 1,204.9 | 50/50 | 100.0% | 33.5 | 15.62 | 37.651963 | 0 | passed | — | — |  |
| 2 | passed | 37.33 | 1,339.5 | 50/50 | 100.0% | 27.3 | 15.62 | 41.860565 | 0 | passed | — | — |  |

- **errors_50 memory:** 33.5 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 27.292969/33.492188/30.392578 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 19.4 KiB · 584 non-empty/non-comment-ish lines · 25 comment-ish lines · 46 blank lines · 655 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| src/Main.res | 18878 | 555 | 22 | 43 | 620 | 46ee7d8ad0d867b9… |
| rescript.json | 191 | 7 | 0 | 0 | 7 | 7843c0bcdc5eaee0… |
| run.js | 765 | 22 | 3 | 3 | 28 | 8dc1a785bbfe38da… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
