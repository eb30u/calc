# VB.NET (`vbnet`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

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
| Working directory | implementations/vbnet |
| Concurrency | sequential (single benchmark process at a time) |
| Clock | time.perf_counter (monotonic high-resolution) |
| Memory sampling | psutil process-tree RSS every ~5 ms during batch repeats |
| CPU sampling | psutil process-tree cpu_times (user+system) every ~5 ms during all runs; lower bound |
| Statistics | {"ci95_method": "t-distribution df=n-1 (two-sided 95%) for 2<=n<=31; 1.96 normal approximation for n>31; null for n=1", "percentile_method": "linear interpolation between closest ranks"} |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

## Environment

| Field | Value |
| --- | --- |
| Run timestamp (UTC) | 2026-12-29T18:31:30Z |
| Mode | dev |
| Engine / schema / workloads | 1.1.0 / 1.0.0 / workloads.v1 |
| Git commit | c297b116d1a32a77845fb084d46b0e8765ad87ab |
| Git branch | main |
| Platform | Windows-11-10.0.26300-SP0 |
| OS build | 10.0.26300 |
| CPU model | Intel(R) Core(TM) i7-14650HX |
| CPU logical / physical | 24 / 16 |
| CPU freq current / max (MHz) | 2200.0 / 2200.0 |
| Total / available RAM (GB) | 15.8 / 4.93 |
| Swap total / used (GB) | 24.0 / 3.97 |
| Disk free / total (GB) | 5.43 / 551.37 (D:\) |
| Locale / timezone | Persian_Iran.1252 / Iran Standard Time |
| perf_counter resolution (ns) | 100.0 |
| Python / psutil | 3.14.2 / 7.2.2 |
| Python compiler | MSC v.1944 64 bit (AMD64) |
| Benchmark concurrency | sequential (single benchmark process at a time) |
| Measurement uncertainty notes | Wall times include process spawn, runtime startup and I/O; OS caches are not flushed before cold startup. CPU time and peak RSS are sampled from the psutil process tree every ~5 ms and are lower bounds (short peaks/exit time between polls can be missed). CPU utilization is summed across threads/processes and may exceed 100%. Percentiles use linear interpolation; 95% CI uses t(df=n-1) for 2<=n<=31 and 1.96 above that; small-sample intervals are wide/indicative. Repeats are sequential, never concurrent. Dev/quick modes have few samples. |

## Metrics

