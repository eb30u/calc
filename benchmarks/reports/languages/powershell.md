# PowerShell (`powershell`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `powershell -NoProfile -ExecutionPolicy Bypass -File calc.ps1`
- **Run flags:** ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "calc.ps1"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** powershell
- **Compiler/runtime metadata:** PowerShell (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| powershell | 5.1.26100.9818 | passed | C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.EXE -NoProfile -Command $PSVersionTable.PSVersion.ToString() |  |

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
| Working directory | implementations/powershell |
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
| Cold startup (ms) | passed | 301.4 | ms | 301.3788 | — | — | 301.3788 | 301.3788 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 271.5 | ms | 271.4581 | 267.381205 | 280.353915 | 279.78004 | 279.993688 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 312.5 | ms | 312.5 | 245.572333 | 360.677667 | 343.75 | 343.75 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 140.6 | ms | 140.625 | 116.863725 | 164.386275 | 165.625 | 170.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 187.5 | ms | 187.5 | 91.746173 | 233.253827 | 215.625 | 218.125 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 778.12 | expr/s | 778.117375 | 699.727614 | 856.507136 | 783.669842 | 784.163395 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 152.7 | MB | 161.921875 | 122.018405 | 188.520657 | 185.863672 | 190.788359 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 192.019531 MB (trig_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 17.3 KiB | bytes | 17763.0 | — | — | 17763.0 | 17763.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.ps1 |
| Source LOC (lines) | passed | 549 | lines | 549.0 | — | — | 549.0 | 549.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 301.3788 | 301.3788 | 301.3788 | 301.3788 | — | — | 301.3788 | 301.3788 | 301.3788 | 301.3788 |
| warm_e2e_ms | passed | 5 | 273.86756 | 271.4581 | 268.0446 | 280.0471 | 5.223922 | 27.289357 | 271.4581 | 279.78004 | 279.993688 | 268.0446, 271.0762, 278.7118, 271.4581, 280.0471 |
| cpu_time_ms | passed | 5 | 303.125 | 312.5 | 234.375 | 343.75 | 46.351241 | 2148.4375 | 312.5 | 343.75 | 343.75 | 343.75, 343.75, 281.25, 234.375, 312.5 |
| cpu_user_ms | passed | 5 | 140.625 | 140.625 | 125.0 | 171.875 | 19.136639 | 366.210938 | 140.625 | 165.625 | 170.625 | 125.0, 140.625, 171.875, 140.625, 125.0 |
| cpu_system_ms | passed | 5 | 162.5 | 187.5 | 93.75 | 218.75 | 56.98307 | 3247.070312 | 187.5 | 215.625 | 218.125 | 218.75, 203.125, 109.375, 93.75, 187.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 778.117375 | 778.117375 | 771.947967 | 784.286783 | 8.72486 | 76.12319 | 778.117375 | 783.669842 | 784.163395 | 771.947967, 784.286783 |
| peak_memory_mb | passed | 7 | 155.269531 | 161.921875 | 78.828125 | 192.019531 | 35.953159 | 1292.629636 | 161.921875 | 185.863672 | 190.788359 | 78.828125, 171.5, 152.679688, 192.019531, 161.921875, 159.519531, 170.417969 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 17763.0 | 17763.0 | 17763.0 | 17763.0 | — | — | 17763.0 | 17763.0 | 17763.0 | 17763 |
| loc | passed | 1 | 549.0 | 549.0 | 549.0 | 549.0 | — | — | 549.0 | 549.0 | 549.0 | 549 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 301.3788 | 301.3788 | 301.3788 | 301.3788 | 301.3788 | 301.3788 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 271.0762 | 271.4581 | 278.7118 | 279.51298 | 279.78004 | 279.993688 | 7.6356 | 1.907463 | 2.336209 | 267.381205 | 280.353915 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 281.25 | 312.5 | 343.75 | 343.75 | 343.75 | 343.75 | 62.5 | 15.291131 | 20.728905 | 245.572333 | 360.677667 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 125.0 | 140.625 | 140.625 | 159.375 | 165.625 | 170.625 | 15.625 | 13.608276 | 8.558165 | 116.863725 | 164.386275 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 109.375 | 187.5 | 203.125 | 212.5 | 215.625 | 218.125 | 93.75 | 35.066505 | 25.483604 | 91.746173 | 233.253827 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 775.032671 | 778.117375 | 781.202079 | 783.052901 | 783.669842 | 784.163395 | 6.169408 | 1.121278 | 6.169408 | 699.727614 | 856.507136 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 156.099609 | 161.921875 | 170.958984 | 179.707812 | 185.863672 | 190.788359 | 14.859375 | 23.155321 | 13.589017 | 122.018405 | 188.520657 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 17763.0 | 17763.0 | 17763.0 | 17763.0 | 17763.0 | 17763.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 549.0 | 549.0 | 549.0 | 549.0 | 549.0 | 549.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 301.3788, 268.0446, 271.0762, 278.7118, 271.4581

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 301.4 | passed | 0 | 312.5 |
| 2 | simple | warm_sample_1 | 268.0 | passed | 0 | 343.8 |
| 3 | simple | warm_sample_2 | 271.1 | passed | 0 | 343.8 |
| 4 | simple | warm_sample_3 | 278.7 | passed | 0 | 281.2 |
| 5 | simple | warm_sample_4 | 271.5 | passed | 0 | 234.4 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 271.5 | 267.4 | 280.4 | 279.8 | 268.0 | 280.0 | 312.5 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 275.6 | 255.7 | 306.2 | 307.0 | 261.1 | 311.1 | 296.9 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 282.2 | 274.2 | 292.1 | 292.6 | 275.8 | 294.7 | 328.1 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 293.2 | 3.43 | 78.8 | 2/2 | 328.1 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 492.9 | 202.91 | 171.5 | 2/2 | 960.9 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 1,285.2 | 778.12 | 152.7 | 2/2 | 1,789.1 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 477.5 | 209.52 | 192.0 | 2/2 | 1,062.5 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 596.3 | 167.85 | 161.9 | 2/2 | 1,117.2 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 382.0 | 131.04 | 159.5 | 2/2 | 796.9 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 423.5 | 118.07 | 170.4 | 2/2 | 882.8 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 316.1 | 3.16 | 1/1 | 100.0% | 78.8 | 375.0 | 118.631918 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 270.2 | 3.70 | 1/1 | 100.0% | 77.4 | 281.2 | 104.075504 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 78.8 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 77.449219/78.828125/78.138672 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.10937991705e-16 · mean rel 3.74331805751e-17 · RMSE 5.82117205009e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 499.0 | 200.41 | 100/100 | 100.0% | 171.5 | 906.2 | 181.622217 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 486.8 | 205.41 | 100/100 | 100.0% | 163.3 | 1,015.6 | 208.619924 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 171.5 MB · status `passed` · polls 19 · repeats 2 · repeat min/max/mean 163.277344/171.5/167.388672 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.68202647191e-16 · mean rel 3.61446513927e-17 · RMSE 1.88575214676e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,295.4 | 771.95 | 1000/1000 | 100.0% | 147.2 | 1,812.5 | 139.915569 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 1,275.0 | 784.29 | 1000/1000 | 100.0% | 152.7 | 1,765.6 | 138.475635 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 152.7 MB · status `passed` · polls 48 · repeats 2 · repeat min/max/mean 147.207031/152.679688/149.943359 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.83834370937e-16 · mean rel 2.03941044605e-16 · RMSE 8.49114617917e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 468.1 | 213.65 | 100/100 | 100.0% | 191.3 | 984.4 | 210.307823 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 486.9 | 205.40 | 100/100 | 100.0% | 192.0 | 1,140.6 | 234.284768 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 192.0 MB · status `passed` · polls 18 · repeats 2 · repeat min/max/mean 191.316406/192.019531/191.667969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 613.5 | 162.99 | 100/100 | 100.0% | 161.5 | 1,156.2 | 188.459636 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 579.0 | 172.72 | 100/100 | 100.0% | 161.9 | 1,078.1 | 186.210259 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 161.9 MB · status `passed` · polls 23 · repeats 2 · repeat min/max/mean 161.5/161.921875/161.710938 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037103893e-16 · mean rel 4.72685764951e-17 · RMSE 1.12616060521e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 393.9 | 126.92 | 50/50 | 100.0% | 159.5 | 796.9 | 202.286424 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 370.0 | 135.15 | 50/50 | 100.0% | 154.9 | 796.9 | 215.388795 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 159.5 MB · status `passed` · polls 14 · repeats 2 · repeat min/max/mean 154.871094/159.519531/157.195312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 426.8 | 117.15 | 50/50 | 100.0% | 166.9 | 890.6 | 208.679473 | 0 | passed | — | — |  |
| 2 | passed | 420.2 | 118.98 | 50/50 | 100.0% | 170.4 | 875.0 | 208.218763 | 0 | passed | — | — |  |

- **errors_50 memory:** 170.4 MB · status `passed` · polls 16 · repeats 2 · repeat min/max/mean 166.945312/170.417969/168.681641 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.8283600292e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 17.3 KiB · 549 non-empty/non-comment-ish lines · 22 comment-ish lines · 46 blank lines · 617 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.ps1 | 17763 | 549 | 22 | 46 | 617 | f7bc26949e176ce6… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
