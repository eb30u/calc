# Haxe (`haxe`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node calc.js`
- **Run flags:** ["calc.js"]
- **Build command:** `haxe -cp src -main Main -js calc.js`
- **Build flags:** ["-cp", "src", "-main", "Main", "-js", "calc.js"]
- **Toolchain:** haxe, node
- **Compiler/runtime metadata:** haxe (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| haxe | 4.3.7 | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\haxe\haxe_20250509143529_e0b355c\haxe.EXE" --version |  |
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
| Working directory | implementations/haxe |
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
| Build time (ms) | passed | 107.6 | ms | 107.5614 | — | — | 107.5614 | 107.5614 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 44.00 | ms | 43.9984 | — | — | 43.9984 | 43.9984 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 58.54 | ms | 58.5351 | 48.087271 | 67.499489 | 64.50196 | 64.667992 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | 7.647218 | 42.352782 | 43.75 | 46.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -12.795809 | 37.795809 | 40.625 | 45.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | -3.732041 | 28.732041 | 28.125 | 30.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 16,452.3 | expr/s | 16452.324313 | 11454.265238 | 21450.383388 | 16806.344515 | 16837.812977 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 28.8 | MB | 32.183594 | 29.92713 | 33.40546 | 33.925 | 34.388125 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 34.503906 MB (mixed_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 19.5 KiB | bytes | 19982.0 | — | — | 19982.0 | 19982.0 | 1 | sum of 1 source/build file(s) listed in manifest: src/Main.hx |
| Source LOC (lines) | passed | 586 | lines | 586.0 | — | — | 586.0 | 586.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 107.5614 | 107.5614 | 107.5614 | 107.5614 | — | — | 107.5614 | 107.5614 | 107.5614 | 107.5614 |
| cold_startup_ms | passed | 1 | 43.9984 | 43.9984 | 43.9984 | 43.9984 | — | — | 43.9984 | 43.9984 | 43.9984 | 43.9984 |
| warm_e2e_ms | passed | 5 | 57.79338 | 58.5351 | 45.1147 | 64.7095 | 7.817018 | 61.105764 | 58.5351 | 64.50196 | 64.667992 | 56.9358, 45.1147, 63.6718, 64.7095, 58.5351 |
| cpu_time_ms | passed | 5 | 25.0 | 15.625 | 15.625 | 46.875 | 13.975425 | 195.3125 | 15.625 | 43.75 | 46.25 | 15.625, 15.625, 46.875, 31.25, 15.625 |
| cpu_user_ms | passed | 5 | 12.5 | 0.0 | 0.0 | 46.875 | 20.372508 | 415.039062 | 0.0 | 40.625 | 45.625 | 15.625, 0.0, 46.875, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 12.5 | 15.625 | 0.0 | 31.25 | 13.072813 | 170.898438 | 15.625 | 28.125 | 30.625 | 0.0, 15.625, 0.0, 31.25, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 16452.324313 | 16452.324313 | 16058.968533 | 16845.680093 | 556.289079 | 309457.539319 | 16452.324313 | 16806.344515 | 16837.812977 | 16058.968533, 16845.680093 |
| peak_memory_mb | passed | 7 | 31.666295 | 32.183594 | 28.757812 | 34.503906 | 1.880492 | 3.536249 | 32.183594 | 33.925 | 34.388125 | 32.574219, 34.503906, 28.757812, 31.554688, 29.855469, 32.234375, 32.183594 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 19982.0 | 19982.0 | 19982.0 | 19982.0 | — | — | 19982.0 | 19982.0 | 19982.0 | 19982 |
| loc | passed | 1 | 586.0 | 586.0 | 586.0 | 586.0 | — | — | 586.0 | 586.0 | 586.0 | 586 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 107.5614 | 107.5614 | 107.5614 | 107.5614 | 107.5614 | 107.5614 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 43.9984 | 43.9984 | 43.9984 | 43.9984 | 43.9984 | 43.9984 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 56.9358 | 58.5351 | 63.6718 | 64.29442 | 64.50196 | 64.667992 | 6.736 | 13.525801 | 3.495877 | 48.087271 | 67.499489 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 15.625 | 31.25 | 40.625 | 43.75 | 46.25 | 15.625 | 55.901699 | 6.25 | 7.647218 | 42.352782 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 15.625 | 34.375 | 40.625 | 45.625 | 15.625 | 162.98006 | 9.110862 | -12.795809 | 37.795809 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 104.582503 | 5.84634 | -3.732041 | 28.732041 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 16255.646423 | 16452.324313 | 16649.002203 | 16767.008937 | 16806.344515 | 16837.812977 | 393.35578 | 3.381219 | 393.35578 | 11454.265238 | 21450.383388 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 30.705078 | 32.183594 | 32.404297 | 33.346094 | 33.925 | 34.388125 | 1.699219 | 5.938465 | 0.710759 | 29.92713 | 33.40546 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 19982.0 | 19982.0 | 19982.0 | 19982.0 | 19982.0 | 19982.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 586.0 | 586.0 | 586.0 | 586.0 | 586.0 | 586.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 43.9984, 56.9358, 45.1147, 63.6718, 64.7095

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 44.00 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 56.94 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 45.11 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 63.67 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 64.71 | passed | 0 | 31.25 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 58.54 | 48.09 | 67.50 | 64.50 | 45.11 | 64.71 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 45.11 | 37.92 | 58.18 | 58.41 | 39.84 | 59.79 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 54.79 | 39.34 | 62.72 | 60.67 | 40.92 | 61.74 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 53.97 | 18.62 | 32.6 | 2/2 | 23.44 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 50.47 | 1,992.9 | 34.5 | 2/2 | 15.62 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 60.82 | 16,452.3 | 28.8 | 2/2 | 15.62 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 46.56 | 2,148.0 | 31.6 | 2/2 | 7.81 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 48.52 | 2,061.6 | 29.9 | 2/2 | 15.62 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 44.27 | 1,129.6 | 32.2 | 2/2 | 0.000 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 43.84 | 1,140.9 | 32.2 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.17 | 19.93 | 1/1 | 100.0% | 32.6 | 15.62 | 31.14411 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 57.77 | 17.31 | 1/1 | 100.0% | 30.5 | 31.25 | 54.096723 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 32.6 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 30.507812/32.574219/31.541016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 54.33 | 1,840.7 | 100/100 | 100.0% | 34.5 | 15.62 | 28.760757 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 46.62 | 2,145.1 | 100/100 | 100.0% | 32.2 | 15.62 | 33.516449 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 34.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 32.222656/34.503906/33.363281 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.54652738299e-16 · mean rel 2.48920047206e-17 · RMSE 1.88916643792e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 62.27 | 16,059.0 | 1000/1000 | 100.0% | 28.8 | 15.62 | 25.092138 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 59.36 | 16,845.7 | 1000/1000 | 100.0% | 28.2 | 15.62 | 26.321375 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 28.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 28.230469/28.757812/28.494141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8383477539e-16 · mean rel 1.86323594215e-16 · RMSE 8.46661575721e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 46.27 | 2,161.2 | 100/100 | 100.0% | 31.6 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 46.84 | 2,134.8 | 100/100 | 100.0% | 28.6 | 15.62 | 33.355891 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 31.6 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 28.59375/31.554688/30.074219 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 47.76 | 2,093.8 | 100/100 | 100.0% | 29.9 | 15.62 | 32.715456 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 49.27 | 2,029.5 | 100/100 | 100.0% | 27.4 | 15.62 | 31.710886 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 29.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 27.421875/29.855469/28.638672 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 43.82 | 1,141.1 | 50/50 | 100.0% | 32.2 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 44.72 | 1,118.1 | 50/50 | 100.0% | 28.6 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 32.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 28.605469/32.234375/30.419922 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 44.70 | 1,118.6 | 50/50 | 100.0% | 32.2 | 15.62 | 34.955023 | 0 | passed | — | — |  |
| 2 | passed | 42.99 | 1,163.2 | 50/50 | 100.0% | 27.2 | 15.62 | 36.349467 | 0 | passed | — | — |  |

- **errors_50 memory:** 32.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 27.207031/32.183594/29.695312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 19.5 KiB · 586 non-empty/non-comment-ish lines · 11 comment-ish lines · 71 blank lines · 668 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| src/Main.hx | 19982 | 586 | 11 | 71 | 668 | f39ab1741ced2300… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
