# Go (`go`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\go\calc.exe"`
- **Run flags:** []
- **Build command:** `go build -o calc.exe calc.go`
- **Build flags:** ["build", "-o", "calc.exe", "calc.go"]
- **Toolchain:** go
- **Compiler/runtime metadata:** go (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| go | go version go1.27.5 windows/amd64 | passed | "C:\Program Files\Go\bin\go.EXE" version |  |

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
| Working directory | implementations/go |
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
| Build time (ms) | passed | 158.4 | ms | 158.3654 | — | — | 158.3654 | 158.3654 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 37.22 | ms | 37.2197 | — | — | 37.2197 | 37.2197 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 24.13 | ms | 24.133 | 23.217294 | 24.932506 | 24.77134 | 24.865868 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | unavailable | — | ms | — | — | — | — | — | — | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | unavailable | — | ms | — | — | — | — | — | — | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | unavailable | — | ms | — | — | — | — | — | — | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 20,953.7 | expr/s | 20953.738418 | 3912.618935 | 37994.8579 | 22160.787088 | 22268.080303 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 6.1 | MB | 6.03125 | 5.942075 | 6.141259 | 6.080469 | 6.084844 | 3 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 6.085938 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 2.6 MiB | bytes | 2681856.0 | — | — | 2681856.0 | 2681856.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 12.4 KiB | bytes | 12714.0 | — | — | 12714.0 | 12714.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.go, go.mod |
| Source LOC (lines) | passed | 570 | lines | 570.0 | — | — | 570.0 | 570.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 158.3654 | 158.3654 | 158.3654 | 158.3654 | — | — | 158.3654 | 158.3654 | 158.3654 | 158.3654 |
| cold_startup_ms | passed | 1 | 37.2197 | 37.2197 | 37.2197 | 37.2197 | — | — | 37.2197 | 37.2197 | 37.2197 | 37.2197 |
| warm_e2e_ms | passed | 5 | 24.0749 | 24.133 | 22.9835 | 24.8895 | 0.690691 | 0.477054 | 24.133 | 24.77134 | 24.865868 | 24.2987, 22.9835, 24.0698, 24.133, 24.8895 |
| cpu_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 20953.738418 | 20953.738418 | 19612.573228 | 22294.903607 | 1896.694 | 3597448.131053 | 20953.738418 | 22160.787088 | 22268.080303 | 19612.573228, 22294.903607 |
| peak_memory_mb | passed | 3 | 6.041667 | 6.03125 | 6.007812 | 6.085938 | 0.040091 | 0.001607 | 6.03125 | 6.080469 | 6.084844 | 6.007812, 6.03125, 6.085938 |
| artifact_size_bytes | passed | 1 | 2681856.0 | 2681856.0 | 2681856.0 | 2681856.0 | — | — | 2681856.0 | 2681856.0 | 2681856.0 | 2681856 |
| source_size_bytes | passed | 1 | 12714.0 | 12714.0 | 12714.0 | 12714.0 | — | — | 12714.0 | 12714.0 | 12714.0 | 12714 |
| loc | passed | 1 | 570.0 | 570.0 | 570.0 | 570.0 | — | — | 570.0 | 570.0 | 570.0 | 570 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 158.3654 | 158.3654 | 158.3654 | 158.3654 | 158.3654 | 158.3654 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 37.2197 | 37.2197 | 37.2197 | 37.2197 | 37.2197 | 37.2197 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 24.0698 | 24.133 | 24.2987 | 24.65318 | 24.77134 | 24.865868 | 0.2289 | 2.868925 | 0.308886 | 23.217294 | 24.932506 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 20283.155823 | 20953.738418 | 21624.321012 | 22026.670569 | 22160.787088 | 22268.080303 | 1341.16519 | 9.051817 | 1341.165189 | 3912.618935 | 37994.8579 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 6.019531 | 6.03125 | 6.058594 | 6.075 | 6.080469 | 6.084844 | 0.039063 | 0.663577 | 0.023147 | 5.942075 | 6.141259 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 2681856.0 | 2681856.0 | 2681856.0 | 2681856.0 | 2681856.0 | 2681856.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 12714.0 | 12714.0 | 12714.0 | 12714.0 | 12714.0 | 12714.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 570.0 | 570.0 | 570.0 | 570.0 | 570.0 | 570.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 37.2197, 24.2987, 22.9835, 24.0698, 24.133

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 37.22 | passed | 0 | — |
| 2 | simple | warm_sample_1 | 24.30 | passed | 0 | — |
| 3 | simple | warm_sample_2 | 22.98 | passed | 0 | — |
| 4 | simple | warm_sample_3 | 24.07 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 24.13 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 24.13 | 23.22 | 24.93 | 24.77 | 22.98 | 24.89 | — | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 24.98 | 23.04 | 30.27 | 29.84 | 24.23 | 29.84 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 25.51 | 22.81 | 28.53 | 28.41 | 22.95 | 28.76 | — | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 33.83 | 30.53 | 6.0 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 33.18 | 3,287.1 | 6.0 | 2/2 | 0.000 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 47.92 | 20,953.7 | 6.1 | 2/2 | 0.000 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 26.19 | 3,822.2 | — | 2/2 | — | 1.7763568394e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 24.77 | 4,038.5 | — | 2/2 | — | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 23.54 | 2,128.4 | — | 2/2 | — | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 24.74 | 2,025.5 | — | 2/2 | — | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 27.80 | 35.97 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 39.86 | 25.09 | 1/1 | 100.0% | 6.0 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 6.0 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 6.007812/6.007812/6.007812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 1.18530185667e-15 · mean rel 2.87370690498e-17 · RMSE 6.47736183045e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 42.75 | 2,339.0 | 100/100 | 100.0% | 6.0 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 23.61 | 4,235.1 | 100/100 | 100.0% | — | — | — | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 6.0 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 6.03125/6.03125/6.03125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.64866790125e-16 · mean rel 2.66125116869e-17 · RMSE 1.9311167374e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.99 | 19,612.6 | 1000/1000 | 100.0% | 6.1 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 44.85 | 22,294.9 | 1000/1000 | 100.0% | 6.1 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 6.1 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 6.078125/6.085938/6.082031 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.7763568394e-15 · max rel 2.11877655631e-15 · mean abs 1.42281339751e-16 · mean rel 1.72932142213e-16 · RMSE 3.29048288638e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 27.02 | 3,700.6 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.7763568394e-15 | 2.11877655631e-15 |  |
| 2 | passed | 25.36 | 3,943.8 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.7763568394e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.16687517824e-15 · mean rel 5.93497863786e-17 · RMSE 1.85576858949e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 25.21 | 3,966.3 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 24.33 | 4,110.7 | 100/100 | 100.0% | — | — | — | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.56792697572e-17 · RMSE 1.12637949713e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 22.50 | 2,221.9 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 24.57 | 2,035.0 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 25.93 | 1,928.4 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |
| 2 | passed | 23.56 | 2,122.6 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.85576858949e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 12.4 KiB · 570 non-empty/non-comment-ish lines · 19 comment-ish lines · 42 blank lines · 631 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.go | 12686 | 568 | 19 | 41 | 628 | d9e6059465478919… |
| go.mod | 28 | 2 | 0 | 1 | 3 | 3fc2b8fc7c163e0a… |


- Artifact: `calc.exe` · 2.6 MiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 2681856 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