| Metric | Status | Value | Unit | p50 | CI95 low | CI95 high | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 731.6 | ms | 731.6096 | — | — | 731.6096 | 731.6096 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 54.14 | ms | 54.1393 | — | — | 54.1393 | 54.1393 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 50.45 | ms | 50.448 | 49.456742 | 51.461218 | 51.41248 | 51.525456 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 31.25 | ms | 31.25 | 19.448609 | 36.801391 | 31.25 | 31.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | 3.823609 | 21.176391 | 15.625 | 15.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 18,115.1 | expr/s | 18115.123257 | 16835.917576 | 19394.328939 | 18205.731361 | 18213.785415 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 21.0 | MB | 21.3125 | 21.107239 | 21.724234 | 21.926172 | 22.041484 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 22.070312 MB (mixed_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 14.5 KiB | bytes | 14848.0 | — | — | 14848.0 | 14848.0 | 1 | largest compiled artifact: out/calc.dll (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/calc.dll |
| Source size (bytes) | passed | 24.0 KiB | bytes | 24624.0 | — | — | 24624.0 | 24624.0 | 1 | sum of 2 source/build file(s) listed in manifest: Program.vb, calc.vbproj |
| Source LOC (lines) | passed | 636 | lines | 636.0 | — | — | 636.0 | 636.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 731.6096 | 731.6096 | 731.6096 | 731.6096 | — | — | 731.6096 | 731.6096 | 731.6096 | 731.6096 |
| cold_startup_ms | passed | 1 | 54.1393 | 54.1393 | 54.1393 | 54.1393 | — | — | 54.1393 | 54.1393 | 54.1393 | 54.1393 |
| warm_e2e_ms | passed | 5 | 50.45898 | 50.448 | 49.429 | 51.5537 | 0.807174 | 0.651529 | 50.448 | 51.41248 | 51.525456 | 50.8476, 51.5537, 50.448, 49.429, 50.0166 |
| cpu_time_ms | passed | 5 | 28.125 | 31.25 | 15.625 | 31.25 | 6.987712 | 48.828125 | 31.25 | 31.25 | 31.25 | 31.25, 15.625, 31.25, 31.25, 31.25 |
| cpu_user_ms | passed | 5 | 12.5 | 15.625 | 0.0 | 15.625 | 6.987712 | 48.828125 | 15.625 | 15.625 | 15.625 | 15.625, 0.0, 15.625, 15.625, 15.625 |
| cpu_system_ms | passed | 5 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 15.625, 15.625, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 18115.123257 | 18115.123257 | 18014.447587 | 18215.798928 | 142.376899 | 20271.181261 | 18115.123257 | 18205.731361 | 18213.785415 | 18014.447587, 18215.798928 |
| peak_memory_mb | passed | 7 | 21.415736 | 21.3125 | 21.035156 | 22.070312 | 0.333566 | 0.111266 | 21.3125 | 21.926172 | 22.041484 | 21.394531, 22.070312, 21.035156, 21.238281, 21.3125, 21.269531, 21.589844 |
| artifact_size_bytes | passed | 1 | 14848.0 | 14848.0 | 14848.0 | 14848.0 | — | — | 14848.0 | 14848.0 | 14848.0 | 14848 |
| source_size_bytes | passed | 1 | 24624.0 | 24624.0 | 24624.0 | 24624.0 | — | — | 24624.0 | 24624.0 | 24624.0 | 24624 |
| loc | passed | 1 | 636.0 | 636.0 | 636.0 | 636.0 | — | — | 636.0 | 636.0 | 636.0 | 636 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 731.6096 | 731.6096 | 731.6096 | 731.6096 | 731.6096 | 731.6096 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 54.1393 | 54.1393 | 54.1393 | 54.1393 | 54.1393 | 54.1393 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 50.0166 | 50.448 | 50.8476 | 51.27126 | 51.41248 | 51.525456 | 0.831 | 1.599663 | 0.360979 | 49.456742 | 51.461218 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 31.25 | 31.25 | 31.25 | 31.25 | 31.25 | 31.25 | 0.0 | 24.8452 | 3.125 | 19.448609 | 36.801391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 55.901699 | 3.125 | 3.823609 | 21.176391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 0.0 | 0.0 | 0.0 | 15.625 | 15.625 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 18064.785422 | 18115.123257 | 18165.461093 | 18195.663794 | 18205.731361 | 18213.785415 | 100.675671 | 0.785956 | 100.675671 | 16835.917576 | 19394.328939 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 21.253906 | 21.3125 | 21.492188 | 21.782031 | 21.926172 | 22.041484 | 0.238281 | 1.557575 | 0.126076 | 21.107239 | 21.724234 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 14848.0 | 14848.0 | 14848.0 | 14848.0 | 14848.0 | 14848.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 24624.0 | 24624.0 | 24624.0 | 24624.0 | 24624.0 | 24624.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 636.0 | 636.0 | 636.0 | 636.0 | 636.0 | 636.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 54.1393, 50.8476, 51.5537, 50.448, 49.429

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 54.14 | passed | 0 | 31.25 |
| 2 | simple | warm_sample_1 | 50.85 | passed | 0 | 31.25 |
| 3 | simple | warm_sample_2 | 51.55 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 50.45 | passed | 0 | 31.25 |
| 5 | simple | warm_sample_4 | 49.43 | passed | 0 | 31.25 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 50.45 | 49.46 | 51.46 | 51.41 | 49.43 | 51.55 | 31.25 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 51.82 | 48.65 | 57.10 | 56.89 | 49.17 | 57.21 | 31.25 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 50.47 | 49.44 | 51.24 | 51.12 | 49.32 | 51.23 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 55.55 | 18.10 | 21.4 | 2/2 | 23.44 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 49.85 | 2,006.1 | 22.1 | 2/2 | 39.06 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 55.20 | 18,115.1 | 21.0 | 2/2 | 54.69 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 51.63 | 1,938.6 | 21.2 | 2/2 | 39.06 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 49.32 | 2,027.7 | 21.3 | 2/2 | 23.44 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 50.86 | 983.31 | 21.3 | 2/2 | 39.06 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 50.19 | 996.46 | 21.6 | 2/2 | 31.25 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 59.57 | 16.79 | 1/1 | 100.0% | 21.4 | 31.25 | 52.458675 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 51.53 | 19.41 | 1/1 | 100.0% | 19.5 | 15.62 | 30.32226 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 21.4 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 19.488281/21.394531/20.441406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 8.99974539337e-16 · mean rel 2.60804441718e-17 · RMSE 5.82047342014e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.35 | 1,986.2 | 100/100 | 100.0% | 19.6 | 31.25 | 62.070226 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 49.36 | 2,026.0 | 100/100 | 100.0% | 22.1 | 46.88 | 94.970562 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 22.1 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 19.640625/22.070312/20.855469 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.59149141548e-16 · mean rel 2.50796703777e-17 · RMSE 1.88380298839e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 55.51 | 18,014.4 | 1000/1000 | 100.0% | 20.2 | 78.12 | 140.737872 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 54.90 | 18,215.8 | 1000/1000 | 100.0% | 21.0 | 31.25 | 56.924372 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 21.0 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 20.234375/21.035156/20.634766 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8244699661e-16 · mean rel 1.82268748042e-16 · RMSE 8.4658423123e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.11 | 1,995.6 | 100/100 | 100.0% | 21.2 | 31.25 | 62.361806 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 53.14 | 1,881.7 | 100/100 | 100.0% | 19.2 | 46.88 | 88.205574 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 21.2 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 19.242188/21.238281/20.240234 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 49.15 | 2,034.8 | 100/100 | 100.0% | 21.2 | 15.62 | 31.793219 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 49.49 | 2,020.6 | 100/100 | 100.0% | 21.3 | 31.25 | 63.142794 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 21.3 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 21.179688/21.3125/21.246094 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.07934362255e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 51.71 | 966.89 | 50/50 | 100.0% | 19.4 | 46.88 | 90.64557 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 50.01 | 999.74 | 50/50 | 100.0% | 21.3 | 31.25 | 62.483754 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 21.3 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 19.363281/21.269531/20.316406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 49.43 | 1,011.5 | 50/50 | 100.0% | 21.5 | 31.25 | 63.220972 | 0 | passed | — | — |  |
| 2 | passed | 50.95 | 981.38 | 50/50 | 100.0% | 21.6 | 31.25 | 61.335966 | 0 | passed | — | — |  |

- **errors_50 memory:** 21.6 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 21.539062/21.589844/21.564453 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 24.0 KiB · 636 non-empty/non-comment-ish lines · 0 comment-ish lines · 86 blank lines · 722 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| Program.vb | 24179 | 623 | 0 | 86 | 709 | 39c30f426d738ec9… |
| calc.vbproj | 445 | 13 | 0 | 0 | 13 | c36776cc7b18c6fb… |


- Artifact: `out/calc.dll` · 14.5 KiB · largest compiled artifact: out/calc.dll (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| out/calc.dll | 14848 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
