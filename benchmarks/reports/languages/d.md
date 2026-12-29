# D (`d`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `D:\Polycalc\implementations\d\calc.exe`
- **Run flags:** []
- **Build command:** `dmd -O -release -of=calc.exe calc.d`
- **Build flags:** ["-O", "-release", "-of=calc.exe", "calc.d"]
- **Toolchain:** dmd
- **Compiler/runtime metadata:** dmd (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| dmd | DMD32 D Compiler v2.114.0 | passed | D:\Polycalc\.tools\dmd\dmd2\windows\bin\dmd.EXE --version |  |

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
| Working directory | implementations/d |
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
| Build time (ms) | passed | 421.8 | ms | 421.7862 | — | — | 421.7862 | 421.7862 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 1,420.7 | ms | 1420.7157 | — | — | 1420.7157 | 1420.7157 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 11.82 | ms | 11.8169 | 9.899342 | 15.838658 | 16.0854 | 16.9346 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 0.000 | ms | 0.0 | -7.977782 | 26.727782 | 28.125 | 30.625 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -7.977782 | 26.727782 | 28.125 | 30.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 48,497.1 | expr/s | 48497.060352 | -16382.692298 | 113376.813002 | 53092.592897 | 53501.084679 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 8.3 | MB | 8.019531 | 6.22532 | 9.159054 | 8.48125 | 8.511875 | 5 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 8.519531 MB (errors_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 548.5 KiB | bytes | 561664.0 | — | — | 561664.0 | 561664.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 16.2 KiB | bytes | 16638.0 | — | — | 16638.0 | 16638.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.d |
| Source LOC (lines) | passed | 609 | lines | 609.0 | — | — | 609.0 | 609.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 421.7862 | 421.7862 | 421.7862 | 421.7862 | — | — | 421.7862 | 421.7862 | 421.7862 | 421.7862 |
| cold_startup_ms | passed | 1 | 1420.7157 | 1420.7157 | 1420.7157 | 1420.7157 | — | — | 1420.7157 | 1420.7157 | 1420.7157 | 1420.7157 |
| warm_e2e_ms | passed | 5 | 12.869 | 11.8169 | 11.7446 | 17.1469 | 2.391676 | 5.720112 | 11.8169 | 16.0854 | 16.9346 | 17.1469, 11.8169, 11.7446, 11.7972, 11.8394 |
| cpu_time_ms | passed | 5 | 9.375 | 0.0 | 0.0 | 31.25 | 13.975425 | 195.3125 | 0.0 | 28.125 | 30.625 | 31.25, 0.0, 0.0, 0.0, 15.625 |
| cpu_user_ms | passed | 5 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0, 0.0, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 9.375 | 0.0 | 0.0 | 31.25 | 13.975425 | 195.3125 | 0.0 | 28.125 | 30.625 | 31.25, 0.0, 0.0, 0.0, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 48497.060352 | 48497.060352 | 43390.91308 | 53603.207624 | 7221.182724 | 52145479.926706 | 48497.060352 | 53092.592897 | 53501.084679 | 43390.91308, 53603.207624 |
| peak_memory_mb | passed | 5 | 7.692187 | 8.019531 | 5.617188 | 8.519531 | 1.181372 | 1.39564 | 8.019531 | 8.48125 | 8.511875 | 8.019531, 8.328125, 5.617188, 7.976562, 8.519531 |
| artifact_size_bytes | passed | 1 | 561664.0 | 561664.0 | 561664.0 | 561664.0 | — | — | 561664.0 | 561664.0 | 561664.0 | 561664 |
| source_size_bytes | passed | 1 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | — | — | 16638.0 | 16638.0 | 16638.0 | 16638 |
| loc | passed | 1 | 609.0 | 609.0 | 609.0 | 609.0 | — | — | 609.0 | 609.0 | 609.0 | 609 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 421.7862 | 421.7862 | 421.7862 | 421.7862 | 421.7862 | 421.7862 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 1420.7157 | 1420.7157 | 1420.7157 | 1420.7157 | 1420.7157 | 1420.7157 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 11.7972 | 11.8169 | 11.8394 | 15.0239 | 16.0854 | 16.9346 | 0.0422 | 18.584782 | 1.06959 | 9.899342 | 15.838658 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 0.0 | 0.0 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 149.071198 | 6.25 | -7.977782 | 26.727782 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 149.071198 | 6.25 | -7.977782 | 26.727782 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 45943.986716 | 48497.060352 | 51050.133988 | 52581.97817 | 53092.592897 | 53501.084679 | 5106.147272 | 14.889939 | 5106.147272 | -16382.692298 | 113376.813002 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 7.976562 | 8.019531 | 8.328125 | 8.442969 | 8.48125 | 8.511875 | 0.351563 | 15.358076 | 0.528326 | 6.22532 | 9.159054 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 561664.0 | 561664.0 | 561664.0 | 561664.0 | 561664.0 | 561664.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 609.0 | 609.0 | 609.0 | 609.0 | 609.0 | 609.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 1420.7157, 17.1469, 11.8169, 11.7446, 11.7972

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 1,420.7 | passed | 0 | 0.000 |
| 2 | simple | warm_sample_1 | 17.15 | passed | 0 | 31.25 |
| 3 | simple | warm_sample_2 | 11.82 | passed | 0 | 0.000 |
| 4 | simple | warm_sample_3 | 11.74 | passed | 0 | 0.000 |
| 5 | simple | warm_sample_4 | 11.80 | passed | 0 | 0.000 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 11.82 | 9.90 | 15.84 | 16.09 | 11.74 | 17.15 | 0.000 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 11.74 | 9.19 | 16.89 | 17.24 | 11.36 | 18.57 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 13.40 | 8.31 | 24.40 | 25.02 | 11.25 | 26.52 | 0.000 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 18.37 | 62.35 | — | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 17.61 | 5,725.5 | 8.0 | 2/2 | 15.62 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 20.85 | 48,497.1 | 8.3 | 2/2 | 0.000 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 14.09 | 7,221.0 | 5.6 | 2/2 | 15.62 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 20.27 | 5,624.7 | 8.0 | 2/2 | 31.25 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 14.24 | 3,604.8 | — | 2/2 | 7.81 | 4.4408920985e-16 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 14.33 | 3,508.2 | 8.5 | 2/2 | 0.000 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 24.92 | 40.12 | 1/1 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 11.82 | 84.58 | 1/1 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 16.03 | 6,236.9 | 100/100 | 100.0% | 4.1 | 15.62 | 97.452209 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 19.18 | 5,214.0 | 100/100 | 100.0% | 8.0 | 15.62 | 81.468466 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 8.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 4.070312/8.019531/6.044922 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.25093042179e-16 · mean rel 2.59491596474e-17 · RMSE 1.63414702056e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 23.05 | 43,390.9 | 1000/1000 | 100.0% | 8.3 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 18.66 | 53,603.2 | 1000/1000 | 100.0% | 8.3 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 8.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 8.253906/8.328125/8.291016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.32764111804e-16 · mean rel 1.88567739952e-16 · RMSE 7.89247663382e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 12.26 | 8,158.2 | 100/100 | 100.0% | — | 15.62 | 127.471936 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 15.91 | 6,283.8 | 100/100 | 100.0% | 5.6 | 15.62 | 98.183989 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 5.6 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 5.617188/5.617188/5.617188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.16907827705e-15 · mean rel 5.67758339134e-17 · RMSE 1.83387975535e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 13.16 | 7,597.3 | 100/100 | 100.0% | 7.9 | 46.88 | 356.122651 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 27.38 | 3,652.2 | 100/100 | 100.0% | 8.0 | 15.62 | 57.06491 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 8.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.933594/7.976562/7.955078 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.4408920985e-16 · max rel 2.22044604925e-16 · mean abs 4.41969594603e-17 · mean rel 5.33487194409e-17 · RMSE 9.75270569464e-17 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 16.53 | 3,024.9 | 50/50 | 100.0% | — | 15.62 | 94.529109 | 0 | passed | 4.4408920985e-16 | 2.22044604925e-16 |  |
| 2 | passed | 11.95 | 4,184.8 | 50/50 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 4.4408920985e-16 | 2.22044604925e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 15.41 | 3,245.2 | 50/50 | 100.0% | 7.9 | 0.000 | 0.0 | 0 | passed | — | — |  |
| 2 | passed | 13.26 | 3,771.3 | 50/50 | 100.0% | 8.5 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 8.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.902344/8.519531/8.210938 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.83387975535e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 16.2 KiB · 609 non-empty/non-comment-ish lines · 20 comment-ish lines · 50 blank lines · 679 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.d | 16638 | 609 | 20 | 50 | 679 | f75ba6ae3d05cf46… |


- Artifact: `calc.exe` · 548.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 561664 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
