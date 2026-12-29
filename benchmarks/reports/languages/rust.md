# Rust (`rust`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `D:\Polycalc\implementations\rust\calc.exe`
- **Run flags:** []
- **Build command:** `rustc -O calc.rs -o calc.exe`
- **Build flags:** ["-O", "calc.rs", "-o", "calc.exe"]
- **Toolchain:** rustc
- **Compiler/runtime metadata:** rustc (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| rustc | rustc 1.98.0 (88d9e12ae 2026-08-18) | passed | C:\Users\LENOVO\.cargo\bin\rustc.EXE --version |  |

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
| Working directory | implementations/rust |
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
| Build time (ms) | passed | 471.7 | ms | 471.6714 | — | — | 471.6714 | 471.6714 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 82.18 | ms | 82.177 | — | — | 82.177 | 82.177 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 6.96 | ms | 6.9573 | 6.329165 | 8.261475 | 8.36226 | 8.568692 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | unavailable | — | ms | — | — | — | — | — | — | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | unavailable | — | ms | — | — | — | — | — | — | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | unavailable | — | ms | — | — | — | — | — | — | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 65,616.3 | expr/s | 65616.28857 | 29324.489063 | 101908.088077 | 68186.892478 | 68415.390604 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 3.9 | MB | 3.9375 | 3.839172 | 4.04364 | 3.979687 | 3.983437 | 3 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.984375 MB (nested_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 204.5 KiB | bytes | 209408.0 | — | — | 209408.0 | 209408.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 17.4 KiB | bytes | 17790.0 | — | — | 17790.0 | 17790.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.rs, build.cmd |
| Source LOC (lines) | passed | 598 | lines | 598.0 | — | — | 598.0 | 598.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 471.6714 | 471.6714 | 471.6714 | 471.6714 | — | — | 471.6714 | 471.6714 | 471.6714 | 471.6714 |
| cold_startup_ms | passed | 1 | 82.177 | 82.177 | 82.177 | 82.177 | — | — | 82.177 | 82.177 | 82.177 | 82.177 |
| warm_e2e_ms | passed | 5 | 7.29532 | 6.9573 | 6.6644 | 8.6203 | 0.778113 | 0.60546 | 6.9573 | 8.36226 | 8.568692 | 6.6644, 6.9573, 7.3301, 8.6203, 6.9045 |
| cpu_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 65616.28857 | 65616.28857 | 62760.062005 | 68472.515135 | 4039.314345 | 16316060.381223 | 65616.28857 | 68186.892478 | 68415.390604 | 62760.062005, 68472.515135 |
| peak_memory_mb | passed | 3 | 3.941406 | 3.9375 | 3.902344 | 3.984375 | 0.041155 | 0.001694 | 3.9375 | 3.979687 | 3.983437 | 3.902344, 3.9375, 3.984375 |
| artifact_size_bytes | passed | 1 | 209408.0 | 209408.0 | 209408.0 | 209408.0 | — | — | 209408.0 | 209408.0 | 209408.0 | 209408 |
| source_size_bytes | passed | 1 | 17790.0 | 17790.0 | 17790.0 | 17790.0 | — | — | 17790.0 | 17790.0 | 17790.0 | 17790 |
| loc | passed | 1 | 598.0 | 598.0 | 598.0 | 598.0 | — | — | 598.0 | 598.0 | 598.0 | 598 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 471.6714 | 471.6714 | 471.6714 | 471.6714 | 471.6714 | 471.6714 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 82.177 | 82.177 | 82.177 | 82.177 | 82.177 | 82.177 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 6.9045 | 6.9573 | 7.3301 | 8.10422 | 8.36226 | 8.568692 | 0.4256 | 10.66592 | 0.347983 | 6.329165 | 8.261475 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 64188.175287 | 65616.28857 | 67044.401852 | 67901.269822 | 68186.892478 | 68415.390604 | 2856.226565 | 6.155963 | 2856.226565 | 29324.489063 | 101908.088077 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 3.919922 | 3.9375 | 3.960938 | 3.975 | 3.979687 | 3.983437 | 0.041016 | 1.044165 | 0.023761 | 3.839172 | 4.04364 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 209408.0 | 209408.0 | 209408.0 | 209408.0 | 209408.0 | 209408.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 17790.0 | 17790.0 | 17790.0 | 17790.0 | 17790.0 | 17790.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 598.0 | 598.0 | 598.0 | 598.0 | 598.0 | 598.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 82.177, 6.6644, 6.9573, 7.3301, 8.6203

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 82.18 | passed | 0 | — |
| 2 | simple | warm_sample_1 | 6.66 | passed | 0 | — |
| 3 | simple | warm_sample_2 | 6.96 | passed | 0 | — |
| 4 | simple | warm_sample_3 | 7.33 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 8.62 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 6.96 | 6.33 | 8.26 | 8.36 | 6.66 | 8.62 | — | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 7.53 | -1.75 | 26.33 | 27.58 | 6.73 | 32.49 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 7.65 | 5.37 | 14.43 | 14.83 | 7.31 | 15.72 | — | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 12.11 | 100.85 | 3.9 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 7.15 | 14,012.6 | — | 2/2 | — | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 15.27 | 65,616.3 | 3.9 | 2/2 | 0.000 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 7.28 | 13,754.0 | — | 2/2 | — | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 16.57 | 8,814.9 | 4.0 | 2/2 | 0.000 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 6.94 | 7,204.6 | — | 2/2 | — | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 6.90 | 7,250.7 | — | 2/2 | — | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 17.26 | 57.95 | 1/1 | 100.0% | 3.9 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 6.96 | 143.76 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 3.9 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 3.902344/3.902344/3.902344 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 7.40 | 13,505.7 | 100/100 | 100.0% | — | — | — | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 6.89 | 14,519.5 | 100/100 | 100.0% | — | — | — | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.43272952296e-16 · mean rel 2.50030520144e-17 · RMSE 1.82855740672e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 15.93 | 62,760.1 | 1000/1000 | 100.0% | 3.9 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 14.60 | 68,472.5 | 1000/1000 | 100.0% | 3.9 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 3.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 3.9375/3.9375/3.9375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.11392723034e-16 · mean rel 1.77322268268e-16 · RMSE 7.68431594699e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 7.09 | 14,106.0 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 7.46 | 13,402.0 | 100/100 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 7.26 | 13,766.3 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 25.88 | 3,863.4 | 100/100 | 100.0% | 4.0 | 0.000 | 0.0 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 4.0 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 3.984375/3.984375/3.984375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 6.89 | 7,258.2 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 6.99 | 7,151.1 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 7.09 | 7,055.0 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |
| 2 | passed | 6.71 | 7,446.5 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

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

- Source total: 17.4 KiB · 598 non-empty/non-comment-ish lines · 6 comment-ish lines · 30 blank lines · 634 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.rs | 17751 | 596 | 6 | 30 | 632 | 8f9263198f483cef… |
| build.cmd | 39 | 2 | 0 | 0 | 2 | a5c1039ade789de6… |


- Artifact: `calc.exe` · 204.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 209408 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
