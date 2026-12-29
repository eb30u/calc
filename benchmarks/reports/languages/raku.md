# Raku (`raku`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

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
| Cold startup (ms) | passed | 848.7 | ms | 848.7058 | — | — | 848.7058 | 848.7058 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 842.4 | ms | 842.3665 | 828.775438 | 860.155322 | 860.80846 | 864.333292 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 1,203.1 | ms | 1203.125 | 1112.565087 | 1256.184913 | 1240.625 | 1248.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 1,062.5 | ms | 1062.5 | 1014.88837 | 1147.61163 | 1153.125 | 1168.125 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 109.4 | ms | 109.375 | 62.89423 | 143.35577 | 137.5 | 140.0 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 485.41 | expr/s | 485.413775 | 467.910266 | 502.917284 | 486.653575 | 486.76378 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 217.1 | MB | 212.300781 | 208.944473 | 215.870259 | 216.836328 | 217.017266 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 217.0625 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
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
| cold_startup_ms | passed | 1 | 848.7058 | 848.7058 | 848.7058 | 848.7058 | — | — | 848.7058 | 848.7058 | 848.7058 | 848.7058 |
| warm_e2e_ms | passed | 5 | 844.46538 | 842.3665 | 830.7172 | 865.2145 | 12.636222 | 159.674098 | 842.3665 | 860.80846 | 864.333292 | 865.2145, 843.1843, 830.7172, 842.3665, 840.8444 |
| cpu_time_ms | passed | 5 | 1184.375 | 1203.125 | 1093.75 | 1250.0 | 57.833611 | 3344.726562 | 1203.125 | 1240.625 | 1248.125 | 1250.0, 1093.75, 1171.875, 1203.125, 1203.125 |
| cpu_user_ms | passed | 5 | 1081.25 | 1062.5 | 1031.25 | 1171.875 | 53.445723 | 2856.445312 | 1062.5 | 1153.125 | 1168.125 | 1171.875, 1031.25, 1062.5, 1078.125, 1062.5 |
| cpu_system_ms | passed | 5 | 103.125 | 109.375 | 62.5 | 140.625 | 32.40069 | 1049.804688 | 109.375 | 137.5 | 140.0 | 78.125, 62.5, 109.375, 125.0, 140.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 485.413775 | 485.413775 | 484.036219 | 486.791331 | 1.948158 | 3.795321 | 485.413775 | 486.653575 | 486.76378 | 484.036219, 486.791331 |
| peak_memory_mb | passed | 7 | 212.407366 | 212.300781 | 207.628906 | 217.0625 | 3.744292 | 14.019724 | 212.300781 | 216.836328 | 217.017266 | 212.300781, 214.582031, 217.0625, 216.308594, 210.617188, 208.351562, 207.628906 |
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
| cold_startup_ms | 848.7058 | 848.7058 | 848.7058 | 848.7058 | 848.7058 | 848.7058 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 840.8444 | 842.3665 | 843.1843 | 856.40242 | 860.80846 | 864.333292 | 2.3399 | 1.496358 | 5.65109 | 828.775438 | 860.155322 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 1171.875 | 1203.125 | 1203.125 | 1231.25 | 1240.625 | 1248.125 | 31.25 | 4.883049 | 25.863977 | 1112.565087 | 1256.184913 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 1062.5 | 1062.5 | 1078.125 | 1134.375 | 1153.125 | 1168.125 | 15.625 | 4.942957 | 23.901654 | 1014.88837 | 1147.61163 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 78.125 | 109.375 | 125.0 | 134.375 | 137.5 | 140.0 | 46.875 | 31.418851 | 14.490029 | 62.89423 | 143.35577 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 484.724997 | 485.413775 | 486.102553 | 486.51582 | 486.653575 | 486.76378 | 1.377556 | 0.40134 | 1.377556 | 467.910266 | 502.917284 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 209.484375 | 212.300781 | 215.445312 | 216.610156 | 216.836328 | 217.017266 | 5.960938 | 1.762788 | 1.415209 | 208.944473 | 215.870259 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 848.7058, 865.2145, 843.1843, 830.7172, 842.3665

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 848.7 | passed | 0 | 1,171.9 |
| 2 | simple | warm_sample_1 | 865.2 | passed | 0 | 1,250.0 |
| 3 | simple | warm_sample_2 | 843.2 | passed | 0 | 1,093.8 |
| 4 | simple | warm_sample_3 | 830.7 | passed | 0 | 1,171.9 |
| 5 | simple | warm_sample_4 | 842.4 | passed | 0 | 1,203.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 842.4 | 828.8 | 860.2 | 860.8 | 830.7 | 865.2 | 1,203.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 865.8 | 856.4 | 879.7 | 878.7 | 856.2 | 879.6 | 1,234.4 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 866.6 | 795.7 | 998.5 | 1,007.3 | 847.9 | 1,042.5 | 1,187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 942.1 | 1.07 | 212.3 | 2/2 | 1,273.4 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 1,060.8 | 94.31 | 214.6 | 2/2 | 1,320.3 | 7.1054273576e-15 | 8.11472643567e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 2,060.1 | 485.41 | 217.1 | 2/2 | 1,546.9 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 1,061.7 | 94.35 | 216.3 | 2/2 | 1,257.8 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 1,127.0 | 88.74 | 210.6 | 2/2 | 1,296.9 | 1.70530256582e-13 | 7.47939721853e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 936.0 | 53.46 | 208.4 | 2/2 | 1,242.2 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 943.4 | 53.07 | 207.6 | 2/2 | 1,218.8 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,006.3 | 0.99 | 1/1 | 100.0% | 205.2 | 1,359.4 | 135.082737 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 877.8 | 1.14 | 1/1 | 100.0% | 212.3 | 1,187.5 | 135.277471 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 212.3 MB · status `passed` · polls 40 · repeats 2 · repeat min/max/mean 205.195312/212.300781/208.748046 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 8.11472643567e-16 · mean abs 3.63459262687e-16 · mean rel 3.67074847161e-17 · RMSE 1.26794155972e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,081.9 | 92.43 | 100/100 | 100.0% | 213.4 | 1,343.8 | 124.198222 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |
| 2 | passed | 1,039.6 | 96.19 | 100/100 | 100.0% | 214.6 | 1,296.9 | 124.751363 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |

