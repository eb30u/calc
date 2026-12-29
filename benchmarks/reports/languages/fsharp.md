# F# (`fsharp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `dotnet out/calc.dll`
- **Run flags:** ["out/calc.dll"]
- **Build command:** `dotnet build -c Release -o out --nologo -v q`
- **Build flags:** ["build", "-c", "Release", "-o", "out", "--nologo", "-v", "q"]
- **Toolchain:** dotnet
- **Compiler/runtime metadata:** dotnet (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| dotnet | 8.0.412 | passed | "C:\Program Files\dotnet\dotnet.EXE" --version |  |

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
| Working directory | implementations/fsharp |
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
| Build time (ms) | passed | 1,941.0 | ms | 1941.0427 | — | — | 1941.0427 | 1941.0427 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 87.72 | ms | 87.7165 | — | — | 87.7165 | 87.7165 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 67.82 | ms | 67.821 | 64.463713 | 71.482847 | 71.08248 | 71.294096 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 22.497269 | 65.002731 | 59.375 | 61.875 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 31.25 | ms | 31.25 | 6.872269 | 49.377731 | 43.75 | 46.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | 1.906421 | 29.343579 | 28.125 | 30.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 9,888.4 | expr/s | 9888.4113 | 3245.603335 | 16531.219265 | 10358.931592 | 10400.755618 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 24.4 | MB | 18.289062 | 17.293051 | 22.838645 | 24.179297 | 24.335859 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 24.375 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 3.2 MiB | bytes | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 1 | largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/FSharp.Core.dll |
| Source size (bytes) | passed | 14.9 KiB | bytes | 15240.0 | — | — | 15240.0 | 15240.0 | 1 | sum of 2 source/build file(s) listed in manifest: Calc.fs, calc.fsproj |
| Source LOC (lines) | passed | 443 | lines | 443.0 | — | — | 443.0 | 443.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1941.0427 | 1941.0427 | 1941.0427 | 1941.0427 | — | — | 1941.0427 | 1941.0427 | 1941.0427 | 1941.0427 |
| cold_startup_ms | passed | 1 | 87.7165 | 87.7165 | 87.7165 | 87.7165 | — | — | 87.7165 | 87.7165 | 87.7165 | 87.7165 |
| warm_e2e_ms | passed | 5 | 67.97328 | 67.821 | 64.2315 | 71.347 | 2.826503 | 7.989119 | 67.821 | 71.08248 | 71.294096 | 66.4425, 71.347, 67.821, 70.0244, 64.2315 |
| cpu_time_ms | passed | 5 | 43.75 | 46.875 | 15.625 | 62.5 | 17.11633 | 292.96875 | 46.875 | 59.375 | 61.875 | 62.5, 46.875, 46.875, 15.625, 46.875 |
| cpu_user_ms | passed | 5 | 28.125 | 31.25 | 0.0 | 46.875 | 17.11633 | 292.96875 | 31.25 | 43.75 | 46.25 | 31.25, 31.25, 46.875, 0.0, 31.25 |
| cpu_system_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 31.25 | 11.048543 | 122.070312 | 15.625 | 28.125 | 30.625 | 31.25, 15.625, 0.0, 15.625, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 9888.4113 | 9888.4113 | 9365.610975 | 10411.211625 | 739.35131 | 546640.35964 | 9888.4113 | 10358.931592 | 10400.755618 | 9365.610975, 10411.211625 |
| peak_memory_mb | passed | 7 | 20.065848 | 18.289062 | 16.980469 | 24.375 | 2.998119 | 8.988716 | 18.289062 | 24.179297 | 24.335859 | 18.289062, 16.980469, 24.375, 21.027344, 23.722656, 18.285156, 17.78125 |
| artifact_size_bytes | passed | 1 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 3312416.0 | 3312416 |
| source_size_bytes | passed | 1 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | — | — | 15240.0 | 15240.0 | 15240.0 | 15240 |
| loc | passed | 1 | 443.0 | 443.0 | 443.0 | 443.0 | — | — | 443.0 | 443.0 | 443.0 | 443 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1941.0427 | 1941.0427 | 1941.0427 | 1941.0427 | 1941.0427 | 1941.0427 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 87.7165 | 87.7165 | 87.7165 | 87.7165 | 87.7165 | 87.7165 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 66.4425 | 67.821 | 70.0244 | 70.81796 | 71.08248 | 71.294096 | 3.5819 | 4.158256 | 1.264051 | 64.463713 | 71.482847 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 46.875 | 46.875 | 46.875 | 56.25 | 59.375 | 61.875 | 0.0 | 39.12304 | 7.654655 | 22.497269 | 65.002731 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 31.25 | 31.25 | 31.25 | 40.625 | 43.75 | 46.25 | 0.0 | 60.858062 | 7.654655 | 6.872269 | 49.377731 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 0.0 | 70.710678 | 4.941059 | 1.906421 | 29.343579 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 9627.011137 | 9888.4113 | 10149.811462 | 10306.65156 | 10358.931592 | 10400.755618 | 522.800325 | 7.476947 | 522.800325 | 3245.603335 | 16531.219265 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 18.033203 | 18.289062 | 22.375 | 23.983594 | 24.179297 | 24.335859 | 4.341797 | 14.9414 | 1.133182 | 17.293051 | 22.838645 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 15240.0 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 443.0 | 443.0 | 443.0 | 443.0 | 443.0 | 443.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

## Startup sequence (first launches after build)

- Durations (ms): 87.7165, 66.4425, 71.347, 67.821, 70.0244

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 87.72 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 66.44 | passed | 0 | 62.50 |
| 3 | simple | warm_sample_2 | 71.35 | passed | 0 | 46.88 |
| 4 | simple | warm_sample_3 | 67.82 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 70.02 | passed | 0 | 15.62 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 67.82 | 64.46 | 71.48 | 71.08 | 64.23 | 71.35 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 75.90 | 57.58 | 111.7 | 114.5 | 68.37 | 120.9 | 31.25 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 69.40 | 61.01 | 76.00 | 75.29 | 61.17 | 76.13 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 61.98 | 16.25 | 18.3 | 2/2 | 7.81 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 62.58 | 1,601.4 | 17.0 | 2/2 | 7.81 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 101.4 | 9,888.4 | 24.4 | 2/2 | 54.69 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 62.16 | 1,609.4 | 21.0 | 2/2 | 23.44 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 67.68 | 1,478.5 | 23.7 | 2/2 | 31.25 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 75.02 | 666.52 | 18.3 | 2/2 | 15.62 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 69.43 | 724.62 | 17.8 | 2/2 | 7.81 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 67.11 | 14.90 | 1/1 | 100.0% | 18.3 | 15.62 | 23.281005 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 56.84 | 17.59 | 1/1 | 100.0% | 13.4 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 18.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 13.417969/18.289062/15.853516 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 59.74 | 1,673.9 | 100/100 | 100.0% | 16.6 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 65.41 | 1,528.8 | 100/100 | 100.0% | 17.0 | 15.62 | 23.887566 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 17.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 16.566406/16.980469/16.773438 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.59149141548e-16 · mean rel 2.50796703777e-17 · RMSE 1.88380298839e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 106.8 | 9,365.6 | 1000/1000 | 100.0% | 24.4 | 62.50 | 58.535069 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 96.05 | 10,411.2 | 1000/1000 | 100.0% | 24.0 | 46.88 | 48.802554 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 24.4 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 24.015625/24.375/24.195312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8244699661e-16 · mean rel 1.82268748042e-16 · RMSE 8.4658423123e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.50 | 1,574.8 | 100/100 | 100.0% | 19.5 | 15.62 | 24.606687 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 60.83 | 1,643.9 | 100/100 | 100.0% | 21.0 | 31.25 | 51.371833 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 21.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.527344/21.027344/20.277344 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 65.96 | 1,516.1 | 100/100 | 100.0% | 23.7 | 46.88 | 71.068491 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 69.40 | 1,440.9 | 100/100 | 100.0% | 17.5 | 15.62 | 22.514215 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 23.7 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 17.503906/23.722656/20.613281 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 74.52 | 671.00 | 50/50 | 100.0% | 17.8 | 15.62 | 20.96882 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 75.52 | 662.04 | 50/50 | 100.0% | 18.3 | 15.62 | 20.688842 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 18.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 17.765625/18.285156/18.025391 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.97 | 781.68 | 50/50 | 100.0% | 17.2 | 0.000 | 0.0 | 0 | passed | — | — |  |
| 2 | passed | 74.90 | 667.55 | 50/50 | 100.0% | 17.8 | 15.62 | 20.861092 | 0 | passed | — | — |  |

- **errors_50 memory:** 17.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 17.179688/17.78125/17.480469 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 14.9 KiB · 443 non-empty/non-comment-ish lines · 17 comment-ish lines · 81 blank lines · 541 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| Calc.fs | 14885 | 431 | 17 | 81 | 529 | 98aefd2bd150bc65… |
| calc.fsproj | 355 | 12 | 0 | 0 | 12 | 346f0917ea439d55… |


- Artifact: `out/FSharp.Core.dll` · 3.2 MiB · largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| out/FSharp.Core.dll | 3312416 |
| out/calc.dll | 48128 |
| out/ru/FSharp.Core.resources.dll | 41736 |
| out/ja/FSharp.Core.resources.dll | 37144 |
| out/ko/FSharp.Core.resources.dll | 36120 |
| out/pl/FSharp.Core.resources.dll | 35616 |
| out/de/FSharp.Core.resources.dll | 35608 |
| out/fr/FSharp.Core.resources.dll | 35080 |
| out/it/FSharp.Core.resources.dll | 35080 |
| out/es/FSharp.Core.resources.dll | 34576 |
| out/cs/FSharp.Core.resources.dll | 34568 |
| out/pt-BR/FSharp.Core.resources.dll | 34080 |
| out/tr/FSharp.Core.resources.dll | 34064 |
| out/zh-Hans/FSharp.Core.resources.dll | 32520 |
| out/zh-Hant/FSharp.Core.resources.dll | 32024 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
