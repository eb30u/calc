# Raku (`raku`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 887.0 | ms | 887.0037 | — | — | 887.0037 | 887.0037 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 865.5 | ms | 865.5223 | 855.023455 | 882.313425 | 882.95204 | 884.842808 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 1,250.0 | ms | 1250.0 | 1221.555489 | 1297.194511 | 1293.75 | 1296.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 1,109.4 | ms | 1109.375 | 941.086113 | 1196.413887 | 1153.125 | 1155.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 140.6 | ms | 140.625 | 32.176901 | 349.073099 | 353.125 | 370.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 391.21 | expr/s | 391.211646 | 325.401078 | 457.022214 | 395.87311 | 396.287462 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 217.3 | MB | 209.960938 | 206.481647 | 214.763889 | 216.151953 | 217.058515 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 217.285156 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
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
| cold_startup_ms | passed | 1 | 887.0037 | 887.0037 | 887.0037 | 887.0037 | — | — | 887.0037 | 887.0037 | 887.0037 | 887.0037 |
| warm_e2e_ms | passed | 5 | 868.66844 | 865.5223 | 857.9701 | 885.3155 | 10.989273 | 120.764119 | 865.5223 | 882.95204 | 884.842808 | 873.4982, 885.3155, 857.9701, 865.5223, 861.0361 |
| cpu_time_ms | passed | 5 | 1259.375 | 1250.0 | 1218.75 | 1296.875 | 30.458732 | 927.734375 | 1250.0 | 1293.75 | 1296.25 | 1281.25, 1296.875, 1250.0, 1250.0, 1218.75 |
| cpu_user_ms | passed | 5 | 1068.75 | 1109.375 | 906.25 | 1156.25 | 102.816774 | 10571.289062 | 1109.375 | 1153.125 | 1155.625 | 906.25, 1031.25, 1109.375, 1140.625, 1156.25 |
| cpu_system_ms | passed | 5 | 190.625 | 140.625 | 62.5 | 375.0 | 127.609481 | 16284.179688 | 140.625 | 353.125 | 370.625 | 375.0, 265.625, 140.625, 109.375, 62.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 391.211646 | 391.211646 | 386.032242 | 396.39105 | 7.324783 | 53.652452 | 391.211646 | 395.87311 | 396.287462 | 396.39105, 386.032242 |
| peak_memory_mb | passed | 7 | 210.622768 | 209.960938 | 203.054688 | 217.285156 | 4.477635 | 20.049211 | 209.960938 | 216.151953 | 217.058515 | 203.054688, 209.574219, 217.285156, 213.507812, 209.960938, 212.578125, 208.398438 |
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
| cold_startup_ms | 887.0037 | 887.0037 | 887.0037 | 887.0037 | 887.0037 | 887.0037 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 861.0361 | 865.5223 | 873.4982 | 880.58858 | 882.95204 | 884.842808 | 12.4621 | 1.265071 | 4.914552 | 855.023455 | 882.313425 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 1250.0 | 1250.0 | 1281.25 | 1290.625 | 1293.75 | 1296.25 | 31.25 | 2.418559 | 13.621559 | 1221.555489 | 1297.194511 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 1031.25 | 1109.375 | 1140.625 | 1150.0 | 1153.125 | 1155.625 | 109.375 | 9.620283 | 45.981059 | 941.086113 | 1196.413887 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 109.375 | 140.625 | 265.625 | 331.25 | 353.125 | 370.625 | 156.25 | 66.942679 | 57.068695 | 32.176901 | 349.073099 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 388.621944 | 391.211646 | 393.801348 | 395.355169 | 395.87311 | 396.287462 | 5.179404 | 1.872333 | 5.179404 | 325.401078 | 457.022214 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 208.986329 | 209.960938 | 213.042969 | 215.01875 | 216.151953 | 217.058515 | 4.05664 | 2.125902 | 1.692387 | 206.481647 | 214.763889 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 887.0037, 873.4982, 885.3155, 857.9701, 865.5223

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 887.0 | passed | 0 | 1,171.9 |
| 2 | simple | warm_sample_1 | 873.5 | passed | 0 | 1,281.2 |
| 3 | simple | warm_sample_2 | 885.3 | passed | 0 | 1,296.9 |
| 4 | simple | warm_sample_3 | 858.0 | passed | 0 | 1,250.0 |
| 5 | simple | warm_sample_4 | 865.5 | passed | 0 | 1,250.0 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 865.5 | 855.0 | 882.3 | 883.0 | 858.0 | 885.3 | 1,250.0 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 857.8 | 840.2 | 897.1 | 896.9 | 844.6 | 899.9 | 1,203.1 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 872.0 | 854.0 | 878.7 | 874.1 | 850.6 | 874.6 | 1,203.1 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 857.2 | 1.17 | 203.1 | 2/2 | 1,195.3 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 1,201.0 | 83.32 | 209.6 | 2/2 | 1,273.4 | 7.1054273576e-15 | 8.11472643567e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 2,556.6 | 391.21 | 217.3 | 2/2 | 1,679.7 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 1,127.1 | 88.74 | 213.5 | 2/2 | 1,289.1 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 1,094.9 | 91.45 | 210.0 | 2/2 | 1,359.4 | 1.70530256582e-13 | 7.47939721853e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 1,005.6 | 49.74 | 212.6 | 2/2 | 1,265.6 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 936.7 | 53.46 | 208.4 | 2/2 | 1,195.3 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 861.7 | 1.16 | 1/1 | 100.0% | 203.1 | 1,156.2 | 134.178818 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 852.8 | 1.17 | 1/1 | 100.0% | 200.8 | 1,234.4 | 144.748707 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 203.1 MB · status `passed` · polls 34 · repeats 2 · repeat min/max/mean 200.847656/203.054688/201.951172 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 8.11472643567e-16 · mean abs 3.63459262687e-16 · mean rel 3.67074847161e-17 · RMSE 1.26794155972e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,171.1 | 85.39 | 100/100 | 100.0% | 209.6 | 1,312.5 | 112.070702 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |
| 2 | passed | 1,230.8 | 81.25 | 100/100 | 100.0% | 208.9 | 1,234.4 | 100.287186 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |

