# Wren (`wren`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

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
- **Toolchain:** wren_cli
- **Compiler/runtime metadata:** wren_cli (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| powershell | 5.1.26100.9818 | passed | C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.EXE -NoProfile -Command $PSVersionTable.PSVersion.ToString() |  |
| wren_cli | wren 0.4.0 | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\wren\wren-cli-windows-0.4.0\wren_cli.EXE" --version |  |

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
| Working directory | implementations/wren |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 807.4 | ms | 807.4304 | — | — | 807.4304 | 807.4304 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 769.2 | ms | 769.1727 | 762.251523 | 774.811277 | 773.30968 | 773.502896 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 953.1 | ms | 953.125 | 941.323609 | 958.676391 | 953.125 | 953.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 515.6 | ms | 515.625 | 455.01643 | 601.23357 | 606.25 | 621.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 421.9 | ms | 421.875 | 349.283105 | 494.466895 | 478.125 | 483.125 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 1,156.0 | expr/s | 1156.022297 | 930.158098 | 1381.886496 | 1172.020605 | 1173.442677 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 98.4 | MB | 85.664062 | 82.716274 | 91.960065 | 95.098438 | 97.738438 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 98.398438 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 20.4 KiB | bytes | 20924.0 | — | — | 20924.0 | 20924.0 | 1 | sum of 3 source/build file(s) listed in manifest: calc.wren, calc.ps1, calc.sh |
| Source LOC (lines) | passed | 686 | lines | 686.0 | — | — | 686.0 | 686.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 807.4304 | 807.4304 | 807.4304 | 807.4304 | — | — | 807.4304 | 807.4304 | 807.4304 | 807.4304 |
| warm_e2e_ms | passed | 5 | 768.5314 | 769.1727 | 760.8533 | 773.5512 | 5.05763 | 25.579622 | 769.1727 | 773.30968 | 773.502896 | 760.8533, 769.1727, 766.7362, 773.5512, 772.3436 |
| cpu_time_ms | passed | 5 | 950.0 | 953.125 | 937.5 | 953.125 | 6.987712 | 48.828125 | 953.125 | 953.125 | 953.125 | 953.125, 953.125, 953.125, 953.125, 937.5 |
| cpu_user_ms | passed | 5 | 528.125 | 515.625 | 468.75 | 625.0 | 58.879512 | 3466.796875 | 515.625 | 606.25 | 621.25 | 500.0, 531.25, 468.75, 625.0, 515.625 |
| cpu_system_ms | passed | 5 | 421.875 | 421.875 | 328.125 | 484.375 | 58.463397 | 3417.96875 | 421.875 | 478.125 | 483.125 | 453.125, 421.875, 484.375, 328.125, 421.875 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 1156.022297 | 1156.022297 | 1138.246399 | 1173.798195 | 25.138916 | 631.965099 | 1156.022297 | 1172.020605 | 1173.442677 | 1173.798195, 1138.246399 |
| peak_memory_mb | passed | 7 | 87.33817 | 85.664062 | 84.480469 | 98.398438 | 4.997477 | 24.974778 | 85.664062 | 95.098438 | 97.738438 | 84.613281, 85.664062, 98.398438, 84.496094, 87.398438, 84.480469, 86.316406 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 20924.0 | 20924.0 | 20924.0 | 20924.0 | — | — | 20924.0 | 20924.0 | 20924.0 | 20924 |
| loc | passed | 1 | 686.0 | 686.0 | 686.0 | 686.0 | — | — | 686.0 | 686.0 | 686.0 | 686 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 807.4304 | 807.4304 | 807.4304 | 807.4304 | 807.4304 | 807.4304 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 766.7362 | 769.1727 | 772.3436 | 773.06816 | 773.30968 | 773.502896 | 5.6074 | 0.65809 | 2.261841 | 762.251523 | 774.811277 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 953.125 | 953.125 | 953.125 | 953.125 | 953.125 | 953.125 | 0.0 | 0.735549 | 3.125 | 941.323609 | 958.676391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 500.0 | 515.625 | 531.25 | 587.5 | 606.25 | 621.25 | 31.25 | 11.148783 | 26.331718 | 455.01643 | 601.23357 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 421.875 | 421.875 | 453.125 | 471.875 | 478.125 | 483.125 | 31.25 | 13.85799 | 26.145626 | 349.283105 | 494.466895 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 1147.134348 | 1156.022297 | 1164.910246 | 1170.243015 | 1172.020605 | 1173.442677 | 17.775898 | 2.174605 | 17.775898 | 930.158098 | 1381.886496 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 84.554688 | 85.664062 | 86.857422 | 91.798438 | 95.098438 | 97.738438 | 2.302734 | 5.721985 | 1.888869 | 82.716274 | 91.960065 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 20924.0 | 20924.0 | 20924.0 | 20924.0 | 20924.0 | 20924.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 686.0 | 686.0 | 686.0 | 686.0 | 686.0 | 686.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 807.4304, 760.8533, 769.1727, 766.7362, 773.5512

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 807.4 | passed | 0 | 1,000.0 |
| 2 | simple | warm_sample_1 | 760.9 | passed | 0 | 953.1 |
| 3 | simple | warm_sample_2 | 769.2 | passed | 0 | 953.1 |
| 4 | simple | warm_sample_3 | 766.7 | passed | 0 | 953.1 |
| 5 | simple | warm_sample_4 | 773.6 | passed | 0 | 953.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 769.2 | 762.3 | 774.8 | 773.3 | 760.9 | 773.6 | 953.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 759.9 | 749.1 | 785.0 | 784.7 | 754.8 | 786.1 | 953.1 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 769.0 | 757.3 | 796.6 | 797.2 | 763.1 | 799.6 | 968.8 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 737.5 | 1.36 | 84.6 | 2/2 | 1,000.0 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 741.7 | 134.84 | 85.7 | 2/2 | 953.1 | 3.72324393538e-12 | 4.23272269133e-14 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 865.2 | 1,156.0 | 98.4 | 2/2 | 1,015.6 | 2.70006239589e-12 | 4.51833692412e-14 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 737.0 | 135.70 | 84.5 | 2/2 | 945.3 | 4.77839989799e-13 | 3.89541340588e-14 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 754.9 | 132.50 | 87.4 | 2/2 | 914.1 | 2.45847786573e-12 | 3.28480412269e-14 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 739.5 | 67.62 | 84.5 | 2/2 | 906.2 | 4.52970994047e-14 | 2.13246672862e-14 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 726.3 | 68.84 | 86.3 | 2/2 | 945.3 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 752.2 | 1.33 | 1/1 | 100.0% | 82.4 | 1,000.0 | 132.947467 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 722.9 | 1.38 | 1/1 | 100.0% | 84.6 | 1,000.0 | 138.339987 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 84.6 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 82.402344/84.613281/83.507812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 3.72324393538e-12 · max rel 4.23272269133e-14 · mean abs 7.50895179369e-14 · mean rel 3.76305366286e-15 · RMSE 3.88671018391e-13 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 735.5 | 135.97 | 100/100 | 100.0% | 82.4 | 1,015.6 | 138.090016 | 0 | passed | 3.72324393538e-12 | 4.23272269133e-14 |  |
| 2 | passed | 747.9 | 133.72 | 100/100 | 100.0% | 85.7 | 890.6 | 119.090201 | 0 | passed | 3.72324393538e-12 | 4.23272269133e-14 |  |

- **mixed_100 memory:** 85.7 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 82.441406/85.664062/84.052734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.70006239589e-12 · max rel 4.51833692412e-14 · mean abs 3.63743972171e-14 · mean rel 3.64345046273e-15 · RMSE 1.26743735562e-13 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 851.9 | 1,173.8 | 1000/1000 | 100.0% | 92.8 | 1,015.6 | 119.213879 | 0 | passed | 2.70006239589e-12 | 4.51833692412e-14 |  |
| 2 | passed | 878.5 | 1,138.2 | 1000/1000 | 100.0% | 98.4 | 1,015.6 | 115.60315 | 0 | passed | 2.70006239589e-12 | 4.51833692412e-14 |  |

- **mixed_1000 memory:** 98.4 MB · status `passed` · polls 24 · repeats 2 · repeat min/max/mean 92.769531/98.398438/95.583984 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.77839989799e-13 · max rel 3.89541340588e-14 · mean abs 1.4381516131e-14 · mean rel 5.09034289944e-15 · RMSE 5.28611303653e-14 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 744.0 | 134.41 | 100/100 | 100.0% | 84.5 | 906.2 | 121.808647 | 0 | passed | 4.77839989799e-13 | 3.89541340588e-14 |  |
| 2 | passed | 730.0 | 136.98 | 100/100 | 100.0% | 82.6 | 984.4 | 134.844246 | 0 | passed | 4.77839989799e-13 | 3.89541340588e-14 |  |

- **trig_100 memory:** 84.5 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 82.550781/84.496094/83.523438 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 2.45847786573e-12 · max rel 3.28480412269e-14 · mean abs 6.01273544842e-14 · mean rel 5.55049167116e-15 · RMSE 2.65595741973e-13 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 766.8 | 130.41 | 100/100 | 100.0% | 86.0 | 890.6 | 116.145764 | 0 | passed | 2.45847786573e-12 | 3.28480412269e-14 |  |
| 2 | passed | 743.0 | 134.58 | 100/100 | 100.0% | 87.4 | 937.5 | 126.169694 | 0 | passed | 2.45847786573e-12 | 3.28480412269e-14 |  |

- **nested_100 memory:** 87.4 MB · status `passed` · polls 22 · repeats 2 · repeat min/max/mean 85.976562/87.398438/86.6875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.52970994047e-14 · max rel 2.13246672862e-14 · mean abs 4.47287672603e-15 · mean rel 2.92473453873e-15 · RMSE 1.04889883446e-14 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 737.4 | 67.81 | 50/50 | 100.0% | 84.5 | 921.9 | 125.015799 | 0 | passed | 4.52970994047e-14 | 2.13246672862e-14 |  |
| 2 | passed | 741.5 | 67.43 | 50/50 | 100.0% | 83.2 | 890.6 | 120.107633 | 0 | passed | 4.52970994047e-14 | 2.13246672862e-14 |  |

- **precision_50 memory:** 84.5 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 83.183594/84.480469/83.832031 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 722.0 | 69.26 | 50/50 | 100.0% | 83.1 | 906.2 | 125.52598 | 0 | passed | — | — |  |
| 2 | passed | 730.7 | 68.43 | 50/50 | 100.0% | 86.3 | 984.4 | 134.725284 | 0 | passed | — | — |  |

- **errors_50 memory:** 86.3 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 83.109375/86.316406/84.712891 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 3.72324393538e-12 · max rel 4.51833692412e-14 · max RMSE 3.88671018391e-13 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 20.4 KiB · 686 non-empty/non-comment-ish lines · 28 comment-ish lines · 91 blank lines · 805 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.wren | 16996 | 561 | 14 | 75 | 650 | c6ae1912eecf40d5… |
| calc.ps1 | 2657 | 78 | 10 | 10 | 98 | 1636b2b74fdae0a7… |
| calc.sh | 1271 | 47 | 4 | 6 | 57 | dd62c2d9587d7a8d… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
