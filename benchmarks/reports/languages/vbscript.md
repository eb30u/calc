# VBScript (`vbscript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `cscript //nologo //B calc.vbs`
- **Run flags:** ["//nologo", "//B", "calc.vbs"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** cscript
- **Compiler/runtime metadata:** cscript (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| cscript | — | unavailable | — | exit 1: Microsoft (R) Windows Script Host Version 10.0 |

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
| Working directory | implementations/vbscript |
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
| Cold startup (ms) | passed | 67.29 | ms | 67.2887 | — | — | 67.2887 | 67.2887 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 36.45 | ms | 36.4543 | 33.844324 | 40.243716 | 40.5356 | 41.28376 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | 3.823609 | 21.176391 | 15.625 | 15.625 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | -1.251365 | 20.001365 | 15.625 | 15.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 9,670.4 | expr/s | 9670.428326 | 3052.246605 | 16288.610046 | 10139.204303 | 10180.873279 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 13.8 | MB | 12.574219 | 11.96524 | 13.564894 | 13.820703 | 13.823516 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 13.824219 MB (nested_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 26.2 KiB | bytes | 26788.0 | — | — | 26788.0 | 26788.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.vbs |
| Source LOC (lines) | passed | 969 | lines | 969.0 | — | — | 969.0 | 969.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 67.2887 | 67.2887 | 67.2887 | 67.2887 | — | — | 67.2887 | 67.2887 | 67.2887 | 67.2887 |
| warm_e2e_ms | passed | 5 | 37.04402 | 36.4543 | 35.0052 | 41.4708 | 2.576942 | 6.640628 | 36.4543 | 40.5356 | 41.28376 | 35.0052, 41.4708, 36.4543, 35.495, 36.7948 |
| cpu_time_ms | passed | 5 | 12.5 | 15.625 | 0.0 | 15.625 | 6.987712 | 48.828125 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 15.625, 0.0, 15.625 |
| cpu_user_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 15.625, 0.0, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 9.375 | 15.625 | 0.0 | 15.625 | 8.558165 | 73.242188 | 15.625 | 15.625 | 15.625 | 0.0, 15.625, 15.625, 0.0, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 9670.428326 | 9670.428326 | 9149.566128 | 10191.290523 | 736.610384 | 542594.857569 | 9670.428326 | 10139.204303 | 10180.873279 | 10191.290523, 9149.566128 |
| peak_memory_mb | passed | 7 | 12.765067 | 12.574219 | 11.449219 | 13.824219 | 0.864822 | 0.747917 | 12.574219 | 13.820703 | 13.823516 | 12.535156, 11.449219, 13.8125, 12.144531, 13.824219, 13.015625, 12.574219 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 26788.0 | 26788.0 | 26788.0 | 26788.0 | — | — | 26788.0 | 26788.0 | 26788.0 | 26788 |
| loc | passed | 1 | 969.0 | 969.0 | 969.0 | 969.0 | — | — | 969.0 | 969.0 | 969.0 | 969 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 67.2887 | 67.2887 | 67.2887 | 67.2887 | 67.2887 | 67.2887 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 35.495 | 36.4543 | 36.7948 | 39.6004 | 40.5356 | 41.28376 | 1.2998 | 6.956431 | 1.152443 | 33.844324 | 40.243716 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 55.901699 | 3.125 | 3.823609 | 21.176391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 91.287093 | 3.827328 | -1.251365 | 20.001365 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 9409.997227 | 9670.428326 | 9930.859424 | 10087.118083 | 10139.204303 | 10180.873279 | 520.862198 | 7.617143 | 520.862197 | 3052.246605 | 16288.610046 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 12.339844 | 12.574219 | 13.414062 | 13.817188 | 13.820703 | 13.823516 | 1.074219 | 6.77491 | 0.326872 | 11.96524 | 13.564894 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 26788.0 | 26788.0 | 26788.0 | 26788.0 | 26788.0 | 26788.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 969.0 | 969.0 | 969.0 | 969.0 | 969.0 | 969.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 67.2887, 35.0052, 41.4708, 36.4543, 35.495

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 67.29 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 35.01 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 41.47 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 36.45 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 35.49 | passed | 0 | 0.000 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 36.45 | 33.84 | 40.24 | 40.54 | 35.01 | 41.47 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 40.87 | 33.48 | 50.56 | 50.98 | 35.74 | 52.64 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 37.37 | 30.72 | 60.23 | 60.54 | 36.79 | 62.15 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 54.48 | 18.67 | 12.5 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 46.11 | 2,168.9 | 11.4 | 2/2 | 15.62 | 2.84217094304e-13 | 3.71068841692e-15 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 103.7 | 9,670.4 | 13.8 | 2/2 | 54.69 | 3.12638803734e-13 | 8.67376193608e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 45.44 | 2,204.5 | 12.1 | 2/2 | 15.62 | 4.26325641456e-14 | 2.41194357536e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 65.51 | 1,563.4 | 13.8 | 2/2 | 7.81 | 4.54747350886e-13 | 4.44870120262e-15 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 48.48 | 1,032.2 | 13.0 | 2/2 | 15.62 | 4.88498130835e-15 | 3.4542034091e-15 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 46.17 | 1,094.9 | 12.6 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 61.53 | 16.25 | 1/1 | 100.0% | 12.5 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 47.43 | 21.08 | 1/1 | 100.0% | 11.1 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 12.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.109375/12.535156/11.822266 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 2.84217094304e-13 · max rel 3.71068841692e-15 · mean abs 7.2136741025e-15 · mean rel 5.17925680886e-16 · RMSE 3.08294965881e-14 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 46.55 | 2,148.4 | 100/100 | 100.0% | 11.4 | 15.62 | 33.568654 | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |
| 2 | passed | 45.67 | 2,189.5 | 100/100 | 100.0% | 10.9 | 15.62 | 34.210434 | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |

- **mixed_100 memory:** 11.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 10.898438/11.449219/11.173828 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 3.12638803734e-13 · max rel 8.67376193608e-15 · mean abs 3.99005201158e-15 · mean rel 4.05469333868e-16 · RMSE 1.42439416503e-14 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 98.12 | 10,191.3 | 1000/1000 | 100.0% | 13.8 | 62.50 | 63.695566 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |
| 2 | passed | 109.3 | 9,149.6 | 1000/1000 | 100.0% | 13.8 | 46.88 | 42.888591 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |

- **mixed_1000 memory:** 13.8 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 13.8125/13.8125/13.8125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.26325641456e-14 · max rel 2.41194357536e-15 · mean abs 2.32074708088e-15 · mean rel 6.94764616682e-16 · RMSE 6.68572948457e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 47.30 | 2,114.1 | 100/100 | 100.0% | 12.1 | 15.62 | 33.032151 | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |
| 2 | passed | 43.57 | 2,294.9 | 100/100 | 100.0% | 11.8 | 15.62 | 35.858046 | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |

- **trig_100 memory:** 12.1 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 11.847656/12.144531/11.996094 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.54747350886e-13 · max rel 4.44870120262e-15 · mean abs 9.25960697007e-15 · mean rel 7.16472614649e-16 · RMSE 4.72079341098e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 55.43 | 1,804.0 | 100/100 | 100.0% | 13.8 | 15.62 | 28.187639 | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |
| 2 | passed | 75.59 | 1,322.8 | 100/100 | 100.0% | 10.9 | 0.000 | 0.0 | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |

- **nested_100 memory:** 13.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 10.894531/13.824219/12.359375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.88498130835e-15 · max rel 3.4542034091e-15 · mean abs 8.30234982231e-16 · mean rel 4.96617784809e-16 · RMSE 1.73777982542e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 47.11 | 1,061.4 | 50/50 | 100.0% | 12.1 | 15.62 | 33.168886 | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |
| 2 | passed | 49.85 | 1,003.0 | 50/50 | 100.0% | 13.0 | 15.62 | 31.344284 | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |

- **precision_50 memory:** 13.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 12.144531/13.015625/12.580078 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 41.35 | 1,209.3 | 50/50 | 100.0% | — | 15.62 | 37.79093 | 0 | passed | — | — |  |
| 2 | passed | 51.00 | 980.48 | 50/50 | 100.0% | 12.6 | 15.62 | 30.640139 | 0 | passed | — | — |  |

- **errors_50 memory:** 12.6 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 12.574219/12.574219/12.574219 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 4.54747350886e-13 · max rel 8.67376193608e-15 · max RMSE 4.72079341098e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 26.2 KiB · 969 non-empty/non-comment-ish lines · 0 comment-ish lines · 89 blank lines · 1,058 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.vbs | 26788 | 969 | 0 | 89 | 1058 | 8ec7bff643ef687e… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
