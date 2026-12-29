# Raku (`raku`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `raku calc.raku`
- **Run flags:** ["calc.raku"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** raku
- **Compiler/runtime metadata:** rakudo (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| raku | Welcome to Rakudo™ Star v2026.11. | passed | C:\rakudo\bin\raku.EXE --version |  |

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
| Working directory | implementations/raku |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 892.6 | ms | 892.5551 | — | — | 892.5551 | 892.5551 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 883.4 | ms | 883.3506 | 849.770607 | 904.705793 | 898.57042 | 899.834564 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 1,281.2 | ms | 1281.25 | 1194.278853 | 1311.971147 | 1293.75 | 1296.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 1,125.0 | ms | 1125.0 | 1079.246173 | 1220.753827 | 1215.625 | 1218.125 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 93.75 | ms | 93.75 | 52.533382 | 153.716618 | 156.25 | 168.75 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 487.86 | expr/s | 487.858249 | 356.628205 | 619.088294 | 497.153475 | 497.979717 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 220.7 | MB | 210.039062 | 207.741987 | 216.304887 | 219.066406 | 220.369531 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 220.695312 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 16.0 KiB | bytes | 16398.0 | — | — | 16398.0 | 16398.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.raku |
| Source LOC (lines) | passed | 510 | lines | 510.0 | — | — | 510.0 | 510.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 892.5551 | 892.5551 | 892.5551 | 892.5551 | — | — | 892.5551 | 892.5551 | 892.5551 | 892.5551 |
| warm_e2e_ms | passed | 5 | 877.2382 | 883.3506 | 845.2156 | 900.1506 | 22.121599 | 489.365135 | 883.3506 | 898.57042 | 899.834564 | 892.2497, 883.3506, 900.1506, 865.2245, 845.2156 |
| cpu_time_ms | passed | 5 | 1253.125 | 1281.25 | 1187.5 | 1296.875 | 47.392972 | 2246.09375 | 1281.25 | 1293.75 | 1296.25 | 1281.25, 1296.875, 1281.25, 1187.5, 1218.75 |
| cpu_user_ms | passed | 5 | 1150.0 | 1125.0 | 1093.75 | 1218.75 | 56.98307 | 3247.070312 | 1125.0 | 1215.625 | 1218.125 | 1218.75, 1203.125, 1109.375, 1093.75, 1125.0 |
| cpu_system_ms | passed | 5 | 103.125 | 93.75 | 62.5 | 171.875 | 40.745015 | 1660.15625 | 93.75 | 156.25 | 168.75 | 62.5, 93.75, 171.875, 93.75, 93.75 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 487.858249 | 487.858249 | 477.530221 | 498.186278 | 14.606038 | 213.336345 | 487.858249 | 497.153475 | 497.979717 | 477.530221, 498.186278 |
| peak_memory_mb | passed | 7 | 212.023437 | 210.039062 | 207.644531 | 220.695312 | 4.629367 | 21.431034 | 210.039062 | 219.066406 | 220.369531 | 207.644531, 210.039062, 220.695312, 209.230469, 212.664062, 215.265625, 208.625 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | — | — | 16398.0 | 16398.0 | 16398.0 | 16398 |
| loc | passed | 1 | 510.0 | 510.0 | 510.0 | 510.0 | — | — | 510.0 | 510.0 | 510.0 | 510 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 892.5551 | 892.5551 | 892.5551 | 892.5551 | 892.5551 | 892.5551 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 865.2245 | 883.3506 | 892.2497 | 896.99024 | 898.57042 | 899.834564 | 27.0252 | 2.521732 | 9.89308 | 849.770607 | 904.705793 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 1218.75 | 1281.25 | 1281.25 | 1290.625 | 1293.75 | 1296.25 | 62.5 | 3.781983 | 21.194781 | 1194.278853 | 1311.971147 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 1109.375 | 1125.0 | 1203.125 | 1212.5 | 1215.625 | 1218.125 | 93.75 | 4.95505 | 25.483604 | 1079.246173 | 1220.753827 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 93.75 | 93.75 | 93.75 | 140.625 | 156.25 | 168.75 | 0.0 | 39.510318 | 18.221725 | 52.533382 | 153.716618 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 482.694235 | 487.858249 | 493.022264 | 496.120672 | 497.153475 | 497.979717 | 10.328028 | 2.99391 | 10.328029 | 356.628205 | 619.088294 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 208.927734 | 210.039062 | 213.964844 | 217.4375 | 219.066406 | 220.369531 | 5.037109 | 2.183422 | 1.749736 | 207.741987 | 216.304887 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 510.0 | 510.0 | 510.0 | 510.0 | 510.0 | 510.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 892.5551, 892.2497, 883.3506, 900.1506, 865.2245

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 892.6 | passed | 0 | 1,203.1 |
| 2 | simple | warm_sample_1 | 892.2 | passed | 0 | 1,281.2 |
| 3 | simple | warm_sample_2 | 883.4 | passed | 0 | 1,296.9 |
| 4 | simple | warm_sample_3 | 900.2 | passed | 0 | 1,281.2 |
| 5 | simple | warm_sample_4 | 865.2 | passed | 0 | 1,187.5 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 883.4 | 849.8 | 904.7 | 898.6 | 845.2 | 900.2 | 1,281.2 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 872.3 | 842.5 | 890.1 | 886.8 | 839.5 | 890.2 | 1,171.9 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 851.9 | 842.1 | 861.9 | 862.2 | 844.0 | 864.2 | 1,171.9 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 847.8 | 1.18 | 207.6 | 2/2 | 1,203.1 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 1,046.8 | 95.54 | 210.0 | 2/2 | 1,312.5 | 7.1054273576e-15 | 8.11472643567e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 2,050.7 | 487.86 | 220.7 | 2/2 | 1,695.3 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 1,014.7 | 98.56 | 209.2 | 2/2 | 1,257.8 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 1,032.8 | 96.99 | 212.7 | 2/2 | 1,312.5 | 1.70530256582e-13 | 7.47939721853e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 975.9 | 51.29 | 215.3 | 2/2 | 1,242.2 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 984.1 | 50.95 | 208.6 | 2/2 | 1,312.5 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 850.9 | 1.18 | 1/1 | 100.0% | 207.6 | 1,234.4 | 145.069579 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 844.8 | 1.18 | 1/1 | 100.0% | 205.1 | 1,171.9 | 138.723227 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 207.6 MB · status `passed` · polls 43 · repeats 2 · repeat min/max/mean 205.132812/207.644531/206.388671 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 8.11472643567e-16 · mean abs 3.63459262687e-16 · mean rel 3.67074847161e-17 · RMSE 1.26794155972e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,055.1 | 94.78 | 100/100 | 100.0% | 210.0 | 1,343.8 | 127.359371 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |
| 2 | passed | 1,038.4 | 96.30 | 100/100 | 100.0% | 208.1 | 1,281.2 | 123.384018 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |

- **mixed_100 memory:** 210.0 MB · status `passed` · polls 49 · repeats 2 · repeat min/max/mean 208.128906/210.039062/209.083984 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.65121794476e-16 · mean rel 3.99682783436e-17 · RMSE 1.82554569538e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 2,094.1 | 477.53 | 1000/1000 | 100.0% | 220.7 | 1,687.5 | 80.583225 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 2,007.3 | 498.19 | 1000/1000 | 100.0% | 216.7 | 1,703.1 | 84.84735 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 220.7 MB · status `passed` · polls 98 · repeats 2 · repeat min/max/mean 216.675781/220.695312/218.685546 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.52748530701e-16 · mean rel 2.02189454799e-16 · RMSE 8.47225521957e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,026.2 | 97.45 | 100/100 | 100.0% | 209.2 | 1,234.4 | 120.284037 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 1,003.3 | 99.67 | 100/100 | 100.0% | 208.7 | 1,281.2 | 127.708428 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 209.2 MB · status `passed` · polls 45 · repeats 2 · repeat min/max/mean 208.699219/209.230469/208.964844 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 7.47939721853e-16 · mean abs 4.36898781042e-15 · mean rel 7.06570702695e-17 · RMSE 2.05744517004e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,075.6 | 92.98 | 100/100 | 100.0% | 212.7 | 1,312.5 | 122.030305 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |
| 2 | passed | 990.0 | 101.01 | 100/100 | 100.0% | 209.9 | 1,312.5 | 132.574392 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |

- **nested_100 memory:** 212.7 MB · status `passed` · polls 48 · repeats 2 · repeat min/max/mean 209.921875/212.664062/211.292969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.41261667667e-16 · mean rel 4.17175827079e-17 · RMSE 1.12604431841e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 944.9 | 52.92 | 50/50 | 100.0% | 215.3 | 1,171.9 | 124.027033 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 1,006.9 | 49.66 | 50/50 | 100.0% | 210.3 | 1,312.5 | 130.354879 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 215.3 MB · status `passed` · polls 40 · repeats 2 · repeat min/max/mean 210.316406/215.265625/212.791016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,035.7 | 48.28 | 50/50 | 100.0% | 208.2 | 1,359.4 | 131.249947 | 0 | passed | — | — |  |
| 2 | passed | 932.4 | 53.62 | 50/50 | 100.0% | 208.6 | 1,265.6 | 135.736554 | 0 | passed | — | — |  |

- **errors_50 memory:** 208.6 MB · status `passed` · polls 40 · repeats 2 · repeat min/max/mean 208.21875/208.625/208.421875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.70530256582e-13 · max rel 9.02071241352e-15 · max RMSE 2.05744517004e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 16.0 KiB · 510 non-empty/non-comment-ish lines · 18 comment-ish lines · 66 blank lines · 594 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.raku | 16398 | 510 | 18 | 66 | 594 | 51e40efebbe5a83f… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
