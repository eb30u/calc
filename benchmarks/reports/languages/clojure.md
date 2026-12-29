# Clojure (`clojure`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `bb calc.clj`
- **Run flags:** ["calc.clj"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** bb
- **Compiler/runtime metadata:** babashka (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** Babashka is a Clojure dialect/runtime; see registry/POLICY.md

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| bb | babashka v1.13.233 | passed | C:\Users\LENOVO\AppData\Local\Microsoft\WinGet\Links\bb.EXE --version |  |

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
| Working directory | implementations/clojure |
| Concurrency | sequential (single benchmark process at a time) |
| Clock | time.perf_counter (monotonic high-resolution) |
| Memory sampling | psutil process-tree RSS every ~5 ms during batch repeats |
| CPU sampling | psutil process-tree cpu_times (user+system) every ~5 ms during all runs; lower bound |
| Statistics | {"ci95_method": "t-distribution df=n-1 (two-sided 95%) for 2<=n<=31; 1.96 normal approximation for n>31; null for n=1", "percentile_method": "linear interpolation between closest ranks"} |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

## Environment

| Field | Value |
| --- | --- |
| Run timestamp (UTC) | 2026-12-29T14:06:20Z |
| Mode | dev |
| Engine / schema / workloads | 1.1.0 / 1.0.0 / workloads.v1 |
| Git commit | 4d80db85a71ac2cfede7ce4966b8089da8a147f5 |
| Git branch | main |
| Platform | Windows-11-10.0.26300-SP0 |
| OS build | 10.0.26300 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| CPU logical / physical | 24 / 16 |
| CPU freq current / max (MHz) | 2200.0 / 2200.0 |
| Total / available RAM (GB) | 15.8 / 6.43 |
| Swap total / used (GB) | 24.0 / 6.32 |
| Disk free / total (GB) | 6.96 / 400.28 (C:\) |
| Locale / timezone | Persian_Iran.1252 / Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Python / psutil | 3.14.2 / 7.2.2 |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

## Metrics

| Metric | Status | Value | Unit | p50 | CI95 low | CI95 high | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 50.16 | ms | 50.1647 | — | — | 50.1647 | 50.1647 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 35.47 | ms | 35.4705 | 34.87082 | 36.00978 | 35.94952 | 35.993184 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | unavailable | — | ms | — | — | — | — | — | — | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | unavailable | — | ms | — | — | — | — | — | — | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | unavailable | — | ms | — | — | — | — | — | — | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 13,373.7 | expr/s | 13373.702476 | -10237.205489 | 36984.61044 | 15046.099356 | 15194.756857 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 29.2 | MB | 24.21875 | 17.855445 | 33.342472 | 28.673047 | 29.068985 | 3 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 29.167969 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 14.0 KiB | bytes | 14343.0 | — | — | 14343.0 | 14343.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.clj |
| Source LOC (lines) | passed | 367 | lines | 367.0 | — | — | 367.0 | 367.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 50.1647 | 50.1647 | 50.1647 | 50.1647 | — | — | 50.1647 | 50.1647 | 50.1647 | 50.1647 |
| warm_e2e_ms | passed | 5 | 35.4403 | 35.4705 | 34.8454 | 36.0041 | 0.458642 | 0.210353 | 35.4705 | 35.94952 | 35.993184 | 35.1503, 36.0041, 35.7312, 35.4705, 34.8454 |
| cpu_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 13373.702476 | 13373.702476 | 11515.483719 | 15231.921232 | 2627.918167 | 6905953.894017 | 13373.702476 | 15046.099356 | 15194.756857 | 11515.483719, 15231.921232 |
| peak_memory_mb | passed | 3 | 25.598958 | 24.21875 | 23.410156 | 29.167969 | 3.117184 | 9.716834 | 24.21875 | 28.673047 | 29.068985 | 24.21875, 29.167969, 23.410156 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 14343.0 | 14343.0 | 14343.0 | 14343.0 | — | — | 14343.0 | 14343.0 | 14343.0 | 14343 |
| loc | passed | 1 | 367.0 | 367.0 | 367.0 | 367.0 | — | — | 367.0 | 367.0 | 367.0 | 367 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 50.1647 | 50.1647 | 50.1647 | 50.1647 | 50.1647 | 50.1647 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 35.1503 | 35.4705 | 35.7312 | 35.89494 | 35.94952 | 35.993184 | 0.5809 | 1.294127 | 0.205111 | 34.87082 | 36.00978 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 12444.593097 | 13373.702476 | 14302.811854 | 14860.277481 | 15046.099356 | 15194.756857 | 1858.218757 | 19.649893 | 1858.218757 | -10237.205489 | 36984.61044 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 23.814453 | 24.21875 | 26.693359 | 28.178125 | 28.673047 | 29.068985 | 2.878906 | 12.176994 | 1.799707 | 17.855445 | 33.342472 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 14343.0 | 14343.0 | 14343.0 | 14343.0 | 14343.0 | 14343.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 367.0 | 367.0 | 367.0 | 367.0 | 367.0 | 367.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| Build time (ms) | build_time_ms | unavailable | no build step (manifest build is null) |
| CPU time, total (ms) | cpu_time_ms | unavailable | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | cpu_user_ms | unavailable | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | cpu_system_ms | unavailable | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 50.1647, 35.1503, 36.0041, 35.7312, 35.4705

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 50.16 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 35.15 | passed | 0 | — |
| 3 | simple | warm_sample_2 | 36.00 | passed | 0 | — |
| 4 | simple | warm_sample_3 | 35.73 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 35.47 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 35.47 | 34.87 | 36.01 | 35.95 | 34.85 | 36.00 | — | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 44.00 | 41.84 | 45.77 | 45.04 | 41.14 | 45.07 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 35.03 | 34.70 | 35.54 | 35.55 | 34.72 | 35.64 | — | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 36.13 | 27.68 | — | 2/2 | — | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 51.90 | 1,939.5 | 24.2 | 2/2 | 54.69 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 76.25 | 13,373.7 | 29.2 | 2/2 | 39.06 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 47.20 | 2,129.8 | — | 2/2 | 39.06 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 46.99 | 2,128.3 | — | 2/2 | 31.25 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 49.17 | 1,087.7 | 23.4 | 2/2 | 15.62 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 45.86 | 1,090.3 | — | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 35.89 | 27.86 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 36.36 | 27.50 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.0552565446e-16 · mean rel 2.9458963303e-17 · RMSE 5.82065342091e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 56.12 | 1,781.8 | 100/100 | 100.0% | 24.2 | 31.25 | 55.681768 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 47.68 | 2,097.1 | 100/100 | 100.0% | — | 78.12 | 163.839024 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 24.2 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 24.21875/24.21875/24.21875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.41302306427e-16 · mean rel 2.40254560897e-17 · RMSE 1.82808106456e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 86.84 | 11,515.5 | 1000/1000 | 100.0% | 26.1 | 31.25 | 35.985887 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 65.65 | 15,231.9 | 1000/1000 | 100.0% | 29.2 | 46.88 | 71.399631 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 29.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 26.097656/29.167969/27.632812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.18331616938e-16 · mean rel 1.88484134841e-16 · RMSE 7.71957406969e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.58 | 1,976.9 | 100/100 | 100.0% | — | 62.50 | 123.556612 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 43.81 | 2,282.6 | 100/100 | 100.0% | — | 15.62 | 35.666187 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 47.12 | 2,122.2 | 100/100 | 100.0% | — | 15.62 | 33.159102 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 46.85 | 2,134.3 | 100/100 | 100.0% | — | 46.88 | 100.047169 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 36.63 | 1,365.1 | 50/50 | 100.0% | — | — | — | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 61.71 | 810.28 | 50/50 | 100.0% | 23.4 | 15.62 | 25.321399 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 23.4 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 23.410156/23.410156/23.410156 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 46.45 | 1,076.3 | 50/50 | 100.0% | — | 15.62 | 33.635135 | 0 | passed | — | — |  |
| 2 | passed | 45.28 | 1,104.4 | 50/50 | 100.0% | — | 15.62 | 34.511091 | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.8283600292e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 14.0 KiB · 367 non-empty/non-comment-ish lines · 1 comment-ish lines · 55 blank lines · 423 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.clj | 14343 | 367 | 1 | 55 | 423 | 199fcd2ff5925932… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
