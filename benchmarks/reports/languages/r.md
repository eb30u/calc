# R (`r`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `Rscript --vanilla calc.R`
- **Run flags:** ["--vanilla", "calc.R"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** Rscript
- **Compiler/runtime metadata:** Rscript (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| Rscript | Rscript (R) version 4.6.2 (2026-10-29) | passed | C:\R\bin\Rscript.EXE --version |  |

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
| Working directory | implementations/r |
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
| Cold startup (ms) | passed | 270.0 | ms | 269.983 | — | — | 269.983 | 269.983 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 253.3 | ms | 253.2589 | 249.801748 | 255.404812 | 254.81102 | 254.970524 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 203.1 | ms | 203.125 | 174.754457 | 218.995543 | 215.625 | 218.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 156.2 | ms | 156.25 | 122.056431 | 196.693569 | 196.875 | 201.875 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 46.88 | ms | 46.875 | -0.319511 | 75.319511 | 71.875 | 76.875 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 2,039.5 | expr/s | 2039.518572 | 1116.205351 | 2962.831794 | 2104.918266 | 2110.731572 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 93.4 | MB | 92.796875 | 92.409159 | 93.16785 | 93.355469 | 93.430469 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 93.449219 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 11.0 KiB | bytes | 11254.0 | — | — | 11254.0 | 11254.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.R |
| Source LOC (lines) | passed | 383 | lines | 383.0 | — | — | 383.0 | 383.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 269.983 | 269.983 | 269.983 | 269.983 | — | — | 269.983 | 269.983 | 269.983 | 269.983 |
| warm_e2e_ms | passed | 5 | 252.60328 | 253.2589 | 249.3308 | 255.0104 | 2.256272 | 5.090766 | 253.2589 | 254.81102 | 254.970524 | 255.0104, 254.0135, 249.3308, 253.2589, 251.4028 |
| cpu_time_ms | passed | 5 | 196.875 | 203.125 | 171.875 | 218.75 | 17.815241 | 317.382812 | 203.125 | 215.625 | 218.125 | 218.75, 187.5, 171.875, 203.125, 203.125 |
| cpu_user_ms | passed | 5 | 159.375 | 156.25 | 125.0 | 203.125 | 30.055288 | 903.320312 | 156.25 | 196.875 | 201.875 | 203.125, 140.625, 171.875, 125.0, 156.25 |
| cpu_system_ms | passed | 5 | 37.5 | 46.875 | 0.0 | 78.125 | 30.458732 | 927.734375 | 46.875 | 71.875 | 76.875 | 15.625, 46.875, 0.0, 78.125, 46.875 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 2039.518572 | 2039.518572 | 1966.852246 | 2112.184899 | 102.765704 | 10560.790014 | 2039.518572 | 2104.918266 | 2110.731572 | 2112.184899, 1966.852246 |
| peak_memory_mb | passed | 7 | 92.788505 | 92.796875 | 92.308594 | 93.449219 | 0.410171 | 0.168241 | 92.796875 | 93.355469 | 93.430469 | 93.136719, 92.859375, 93.449219, 92.609375, 92.796875, 92.359375, 92.308594 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 11254.0 | 11254.0 | 11254.0 | 11254.0 | — | — | 11254.0 | 11254.0 | 11254.0 | 11254 |
| loc | passed | 1 | 383.0 | 383.0 | 383.0 | 383.0 | — | — | 383.0 | 383.0 | 383.0 | 383 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 269.983 | 269.983 | 269.983 | 269.983 | 269.983 | 269.983 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 251.4028 | 253.2589 | 254.0135 | 254.61164 | 254.81102 | 254.970524 | 2.6107 | 0.893208 | 1.009036 | 249.801748 | 255.404812 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 187.5 | 203.125 | 203.125 | 212.5 | 215.625 | 218.125 | 15.625 | 9.049011 | 7.967218 | 174.754457 | 218.995543 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 140.625 | 156.25 | 171.875 | 190.625 | 196.875 | 201.875 | 31.25 | 18.85822 | 13.441133 | 122.056431 | 196.693569 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 46.875 | 46.875 | 65.625 | 71.875 | 76.875 | 31.25 | 81.223286 | 13.621559 | -0.319511 | 75.319511 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 2003.185409 | 2039.518572 | 2075.851736 | 2097.651634 | 2104.918266 | 2110.731572 | 72.666327 | 5.038724 | 72.666326 | 1116.205351 | 2962.831794 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 92.484375 | 92.796875 | 92.998047 | 93.261719 | 93.355469 | 93.430469 | 0.513672 | 0.44205 | 0.15503 | 92.409159 | 93.16785 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 11254.0 | 11254.0 | 11254.0 | 11254.0 | 11254.0 | 11254.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 383.0 | 383.0 | 383.0 | 383.0 | 383.0 | 383.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 269.983, 255.0104, 254.0135, 249.3308, 253.2589

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 270.0 | passed | 0 | 171.9 |
| 2 | simple | warm_sample_1 | 255.0 | passed | 0 | 218.8 |
| 3 | simple | warm_sample_2 | 254.0 | passed | 0 | 187.5 |
| 4 | simple | warm_sample_3 | 249.3 | passed | 0 | 171.9 |
| 5 | simple | warm_sample_4 | 253.3 | passed | 0 | 203.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 253.3 | 249.8 | 255.4 | 254.8 | 249.3 | 255.0 | 203.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 274.1 | 261.1 | 281.6 | 278.1 | 258.0 | 278.2 | 203.1 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 241.5 | 239.4 | 243.7 | 243.5 | 239.4 | 243.8 | 187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 271.8 | 3.68 | 93.1 | 2/2 | 187.5 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 301.9 | 331.26 | 92.9 | 2/2 | 226.6 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 490.9 | 2,039.5 | 93.4 | 2/2 | 437.5 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 307.5 | 325.18 | 92.6 | 2/2 | 203.1 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 304.8 | 328.18 | 92.8 | 2/2 | 210.9 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 289.0 | 173.08 | 92.4 | 2/2 | 195.3 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 290.9 | 171.91 | 92.3 | 2/2 | 218.8 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 272.9 | 3.66 | 1/1 | 100.0% | 93.1 | 218.8 | 80.170317 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 270.7 | 3.69 | 1/1 | 100.0% | 91.9 | 156.2 | 57.727058 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 93.1 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 91.859375/93.136719/92.498047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.09966546558e-16 · mean rel 2.93184541395e-17 · RMSE 5.82116162833e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 300.1 | 333.24 | 100/100 | 100.0% | 92.9 | 203.1 | 67.688591 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 303.7 | 329.28 | 100/100 | 100.0% | 91.9 | 250.0 | 82.31973 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 92.9 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 91.945312/92.859375/92.402344 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.62507558109e-16 · mean rel 2.66868172872e-17 · RMSE 1.8843482367e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 473.4 | 2,112.2 | 1000/1000 | 100.0% | 93.4 | 437.5 | 92.408089 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 508.4 | 1,966.9 | 1000/1000 | 100.0% | 93.3 | 437.5 | 86.049786 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 93.4 MB · status `passed` · polls 14 · repeats 2 · repeat min/max/mean 93.347656/93.449219/93.398438 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.84111926693e-16 · mean rel 1.87790865063e-16 · RMSE 8.46820675157e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 310.3 | 322.29 | 100/100 | 100.0% | 92.6 | 203.1 | 65.465802 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 304.8 | 328.06 | 100/100 | 100.0% | 92.5 | 203.1 | 66.638147 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 92.6 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 92.519531/92.609375/92.564453 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 308.3 | 324.41 | 100/100 | 100.0% | 92.4 | 218.8 | 70.964412 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 301.2 | 331.95 | 100/100 | 100.0% | 92.8 | 203.1 | 67.427789 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 92.8 MB · status `passed` · polls 9 · repeats 2 · repeat min/max/mean 92.410156/92.796875/92.603516 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037103893e-16 · mean rel 4.72685764951e-17 · RMSE 1.12616060521e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 294.3 | 169.88 | 50/50 | 100.0% | 91.7 | 187.5 | 63.704201 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 283.6 | 176.29 | 50/50 | 100.0% | 92.4 | 203.1 | 71.617629 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 92.4 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 91.722656/92.359375/92.041016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 291.3 | 171.63 | 50/50 | 100.0% | 92.3 | 203.1 | 69.724128 | 0 | passed | — | — |  |
| 2 | passed | 290.4 | 172.19 | 50/50 | 100.0% | 92.1 | 234.4 | 80.713704 | 0 | passed | — | — |  |

- **errors_50 memory:** 92.3 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 92.089844/92.308594/92.199219 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 11.0 KiB · 383 non-empty/non-comment-ish lines · 21 comment-ish lines · 45 blank lines · 449 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.R | 11254 | 383 | 21 | 45 | 449 | f502077fa4b080f8… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
