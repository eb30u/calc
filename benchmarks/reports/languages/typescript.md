# TypeScript (`typescript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node calc.ts`
- **Run flags:** ["calc.ts"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** node
- **Compiler/runtime metadata:** node (runtime, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| node | v24.13.0 | passed | D:\Polycalc\.tools\portable\nodejs\node.EXE --version |  |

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
| Working directory | implementations/typescript |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 80.56 | ms | 80.5555 | — | — | 80.5555 | 80.5555 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 69.06 | ms | 69.0554 | 64.218081 | 75.030639 | 74.81556 | 75.285192 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 62.50 | ms | 62.5 | 28.680747 | 121.319253 | 125.0 | 137.5 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 31.25 | ms | 31.25 | 8.076927 | 66.923073 | 68.75 | 76.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 31.25 | ms | 31.25 | 15.379457 | 59.620543 | 59.375 | 61.875 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 11,685.3 | expr/s | 11685.257993 | 4105.108889 | 19265.407098 | 12222.171599 | 12269.897253 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 50.9 | MB | 52.027344 | 49.712515 | 53.019628 | 52.934375 | 52.94 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 52.941406 MB (mixed_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 13.0 KiB | bytes | 13293.0 | — | — | 13293.0 | 13293.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.ts |
| Source LOC (lines) | passed | 518 | lines | 518.0 | — | — | 518.0 | 518.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 80.5555 | 80.5555 | 80.5555 | 80.5555 | — | — | 80.5555 | 80.5555 | 80.5555 | 80.5555 |
| warm_e2e_ms | passed | 5 | 69.62436 | 69.0554 | 64.6991 | 75.4026 | 4.35406 | 18.957835 | 69.0554 | 74.81556 | 75.285192 | 64.6991, 66.4973, 72.4674, 75.4026, 69.0554 |
| cpu_time_ms | passed | 5 | 75.0 | 62.5 | 46.875 | 140.625 | 37.304176 | 1391.601562 | 62.5 | 125.0 | 137.5 | 140.625, 62.5, 46.875, 62.5, 62.5 |
| cpu_user_ms | passed | 5 | 37.5 | 31.25 | 15.625 | 78.125 | 23.696486 | 561.523438 | 31.25 | 68.75 | 76.25 | 78.125, 31.25, 31.25, 31.25, 15.625 |
| cpu_system_ms | passed | 5 | 37.5 | 31.25 | 15.625 | 62.5 | 17.815241 | 317.382812 | 31.25 | 59.375 | 61.875 | 62.5, 31.25, 15.625, 31.25, 46.875 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 11685.257993 | 11685.257993 | 11088.687321 | 12281.828666 | 843.678336 | 711793.134574 | 11685.257993 | 12222.171599 | 12269.897253 | 12281.828666, 11088.687321 |
| peak_memory_mb | passed | 7 | 51.366072 | 52.027344 | 47.867188 | 52.941406 | 1.787927 | 3.196684 | 52.027344 | 52.934375 | 52.94 | 50.59375, 52.941406, 50.9375, 52.917969, 52.027344, 52.277344, 47.867188 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 13293.0 | 13293.0 | 13293.0 | 13293.0 | — | — | 13293.0 | 13293.0 | 13293.0 | 13293 |
| loc | passed | 1 | 518.0 | 518.0 | 518.0 | 518.0 | — | — | 518.0 | 518.0 | 518.0 | 518 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 80.5555 | 80.5555 | 80.5555 | 80.5555 | 80.5555 | 80.5555 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 66.4973 | 69.0554 | 72.4674 | 74.22852 | 74.81556 | 75.285192 | 5.9701 | 6.253644 | 1.947195 | 64.218081 | 75.030639 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 62.5 | 62.5 | 62.5 | 109.375 | 125.0 | 137.5 | 0.0 | 49.738902 | 16.682935 | 28.680747 | 121.319253 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 31.25 | 31.25 | 31.25 | 59.375 | 68.75 | 76.25 | 0.0 | 63.190629 | 10.597391 | 8.076927 | 66.923073 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 31.25 | 46.875 | 56.25 | 59.375 | 61.875 | 15.625 | 47.507309 | 7.967218 | 15.379457 | 59.620543 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 11386.972657 | 11685.257993 | 11983.54333 | 12162.514531 | 12222.171599 | 12269.897253 | 596.570672 | 7.220023 | 596.570673 | 4105.108889 | 19265.407098 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 50.765625 | 52.027344 | 52.597656 | 52.927344 | 52.934375 | 52.94 | 1.832031 | 3.480755 | 0.675773 | 49.712515 | 53.019628 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 13293.0 | 13293.0 | 13293.0 | 13293.0 | 13293.0 | 13293.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 518.0 | 518.0 | 518.0 | 518.0 | 518.0 | 518.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| Build time (ms) | build_time_ms | unavailable | no build step (manifest build is null) |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 80.5555, 64.6991, 66.4973, 72.4674, 75.4026

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 80.56 | passed | 0 | 125.0 |
| 2 | simple | warm_sample_1 | 64.70 | passed | 0 | 140.6 |
| 3 | simple | warm_sample_2 | 66.50 | passed | 0 | 62.50 |
| 4 | simple | warm_sample_3 | 72.47 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 75.40 | passed | 0 | 62.50 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 69.06 | 64.22 | 75.03 | 74.82 | 64.70 | 75.40 | 62.50 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 68.93 | 65.39 | 72.99 | 73.25 | 66.50 | 74.30 | 78.12 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 68.20 | 63.61 | 71.18 | 70.27 | 63.40 | 70.35 | 62.50 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 70.45 | 14.20 | 50.6 | 2/2 | 70.31 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 73.53 | 1,367.8 | 52.9 | 2/2 | 54.69 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 85.80 | 11,685.3 | 50.9 | 2/2 | 101.6 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 73.18 | 1,368.7 | 52.9 | 2/2 | 54.69 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 70.62 | 1,416.1 | 52.0 | 2/2 | 39.06 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 69.91 | 715.24 | 52.3 | 2/2 | 39.06 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 70.92 | 706.28 | 47.9 | 2/2 | 62.50 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 71.05 | 14.07 | 1/1 | 100.0% | 50.6 | 31.25 | 43.98311 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 69.85 | 14.32 | 1/1 | 100.0% | 41.2 | 109.4 | 156.587558 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 50.6 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 41.214844/50.59375/45.904297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 79.03 | 1,265.3 | 100/100 | 100.0% | 51.8 | 46.88 | 59.309167 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 68.02 | 1,470.3 | 100/100 | 100.0% | 52.9 | 62.50 | 91.890954 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 52.9 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 51.773438/52.941406/52.357422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.54652738299e-16 · mean rel 2.48920047206e-17 · RMSE 1.88916643792e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 81.42 | 12,281.8 | 1000/1000 | 100.0% | 50.3 | 109.4 | 134.332501 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 90.18 | 11,088.7 | 1000/1000 | 100.0% | 50.9 | 93.75 | 103.956444 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 50.9 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 50.308594/50.9375/50.623047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8383477539e-16 · mean rel 1.86323594215e-16 · RMSE 8.46661575721e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 70.31 | 1,422.2 | 100/100 | 100.0% | 47.3 | 62.50 | 88.888383 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 76.04 | 1,315.1 | 100/100 | 100.0% | 52.9 | 46.88 | 61.645025 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 52.9 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 47.316406/52.917969/50.117188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 70.62 | 1,416.0 | 100/100 | 100.0% | 48.8 | 31.25 | 44.250043 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 70.62 | 1,416.1 | 100/100 | 100.0% | 52.0 | 46.88 | 66.380704 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 52.0 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 48.828125/52.027344/50.427734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 69.82 | 716.12 | 50/50 | 100.0% | 52.3 | 46.88 | 67.136635 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 69.99 | 714.37 | 50/50 | 100.0% | 51.7 | 31.25 | 44.647832 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 52.3 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 51.710938/52.277344/51.994141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 73.97 | 675.96 | 50/50 | 100.0% | 47.4 | 46.88 | 63.371056 | 0 | passed | — | — |  |
| 2 | passed | 67.88 | 736.60 | 50/50 | 100.0% | 47.9 | 78.12 | 115.093489 | 0 | passed | — | — |  |

- **errors_50 memory:** 47.9 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 47.425781/47.867188/47.646484 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 13.0 KiB · 518 non-empty/non-comment-ish lines · 4 comment-ish lines · 58 blank lines · 580 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.ts | 13293 | 518 | 4 | 58 | 580 | f1c4daaa4e318d09… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
