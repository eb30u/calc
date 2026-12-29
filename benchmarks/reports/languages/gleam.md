# Gleam (`gleam`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node run.mjs`
- **Run flags:** ["run.mjs"]
- **Build command:** `gleam build --target javascript`
- **Build flags:** ["build", "--target", "javascript"]
- **Toolchain:** gleam, node
- **Compiler/runtime metadata:** gleam (compiler, version unpinned)
- **Dependencies:** gleam_stdlib
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| gleam | gleam 1.19.2 | passed | C:\Users\LENOVO\AppData\Local\Microsoft\WinGet\Links\gleam.EXE --version |  |
| node | v24.13.0 | passed | "C:\Program Files\nodejs\node.EXE" --version |  |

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
| Working directory | implementations/gleam |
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
| Build time (ms) | passed | 95.85 | ms | 95.8461 | — | — | 95.8461 | 95.8461 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 82.11 | ms | 82.1064 | — | — | 82.1064 | 82.1064 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 83.10 | ms | 83.1043 | 75.801876 | 88.993124 | 87.03194 | 87.102628 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 19.437843 | 74.312157 | 71.875 | 76.875 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | 1.906421 | 29.343579 | 28.125 | 30.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 31.25 | ms | 31.25 | 0.574326 | 61.925674 | 59.375 | 61.875 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 8,606.5 | expr/s | 8606.542903 | 7415.760259 | 9797.325546 | 8690.887866 | 8698.385196 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 49.6 | MB | 36.132812 | 32.844022 | 44.10129 | 47.443359 | 49.163672 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 49.59375 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 27.8 KiB | bytes | 28442.0 | — | — | 28442.0 | 28442.0 | 1 | sum of 5 source/build file(s) listed in manifest: gleam.toml, manifest.toml, src/calc.gleam, src/calc_ffi.mjs, run.mjs |
| Source LOC (lines) | passed | 948 | lines | 948.0 | — | — | 948.0 | 948.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 95.8461 | 95.8461 | 95.8461 | 95.8461 | — | — | 95.8461 | 95.8461 | 95.8461 | 95.8461 |
| cold_startup_ms | passed | 1 | 82.1064 | 82.1064 | 82.1064 | 82.1064 | — | — | 82.1064 | 82.1064 | 82.1064 | 82.1064 |
| warm_e2e_ms | passed | 5 | 82.3975 | 83.1043 | 74.036 | 87.1203 | 5.311923 | 28.21653 | 83.1043 | 87.03194 | 87.102628 | 81.0484, 87.1203, 74.036, 83.1043, 86.6785 |
| cpu_time_ms | passed | 5 | 46.875 | 46.875 | 15.625 | 78.125 | 22.097087 | 488.28125 | 46.875 | 71.875 | 76.875 | 78.125, 46.875, 15.625, 46.875, 46.875 |
| cpu_user_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 31.25 | 11.048543 | 122.070312 | 15.625 | 28.125 | 30.625 | 15.625, 31.25, 15.625, 15.625, 0.0 |
| cpu_system_ms | passed | 5 | 31.25 | 31.25 | 0.0 | 62.5 | 24.705294 | 610.351562 | 31.25 | 59.375 | 61.875 | 62.5, 15.625, 0.0, 31.25, 46.875 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 8606.542903 | 8606.542903 | 8512.826276 | 8700.259529 | 132.535324 | 17565.612165 | 8606.542903 | 8690.887866 | 8698.385196 | 8512.826276, 8700.259529 |
| peak_memory_mb | passed | 7 | 38.472656 | 36.132812 | 32.394531 | 49.59375 | 6.086024 | 37.039693 | 36.132812 | 47.443359 | 49.163672 | 33.449219, 40.296875, 49.59375, 42.425781, 32.394531, 36.132812, 35.015625 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | — | — | 28442.0 | 28442.0 | 28442.0 | 28442 |
| loc | passed | 1 | 948.0 | 948.0 | 948.0 | 948.0 | — | — | 948.0 | 948.0 | 948.0 | 948 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 95.8461 | 95.8461 | 95.8461 | 95.8461 | 95.8461 | 95.8461 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 82.1064 | 82.1064 | 82.1064 | 82.1064 | 82.1064 | 82.1064 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 81.0484 | 83.1043 | 86.6785 | 86.94358 | 87.03194 | 87.102628 | 5.6301 | 6.446705 | 2.375564 | 75.801876 | 88.993124 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 46.875 | 46.875 | 46.875 | 65.625 | 71.875 | 76.875 | 0.0 | 47.140452 | 9.882118 | 19.437843 | 74.312157 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 0.0 | 70.710678 | 4.941059 | 1.906421 | 29.343579 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 31.25 | 46.875 | 56.25 | 59.375 | 61.875 | 31.25 | 79.056942 | 11.048543 | 0.574326 | 61.925674 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 8559.684589 | 8606.542903 | 8653.401216 | 8681.516204 | 8690.887866 | 8698.385196 | 93.716626 | 1.539937 | 93.716627 | 7415.760259 | 9797.325546 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 34.232422 | 36.132812 | 41.361328 | 45.292969 | 47.443359 | 49.163672 | 7.128906 | 15.819091 | 2.300301 | 32.844022 | 44.10129 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 948.0 | 948.0 | 948.0 | 948.0 | 948.0 | 948.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 82.1064, 81.0484, 87.1203, 74.036, 83.1043

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 82.11 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 81.05 | passed | 0 | 78.12 |
| 3 | simple | warm_sample_2 | 87.12 | passed | 0 | 46.88 |
| 4 | simple | warm_sample_3 | 74.04 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 83.10 | passed | 0 | 46.88 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 83.10 | 75.80 | 88.99 | 87.03 | 74.04 | 87.12 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 78.79 | 72.66 | 89.24 | 90.01 | 75.14 | 92.36 | 31.25 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 90.15 | 78.77 | 111.4 | 110.5 | 82.49 | 111.4 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 99.01 | 10.13 | 33.4 | 2/2 | 54.69 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 100.1 | 1,003.0 | 40.3 | 2/2 | 31.25 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 116.2 | 8,606.5 | 49.6 | 2/2 | 70.31 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 95.71 | 1,048.5 | 42.4 | 2/2 | 31.25 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 92.40 | 1,090.6 | 32.4 | 2/2 | 78.12 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 106.2 | 472.15 | 36.1 | 2/2 | 62.50 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 84.16 | 594.95 | 35.0 | 2/2 | 39.06 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 93.63 | 10.68 | 1/1 | 100.0% | 33.4 | 62.50 | 66.751396 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 104.4 | 9.58 | 1/1 | 100.0% | 31.6 | 46.88 | 44.900242 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 33.4 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 31.578125/33.449219/32.513672 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 106.7 | 937.07 | 100/100 | 100.0% | 40.3 | 15.62 | 14.641734 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 93.56 | 1,068.9 | 100/100 | 100.0% | 30.4 | 46.88 | 50.103467 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 40.3 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 30.394531/40.296875/35.345703 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.54652738299e-16 · mean rel 2.48920047206e-17 · RMSE 1.88916643792e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 117.5 | 8,512.8 | 1000/1000 | 100.0% | 49.6 | 78.12 | 66.506455 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 114.9 | 8,700.3 | 1000/1000 | 100.0% | 46.7 | 62.50 | 54.376622 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 49.6 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 46.722656/49.59375/48.158203 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8383477539e-16 · mean rel 1.86323594215e-16 · RMSE 8.46661575721e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 90.07 | 1,110.2 | 100/100 | 100.0% | 42.4 | 46.88 | 52.042336 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 101.4 | 986.67 | 100/100 | 100.0% | 41.5 | 15.62 | 15.416766 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 42.4 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 41.5/42.425781/41.962891 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 84.30 | 1,186.2 | 100/100 | 100.0% | 32.4 | 109.4 | 129.744805 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 100.5 | 995.05 | 100/100 | 100.0% | 29.2 | 46.88 | 46.642951 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 32.4 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 29.183594/32.394531/30.789062 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 100.2 | 499.19 | 50/50 | 100.0% | 32.6 | 78.12 | 77.999032 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 112.3 | 445.10 | 50/50 | 100.0% | 36.1 | 46.88 | 41.727942 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 36.1 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 32.644531/36.132812/34.388672 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 80.97 | 617.52 | 50/50 | 100.0% | 28.4 | 62.50 | 77.18975 | 0 | passed | — | — |  |
| 2 | passed | 87.35 | 572.38 | 50/50 | 100.0% | 35.0 | 15.62 | 17.88703 | 0 | passed | — | — |  |

- **errors_50 memory:** 35.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 28.414062/35.015625/31.714844 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 27.8 KiB · 948 non-empty/non-comment-ish lines · 59 comment-ish lines · 124 blank lines · 1,131 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| gleam.toml | 188 | 6 | 0 | 1 | 7 | 8773d9f52d47afc2… |
| manifest.toml | 606 | 5 | 7 | 2 | 14 | 3a72b279888c3942… |
| src/calc.gleam | 25431 | 851 | 44 | 92 | 987 | 9fb0e7a9b821c1b4… |
| src/calc_ffi.mjs | 1951 | 84 | 5 | 27 | 116 | 12b64e5d8ff1987b… |
| run.mjs | 266 | 2 | 3 | 2 | 7 | c9a3c15650fd1233… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