- **mixed_100 memory:** 214.6 MB · status `passed` · polls 41 · repeats 2 · repeat min/max/mean 213.410156/214.582031/213.996094 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.65121794476e-16 · mean rel 3.99682783436e-17 · RMSE 1.82554569538e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 2,066.0 | 484.04 | 1000/1000 | 100.0% | 214.9 | 1,578.1 | 76.386966 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 2,054.3 | 486.79 | 1000/1000 | 100.0% | 217.1 | 1,515.6 | 73.779311 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 217.1 MB · status `passed` · polls 83 · repeats 2 · repeat min/max/mean 214.90625/217.0625/215.984375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.52748530701e-16 · mean rel 2.02189454799e-16 · RMSE 8.47225521957e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,106.4 | 90.39 | 100/100 | 100.0% | 210.5 | 1,265.6 | 114.395849 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 1,017.1 | 98.32 | 100/100 | 100.0% | 216.3 | 1,250.0 | 122.894812 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 216.3 MB · status `passed` · polls 41 · repeats 2 · repeat min/max/mean 210.453125/216.308594/213.380859 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 7.47939721853e-16 · mean abs 4.36898781042e-15 · mean rel 7.06570702695e-17 · RMSE 2.05744517004e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,135.1 | 88.10 | 100/100 | 100.0% | 210.6 | 1,281.2 | 112.874493 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |
| 2 | passed | 1,118.9 | 89.38 | 100/100 | 100.0% | 207.6 | 1,312.5 | 117.307216 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |

- **nested_100 memory:** 210.6 MB · status `passed` · polls 44 · repeats 2 · repeat min/max/mean 207.601562/210.617188/209.109375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.41261667667e-16 · mean rel 4.17175827079e-17 · RMSE 1.12604431841e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 909.4 | 54.98 | 50/50 | 100.0% | 208.2 | 1,250.0 | 137.451951 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 962.6 | 51.94 | 50/50 | 100.0% | 208.4 | 1,234.4 | 128.228408 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 208.4 MB · status `passed` · polls 37 · repeats 2 · repeat min/max/mean 208.191406/208.351562/208.271484 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 978.7 | 51.09 | 50/50 | 100.0% | 207.3 | 1,265.6 | 129.322461 | 0 | passed | — | — |  |
| 2 | passed | 908.2 | 55.06 | 50/50 | 100.0% | 207.6 | 1,171.9 | 129.037618 | 0 | passed | — | — |  |

- **errors_50 memory:** 207.6 MB · status `passed` · polls 38 · repeats 2 · repeat min/max/mean 207.300781/207.628906/207.464844 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
