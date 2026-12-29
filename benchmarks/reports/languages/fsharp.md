# F# (`fsharp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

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
| Build time (ms) | passed | 2,101.0 | ms | 2100.9986 | — | — | 2100.9986 | 2100.9986 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 121.4 | ms | 121.4076 | — | — | 121.4076 | 121.4076 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 67.17 | ms | 67.1707 | 60.595188 | 70.845652 | 69.51862 | 69.592444 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 13.122269 | 55.627731 | 46.875 | 46.875 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | -6.545809 | 44.045809 | 43.75 | 46.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | -8.136275 | 39.386275 | 40.625 | 45.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 16,373.1 | expr/s | 16373.110356 | 10861.389797 | 21884.830914 | 16763.513989 | 16798.216535 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 18.8 | MB | 19.269531 | 19.023604 | 19.360325 | 19.308594 | 19.308594 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 19.308594 MB (precision_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 3.2 MiB | bytes | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 1 | largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/FSharp.Core.dll |
| Source size (bytes) | passed | 14.9 KiB | bytes | 15240.0 | — | — | 15240.0 | 15240.0 | 1 | sum of 2 source/build file(s) listed in manifest: Calc.fs, calc.fsproj |
| Source LOC (lines) | passed | 443 | lines | 443.0 | — | — | 443.0 | 443.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 2100.9986 | 2100.9986 | 2100.9986 | 2100.9986 | — | — | 2100.9986 | 2100.9986 | 2100.9986 | 2100.9986 |
| cold_startup_ms | passed | 1 | 121.4076 | 121.4076 | 121.4076 | 121.4076 | — | — | 121.4076 | 121.4076 | 121.4076 | 121.4076 |
| warm_e2e_ms | passed | 5 | 65.72042 | 67.1707 | 60.7442 | 69.6109 | 4.127713 | 17.038014 | 67.1707 | 69.51862 | 69.592444 | 69.1495, 67.1707, 61.9268, 69.6109, 60.7442 |
| cpu_time_ms | passed | 5 | 34.375 | 46.875 | 15.625 | 46.875 | 17.11633 | 292.96875 | 46.875 | 46.875 | 46.875 | 46.875, 46.875, 15.625, 46.875, 15.625 |
| cpu_user_ms | passed | 5 | 18.75 | 15.625 | 0.0 | 46.875 | 20.372508 | 415.039062 | 15.625 | 43.75 | 46.25 | 31.25, 46.875, 0.0, 0.0, 15.625 |
| cpu_system_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 46.875 | 19.136639 | 366.210938 | 15.625 | 40.625 | 45.625 | 15.625, 0.0, 15.625, 46.875, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 16373.110356 | 16373.110356 | 15939.32854 | 16806.892171 | 613.460127 | 376333.326917 | 16373.110356 | 16763.513989 | 16798.216535 | 15939.32854, 16806.892171 |
| peak_memory_mb | passed | 7 | 19.191964 | 19.269531 | 18.796875 | 19.308594 | 0.182042 | 0.033139 | 19.269531 | 19.308594 | 19.308594 | 19.183594, 19.1875, 18.796875, 19.289062, 19.269531, 19.308594, 19.308594 |
| artifact_size_bytes | passed | 1 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 3312416.0 | 3312416 |
| source_size_bytes | passed | 1 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | — | — | 15240.0 | 15240.0 | 15240.0 | 15240 |
| loc | passed | 1 | 443.0 | 443.0 | 443.0 | 443.0 | — | — | 443.0 | 443.0 | 443.0 | 443 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 2100.9986 | 2100.9986 | 2100.9986 | 2100.9986 | 2100.9986 | 2100.9986 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 121.4076 | 121.4076 | 121.4076 | 121.4076 | 121.4076 | 121.4076 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 61.9268 | 67.1707 | 69.1495 | 69.42634 | 69.51862 | 69.592444 | 7.2227 | 6.280716 | 1.845969 | 60.595188 | 70.845652 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 46.875 | 46.875 | 46.875 | 46.875 | 46.875 | 31.25 | 49.79296 | 7.654655 | 13.122269 | 55.627731 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 15.625 | 31.25 | 40.625 | 43.75 | 46.25 | 31.25 | 108.653373 | 9.110862 | -6.545809 | 44.045809 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 15.625 | 15.625 | 34.375 | 40.625 | 45.625 | 15.625 | 122.474487 | 8.558165 | -8.136275 | 39.386275 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 16156.219448 | 16373.110356 | 16590.001263 | 16720.135808 | 16763.513989 | 16798.216535 | 433.781816 | 3.746754 | 433.781815 | 10861.389797 | 21884.830914 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 19.185547 | 19.269531 | 19.298828 | 19.308594 | 19.308594 | 19.308594 | 0.113281 | 0.948531 | 0.068805 | 19.023604 | 19.360325 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 121.4076, 69.1495, 67.1707, 61.9268, 69.6109

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 121.4 | passed | 0 | 46.88 |
| 2 | simple | warm_sample_1 | 69.15 | passed | 0 | 46.88 |
| 3 | simple | warm_sample_2 | 67.17 | passed | 0 | 46.88 |
| 4 | simple | warm_sample_3 | 61.93 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 69.61 | passed | 0 | 46.88 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 67.17 | 60.60 | 70.85 | 69.52 | 60.74 | 69.61 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 68.36 | 59.81 | 84.96 | 86.31 | 66.04 | 90.19 | 46.88 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 67.74 | 61.99 | 75.55 | 75.66 | 62.23 | 76.96 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 65.63 | 15.46 | 19.2 | 2/2 | 23.44 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 58.52 | 1,708.8 | 19.2 | 2/2 | 15.62 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 61.12 | 16,373.1 | 18.8 | 2/2 | 23.44 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 65.68 | 1,545.4 | 19.3 | 2/2 | 31.25 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 57.31 | 1,745.2 | 19.3 | 2/2 | 15.62 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 64.71 | 782.40 | 19.3 | 2/2 | 39.06 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 59.50 | 840.32 | 19.3 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.73 | 17.32 | 1/1 | 100.0% | 19.2 | 31.25 | 54.127363 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 73.52 | 13.60 | 1/1 | 100.0% | 18.9 | 15.62 | 21.252807 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 19.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.914062/19.183594/19.048828 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 58.12 | 1,720.6 | 100/100 | 100.0% | 19.1 | 15.62 | 26.884727 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 58.93 | 1,697.1 | 100/100 | 100.0% | 19.2 | 15.62 | 26.516624 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 19.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.132812/19.1875/19.160156 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.59149141548e-16 · mean rel 2.50796703777e-17 · RMSE 1.88380298839e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 62.74 | 15,939.3 | 1000/1000 | 100.0% | 18.7 | 15.62 | 24.905201 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 59.50 | 16,806.9 | 1000/1000 | 100.0% | 18.8 | 31.25 | 52.521538 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 18.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.738281/18.796875/18.767578 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8244699661e-16 · mean rel 1.82268748042e-16 · RMSE 8.4658423123e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 73.65 | 1,357.8 | 100/100 | 100.0% | 19.2 | 46.88 | 63.646053 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 57.71 | 1,732.9 | 100/100 | 100.0% | 19.3 | 15.62 | 27.077142 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 19.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.199219/19.289062/19.244141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.79 | 1,730.4 | 100/100 | 100.0% | 19.2 | 15.62 | 27.036848 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 56.82 | 1,760.0 | 100/100 | 100.0% | 19.3 | 15.62 | 27.499556 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 19.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.230469/19.269531/19.25 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.49 | 869.67 | 50/50 | 100.0% | 19.3 | 31.25 | 54.354443 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 71.93 | 695.12 | 50/50 | 100.0% | 18.9 | 46.88 | 65.167524 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 19.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.902344/19.308594/19.105469 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 59.35 | 842.51 | 50/50 | 100.0% | 19.3 | 15.62 | 26.328471 | 0 | passed | — | — |  |
| 2 | passed | 59.66 | 838.13 | 50/50 | 100.0% | 18.0 | 15.62 | 26.191526 | 0 | passed | — | — |  |

- **errors_50 memory:** 19.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.027344/19.308594/18.667969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
