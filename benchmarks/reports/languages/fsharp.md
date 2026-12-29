# F# (`fsharp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| Build time (ms) | passed | 2,180.3 | ms | 2180.2821 | — | — | 2180.2821 | 2180.2821 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 79.68 | ms | 79.6802 | — | — | 79.6802 | 79.6802 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 72.26 | ms | 72.2576 | 69.867591 | 77.353529 | 77.50872 | 77.996704 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 27.474 | 66.276 | 62.5 | 62.5 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | -7.548073 | 51.298073 | 46.875 | 46.875 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 31.25 | ms | 31.25 | 2.879457 | 47.120543 | 43.75 | 46.25 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 14,120.9 | expr/s | 14120.930899 | 2755.645093 | 25486.216706 | 14925.951552 | 14997.508943 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 20.1 | MB | 19.296875 | 18.532557 | 20.344675 | 20.552734 | 20.660547 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 20.6875 MB (trig_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 3.2 MiB | bytes | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 1 | largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/FSharp.Core.dll |
| Source size (bytes) | passed | 14.9 KiB | bytes | 15240.0 | — | — | 15240.0 | 15240.0 | 1 | sum of 2 source/build file(s) listed in manifest: Calc.fs, calc.fsproj |
| Source LOC (lines) | passed | 443 | lines | 443.0 | — | — | 443.0 | 443.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 2180.2821 | 2180.2821 | 2180.2821 | 2180.2821 | — | — | 2180.2821 | 2180.2821 | 2180.2821 | 2180.2821 |
| cold_startup_ms | passed | 1 | 79.6802 | 79.6802 | 79.6802 | 79.6802 | — | — | 79.6802 | 79.6802 | 79.6802 | 79.6802 |
| warm_e2e_ms | passed | 5 | 73.61056 | 72.2576 | 70.4594 | 78.1187 | 3.014478 | 9.087076 | 72.2576 | 77.50872 | 77.996704 | 72.1483, 75.0688, 72.2576, 78.1187, 70.4594 |
| cpu_time_ms | passed | 5 | 46.875 | 46.875 | 31.25 | 62.5 | 15.625 | 244.140625 | 46.875 | 62.5 | 62.5 | 62.5, 31.25, 31.25, 46.875, 62.5 |
| cpu_user_ms | passed | 5 | 21.875 | 15.625 | 0.0 | 46.875 | 23.696486 | 561.523438 | 15.625 | 46.875 | 46.875 | 15.625, 0.0, 0.0, 46.875, 46.875 |
| cpu_system_ms | passed | 5 | 25.0 | 31.25 | 0.0 | 46.875 | 17.815241 | 317.382812 | 31.25 | 43.75 | 46.25 | 46.875, 31.25, 31.25, 0.0, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 14120.930899 | 14120.930899 | 13226.463508 | 15015.398291 | 1264.967916 | 1600143.828914 | 14120.930899 | 14925.951552 | 14997.508943 | 13226.463508, 15015.398291 |
| peak_memory_mb | passed | 7 | 19.438616 | 19.296875 | 17.785156 | 20.6875 | 0.979687 | 0.959787 | 19.296875 | 20.552734 | 20.660547 | 19.050781, 20.238281, 20.074219, 20.6875, 17.785156, 18.9375, 19.296875 |
| artifact_size_bytes | passed | 1 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | — | — | 3312416.0 | 3312416.0 | 3312416.0 | 3312416 |
| source_size_bytes | passed | 1 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | — | — | 15240.0 | 15240.0 | 15240.0 | 15240 |
| loc | passed | 1 | 443.0 | 443.0 | 443.0 | 443.0 | — | — | 443.0 | 443.0 | 443.0 | 443 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 2180.2821 | 2180.2821 | 2180.2821 | 2180.2821 | 2180.2821 | 2180.2821 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 79.6802 | 79.6802 | 79.6802 | 79.6802 | 79.6802 | 79.6802 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 72.1483 | 72.2576 | 75.0688 | 76.89874 | 77.50872 | 77.996704 | 2.9205 | 4.09517 | 1.348115 | 69.867591 | 77.353529 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 31.25 | 46.875 | 62.5 | 62.5 | 62.5 | 62.5 | 31.25 | 33.333333 | 6.987712 | 27.474 | 66.276 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 15.625 | 46.875 | 46.875 | 46.875 | 46.875 | 46.875 | 108.326792 | 10.597391 | -7.548073 | 51.298073 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 31.25 | 31.25 | 40.625 | 43.75 | 46.25 | 15.625 | 71.260964 | 7.967218 | 2.879457 | 47.120543 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 13673.697204 | 14120.930899 | 14568.164595 | 14836.504813 | 14925.951552 | 14997.508943 | 894.467392 | 8.958106 | 894.467391 | 2755.645093 | 25486.216706 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 18.994141 | 19.296875 | 20.15625 | 20.417969 | 20.552734 | 20.660547 | 1.162109 | 5.039901 | 0.370287 | 18.532557 | 20.344675 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 79.6802, 72.1483, 75.0688, 72.2576, 78.1187

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 79.68 | passed | 0 | 31.25 |
| 2 | simple | warm_sample_1 | 72.15 | passed | 0 | 62.50 |
| 3 | simple | warm_sample_2 | 75.07 | passed | 0 | 31.25 |
| 4 | simple | warm_sample_3 | 72.26 | passed | 0 | 31.25 |
| 5 | simple | warm_sample_4 | 78.12 | passed | 0 | 46.88 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 72.26 | 69.87 | 77.35 | 77.51 | 70.46 | 78.12 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 70.92 | 67.90 | 77.26 | 76.73 | 68.45 | 76.83 | 46.88 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 69.46 | 62.04 | 85.36 | 86.63 | 67.80 | 90.24 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 59.21 | 16.89 | 19.1 | 2/2 | 31.25 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 58.48 | 1,716.4 | 20.2 | 2/2 | 23.44 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 71.10 | 14,120.9 | 20.1 | 2/2 | 23.44 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 71.45 | 1,457.9 | 20.7 | 2/2 | 39.06 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 70.92 | 1,410.1 | 17.8 | 2/2 | 15.62 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 75.46 | 664.86 | 18.9 | 2/2 | 23.44 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 68.75 | 731.07 | 19.3 | 2/2 | 23.44 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 59.29 | 16.87 | 1/1 | 100.0% | 18.2 | 15.62 | 26.355561 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 59.14 | 16.91 | 1/1 | 100.0% | 19.1 | 46.88 | 79.257725 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 19.1 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.164062/19.050781/18.607422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 54.91 | 1,821.2 | 100/100 | 100.0% | 20.2 | 31.25 | 56.914004 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 62.05 | 1,611.5 | 100/100 | 100.0% | 18.3 | 15.62 | 25.18021 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 20.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.28125/20.238281/19.259766 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.59149141548e-16 · mean rel 2.50796703777e-17 · RMSE 1.88380298839e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 75.61 | 13,226.5 | 1000/1000 | 100.0% | 20.1 | 15.62 | 20.666349 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 66.60 | 15,015.4 | 1000/1000 | 100.0% | 19.5 | 31.25 | 46.92312 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 20.1 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.503906/20.074219/19.789062 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8244699661e-16 · mean rel 1.82268748042e-16 · RMSE 8.4658423123e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.16 | 1,749.6 | 100/100 | 100.0% | 19.2 | 15.62 | 27.337319 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 85.75 | 1,166.2 | 100/100 | 100.0% | 20.7 | 62.50 | 72.886977 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 20.7 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.246094/20.6875/19.966797 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 71.51 | 1,398.5 | 100/100 | 100.0% | 17.7 | 15.62 | 21.851344 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 70.34 | 1,421.7 | 100/100 | 100.0% | 17.8 | 15.62 | 22.214197 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 17.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 17.660156/17.785156/17.722656 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 79.85 | 626.15 | 50/50 | 100.0% | 18.9 | 31.25 | 39.13436 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 71.07 | 703.57 | 50/50 | 100.0% | 18.4 | 15.62 | 21.986542 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 18.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 18.386719/18.9375/18.662109 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.77 | 784.01 | 50/50 | 100.0% | 19.1 | 15.62 | 24.500196 | 0 | passed | — | — |  |
| 2 | passed | 73.73 | 678.13 | 50/50 | 100.0% | 19.3 | 31.25 | 42.382938 | 0 | passed | — | — |  |

- **errors_50 memory:** 19.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 19.078125/19.296875/19.1875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
