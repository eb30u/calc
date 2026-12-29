# VBScript (`vbscript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| Cold startup (ms) | passed | 44.06 | ms | 44.0584 | — | — | 44.0584 | 44.0584 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 44.35 | ms | 44.3532 | 37.692272 | 50.309608 | 50.3754 | 51.44196 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | -1.251365 | 20.001365 | 15.625 | 15.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -4.376365 | 16.876365 | 15.625 | 15.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 10,830.5 | expr/s | 10830.453425 | 6434.548439 | 15226.358412 | 11141.822128 | 11169.499346 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 13.8 | MB | 13.003906 | 12.301957 | 13.6534 | 13.81836 | 13.823047 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 13.824219 MB (nested_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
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
| cold_startup_ms | passed | 1 | 44.0584 | 44.0584 | 44.0584 | 44.0584 | — | — | 44.0584 | 44.0584 | 44.0584 | 44.0584 |
| warm_e2e_ms | passed | 5 | 44.00094 | 44.3532 | 38.6684 | 51.7086 | 5.080817 | 25.814703 | 44.3532 | 50.3754 | 51.44196 | 45.0426, 44.3532, 38.6684, 51.7086, 40.2319 |
| cpu_time_ms | passed | 5 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 15.625, 15.625, 15.625 |
| cpu_user_ms | passed | 5 | 9.375 | 15.625 | 0.0 | 15.625 | 8.558165 | 73.242188 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 0.0, 0.0, 15.625 |
| cpu_system_ms | passed | 5 | 6.25 | 0.0 | 0.0 | 15.625 | 8.558165 | 73.242188 | 0.0 | 15.625 | 15.625 | 0.0, 0.0, 15.625, 15.625, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 10830.453425 | 10830.453425 | 10484.4882 | 11176.418651 | 489.268714 | 239383.874511 | 10830.453425 | 11141.822128 | 11169.499346 | 11176.418651, 10484.4882 |
| peak_memory_mb | passed | 7 | 12.977679 | 13.003906 | 11.804688 | 13.824219 | 0.730631 | 0.533822 | 13.003906 | 13.81836 | 13.823047 | 11.804688, 13.273438, 13.804688, 13.003906, 13.824219, 12.566406, 12.566406 |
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
| cold_startup_ms | 44.0584 | 44.0584 | 44.0584 | 44.0584 | 44.0584 | 44.0584 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 40.2319 | 44.3532 | 45.0426 | 49.0422 | 50.3754 | 51.44196 | 4.8107 | 11.547065 | 2.27221 | 37.692272 | 50.309608 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 0.0 | 15.625 | 15.625 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 91.287093 | 3.827328 | -1.251365 | 20.001365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 136.930639 | 3.827328 | -4.376365 | 16.876365 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 10657.470813 | 10830.453425 | 11003.436038 | 11107.225606 | 11141.822128 | 11169.499346 | 345.965226 | 4.517528 | 345.965226 | 6434.548439 | 15226.358412 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 12.566406 | 13.003906 | 13.539063 | 13.8125 | 13.81836 | 13.823047 | 0.972657 | 5.629909 | 0.276153 | 12.301957 | 13.6534 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 44.0584, 45.0426, 44.3532, 38.6684, 51.7086

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 44.06 | passed | 0 | 31.25 |
| 2 | simple | warm_sample_1 | 45.04 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 44.35 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 38.67 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 51.71 | passed | 0 | 15.62 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 44.35 | 37.69 | 50.31 | 50.38 | 38.67 | 51.71 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 43.92 | 30.61 | 60.07 | 60.58 | 33.69 | 63.33 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 41.45 | 34.66 | 52.04 | 52.80 | 37.50 | 54.86 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 42.90 | 23.35 | 11.8 | 2/2 | 15.62 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 49.02 | 2,096.2 | 13.3 | 2/2 | 7.81 | 2.84217094304e-13 | 3.71068841692e-15 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 92.43 | 10,830.5 | 13.8 | 2/2 | 54.69 | 3.12638803734e-13 | 8.67376193608e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 54.13 | 1,991.1 | 13.0 | 2/2 | 31.25 | 4.26325641456e-14 | 2.41194357536e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 54.72 | 1,830.0 | 13.8 | 2/2 | 7.81 | 4.54747350886e-13 | 4.44870120262e-15 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 46.26 | 1,083.5 | 12.6 | 2/2 | 23.44 | 4.88498130835e-15 | 3.4542034091e-15 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 46.98 | 1,089.5 | 12.6 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 40.99 | 24.40 | 1/1 | 100.0% | — | 15.62 | 38.119611 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 44.82 | 22.31 | 1/1 | 100.0% | 11.8 | 15.62 | 34.863536 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 11.8 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 11.804688/11.804688/11.804688 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 2.84217094304e-13 · max rel 3.71068841692e-15 · mean abs 7.2136741025e-15 · mean rel 5.17925680886e-16 · RMSE 3.08294965881e-14 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 40.99 | 2,439.6 | 100/100 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |
| 2 | passed | 57.06 | 1,752.7 | 100/100 | 100.0% | 13.3 | 15.62 | 27.385568 | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |

- **mixed_100 memory:** 13.3 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 13.273438/13.273438/13.273438 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 3.12638803734e-13 · max rel 8.67376193608e-15 · mean abs 3.99005201158e-15 · mean rel 4.05469333868e-16 · RMSE 1.42439416503e-14 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 89.47 | 11,176.4 | 1000/1000 | 100.0% | 13.8 | 46.88 | 52.389462 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |
| 2 | passed | 95.38 | 10,484.5 | 1000/1000 | 100.0% | 13.7 | 62.50 | 65.528051 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |

- **mixed_1000 memory:** 13.8 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 13.734375/13.804688/13.769531 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.26325641456e-14 · max rel 2.41194357536e-15 · mean abs 2.32074708088e-15 · mean rel 6.94764616682e-16 · RMSE 6.68572948457e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 68.66 | 1,456.4 | 100/100 | 100.0% | 13.0 | 31.25 | 45.511344 | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |
| 2 | passed | 39.59 | 2,525.7 | 100/100 | 100.0% | — | 31.25 | 78.929489 | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |

- **trig_100 memory:** 13.0 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 13.003906/13.003906/13.003906 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.54747350886e-13 · max rel 4.44870120262e-15 · mean abs 9.25960697007e-15 · mean rel 7.16472614649e-16 · RMSE 4.72079341098e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 52.72 | 1,896.7 | 100/100 | 100.0% | 13.8 | 0.000 | 0.0 | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |
| 2 | passed | 56.71 | 1,763.4 | 100/100 | 100.0% | 12.7 | 15.62 | 27.553189 | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |

- **nested_100 memory:** 13.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 12.652344/13.824219/13.238281 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.88498130835e-15 · max rel 3.4542034091e-15 · mean abs 8.30234982231e-16 · mean rel 4.96617784809e-16 · RMSE 1.73777982542e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 43.97 | 1,137.2 | 50/50 | 100.0% | — | 31.25 | 71.076358 | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |
| 2 | passed | 48.55 | 1,029.8 | 50/50 | 100.0% | 12.6 | 15.62 | 32.181195 | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |

- **precision_50 memory:** 12.6 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 12.566406/12.566406/12.566406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 54.11 | 924.09 | 50/50 | 100.0% | 12.6 | 31.25 | 57.755394 | 0 | passed | — | — |  |
| 2 | passed | 39.84 | 1,254.9 | 50/50 | 100.0% | — | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 12.6 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 12.566406/12.566406/12.566406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