- **mixed_100 memory:** 209.6 MB · status `passed` · polls 47 · repeats 2 · repeat min/max/mean 208.867188/209.574219/209.220704 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.65121794476e-16 · mean rel 3.99682783436e-17 · RMSE 1.82554569538e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 2,522.8 | 396.39 | 1000/1000 | 100.0% | 217.3 | 1,609.4 | 63.794185 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 2,590.5 | 386.03 | 1000/1000 | 100.0% | 216.3 | 1,750.0 | 67.555642 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 217.3 MB · status `passed` · polls 100 · repeats 2 · repeat min/max/mean 216.296875/217.285156/216.791016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.52748530701e-16 · mean rel 2.02189454799e-16 · RMSE 8.47225521957e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,111.8 | 89.94 | 100/100 | 100.0% | 213.5 | 1,296.9 | 116.643638 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 1,142.3 | 87.54 | 100/100 | 100.0% | 209.1 | 1,281.2 | 112.165204 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 213.5 MB · status `passed` · polls 44 · repeats 2 · repeat min/max/mean 209.148438/213.507812/211.328125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 7.47939721853e-16 · mean abs 4.36898781042e-15 · mean rel 7.06570702695e-17 · RMSE 2.05744517004e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,133.7 | 88.21 | 100/100 | 100.0% | 210.0 | 1,421.9 | 125.422434 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |
| 2 | passed | 1,056.1 | 94.69 | 100/100 | 100.0% | 209.2 | 1,296.9 | 122.79612 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |

- **nested_100 memory:** 210.0 MB · status `passed` · polls 42 · repeats 2 · repeat min/max/mean 209.175781/209.960938/209.568359 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.41261667667e-16 · mean rel 4.17175827079e-17 · RMSE 1.12604431841e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 989.6 | 50.52 | 50/50 | 100.0% | 207.7 | 1,218.8 | 123.149797 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 1,021.5 | 48.95 | 50/50 | 100.0% | 212.6 | 1,312.5 | 128.493204 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 212.6 MB · status `passed` · polls 39 · repeats 2 · repeat min/max/mean 207.730469/212.578125/210.154297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 973.8 | 51.35 | 50/50 | 100.0% | 207.0 | 1,218.8 | 125.158496 | 0 | passed | — | — |  |
| 2 | passed | 899.6 | 55.58 | 50/50 | 100.0% | 208.4 | 1,171.9 | 130.263333 | 0 | passed | — | — |  |

- **errors_50 memory:** 208.4 MB · status `passed` · polls 36 · repeats 2 · repeat min/max/mean 206.972656/208.398438/207.685547 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
