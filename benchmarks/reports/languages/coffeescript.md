# CoffeeScript (`coffeescript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node calc.js`
- **Run flags:** ["calc.js"]
- **Build command:** `cmd /c coffee -c calc.coffee`
- **Build flags:** ["/c", "coffee", "-c", "calc.coffee"]
- **Toolchain:** coffee, node
- **Compiler/runtime metadata:** coffeescript (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| coffee | CoffeeScript version 2.7.1 | passed | C:\Users\LENOVO\AppData\Roaming\npm\coffee.CMD --version |  |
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
| Working directory | implementations/coffeescript |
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
| Build time (ms) | passed | 235.7 | ms | 235.6774 | — | — | 235.6774 | 235.6774 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 71.36 | ms | 71.3562 | — | — | 71.3562 | 71.3562 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 66.14 | ms | 66.1377 | 57.411985 | 71.564895 | 69.47004 | 70.119528 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 31.25 | ms | 31.25 | 4.522218 | 39.227782 | 31.25 | 31.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -7.977782 | 26.727782 | 28.125 | 30.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -8.752731 | 33.752731 | 31.25 | 31.25 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 12,448.9 | expr/s | 12448.940657 | 9281.146672 | 15616.734643 | 12673.320372 | 12693.265235 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 46.7 | MB | 46.167969 | 45.838188 | 46.840383 | 47.077344 | 47.212344 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 47.246094 MB (precision_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 10.2 KiB | bytes | 10409.0 | — | — | 10409.0 | 10409.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.coffee |
| Source LOC (lines) | passed | 356 | lines | 356.0 | — | — | 356.0 | 356.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 235.6774 | 235.6774 | 235.6774 | 235.6774 | — | — | 235.6774 | 235.6774 | 235.6774 | 235.6774 |
| cold_startup_ms | passed | 1 | 71.3562 | 71.3562 | 71.3562 | 71.3562 | — | — | 71.3562 | 71.3562 | 71.3562 | 71.3562 |
| warm_e2e_ms | passed | 5 | 64.48844 | 66.1377 | 54.9744 | 70.2819 | 5.699171 | 32.480546 | 66.1377 | 69.47004 | 70.119528 | 66.2226, 70.2819, 54.9744, 66.1377, 64.8256 |
| cpu_time_ms | passed | 5 | 21.875 | 31.25 | 0.0 | 31.25 | 13.975425 | 195.3125 | 31.25 | 31.25 | 31.25 | 31.25, 0.0, 31.25, 15.625, 31.25 |
| cpu_user_ms | passed | 5 | 9.375 | 0.0 | 0.0 | 31.25 | 13.975425 | 195.3125 | 0.0 | 28.125 | 30.625 | 0.0, 0.0, 0.0, 15.625, 31.25 |
| cpu_system_ms | passed | 5 | 12.5 | 0.0 | 0.0 | 31.25 | 17.11633 | 292.96875 | 0.0 | 31.25 | 31.25 | 31.25, 0.0, 31.25, 0.0, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 12448.940657 | 12448.940657 | 12199.629864 | 12698.251451 | 352.578705 | 124311.743511 | 12448.940657 | 12673.320372 | 12693.265235 | 12698.251451, 12199.629864 |
| peak_memory_mb | passed | 7 | 46.339286 | 46.167969 | 45.796875 | 47.246094 | 0.541817 | 0.293566 | 46.167969 | 47.077344 | 47.212344 | 45.808594, 46.664062, 46.683594, 46.007812, 46.167969, 47.246094, 45.796875 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 10409.0 | 10409.0 | 10409.0 | 10409.0 | — | — | 10409.0 | 10409.0 | 10409.0 | 10409 |
| loc | passed | 1 | 356.0 | 356.0 | 356.0 | 356.0 | — | — | 356.0 | 356.0 | 356.0 | 356 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 235.6774 | 235.6774 | 235.6774 | 235.6774 | 235.6774 | 235.6774 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 71.3562 | 71.3562 | 71.3562 | 71.3562 | 71.3562 | 71.3562 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 64.8256 | 66.1377 | 66.2226 | 68.65818 | 69.47004 | 70.119528 | 1.397 | 8.837507 | 2.548747 | 57.411985 | 71.564895 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 31.25 | 31.25 | 31.25 | 31.25 | 31.25 | 15.625 | 63.887656 | 6.25 | 4.522218 | 39.227782 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 149.071198 | 6.25 | -7.977782 | 26.727782 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 31.25 | 31.25 | 31.25 | 31.25 | 31.25 | 136.930639 | 7.654655 | -8.752731 | 33.752731 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 12324.285261 | 12448.940657 | 12573.596054 | 12648.389292 | 12673.320372 | 12693.265235 | 249.310793 | 2.832198 | 249.310793 | 9281.146672 | 15616.734643 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 45.908203 | 46.167969 | 46.673828 | 46.908594 | 47.077344 | 47.212344 | 0.765625 | 1.16924 | 0.204788 | 45.838188 | 46.840383 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 10409.0 | 10409.0 | 10409.0 | 10409.0 | 10409.0 | 10409.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 356.0 | 356.0 | 356.0 | 356.0 | 356.0 | 356.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 71.3562, 66.2226, 70.2819, 54.9744, 66.1377

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 71.36 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 66.22 | passed | 0 | 31.25 |
| 3 | simple | warm_sample_2 | 70.28 | passed | 0 | 0.000 |
| 4 | simple | warm_sample_3 | 54.97 | passed | 0 | 31.25 |
| 5 | simple | warm_sample_4 | 66.14 | passed | 0 | 15.62 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 66.14 | 57.41 | 71.56 | 69.47 | 54.97 | 70.28 | 31.25 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 66.97 | 38.69 | 74.57 | 67.39 | 39.23 | 67.49 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 57.80 | 48.39 | 68.33 | 67.92 | 47.51 | 70.08 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 59.08 | 16.93 | 45.8 | 2/2 | 7.81 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 64.03 | 1,562.3 | 46.7 | 2/2 | 15.62 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 80.36 | 12,448.9 | 46.7 | 2/2 | 0.000 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 58.90 | 1,697.9 | 46.0 | 2/2 | 7.81 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 57.55 | 1,740.5 | 46.2 | 2/2 | 7.81 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 56.37 | 887.35 | 47.2 | 2/2 | 7.81 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 71.40 | 720.72 | 45.8 | 2/2 | 7.81 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.74 | 17.32 | 1/1 | 100.0% | 45.8 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 60.43 | 16.55 | 1/1 | 100.0% | 44.2 | 15.62 | 25.85525 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 45.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 44.160156/45.808594/44.984375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 65.23 | 1,533.1 | 100/100 | 100.0% | 46.7 | 15.62 | 23.955061 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 62.83 | 1,591.5 | 100/100 | 100.0% | 46.4 | 15.62 | 24.867466 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 46.7 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 46.421875/46.664062/46.542969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.54652738299e-16 · mean rel 2.48920047206e-17 · RMSE 1.88916643792e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 78.75 | 12,698.3 | 1000/1000 | 100.0% | 41.7 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 81.97 | 12,199.6 | 1000/1000 | 100.0% | 46.7 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 46.7 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 41.707031/46.683594/44.195312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8383477539e-16 · mean rel 1.86323594215e-16 · RMSE 8.46661575721e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 59.22 | 1,688.8 | 100/100 | 100.0% | 46.0 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 58.58 | 1,707.1 | 100/100 | 100.0% | 43.4 | 15.62 | 26.673882 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 46.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 43.40625/46.007812/44.707031 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 55.28 | 1,809.1 | 100/100 | 100.0% | 46.2 | 15.62 | 28.266934 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 59.81 | 1,671.8 | 100/100 | 100.0% | 45.8 | 0.000 | 0.0 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 46.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 45.773438/46.167969/45.970703 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.57 | 868.50 | 50/50 | 100.0% | 46.9 | 15.62 | 27.140683 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 55.18 | 906.19 | 50/50 | 100.0% | 47.2 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 47.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 46.882812/47.246094/47.064453 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 83.43 | 599.28 | 50/50 | 100.0% | 42.3 | 0.000 | 0.0 | 0 | passed | — | — |  |
| 2 | passed | 59.37 | 842.17 | 50/50 | 100.0% | 45.8 | 15.62 | 26.317784 | 0 | passed | — | — |  |

- **errors_50 memory:** 45.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 42.324219/45.796875/44.060547 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 10.2 KiB · 356 non-empty/non-comment-ish lines · 7 comment-ish lines · 53 blank lines · 416 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.coffee | 10409 | 356 | 7 | 53 | 416 | 13b00d21b1390c9c… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
