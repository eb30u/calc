# Wren (`wren`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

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
| wren_cli | wren 0.4.0 | passed | D:\Polycalc\.tools\wren\wren-cli-windows-0.4.0\wren_cli.EXE --version |  |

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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 259.6 | ms | 259.6162 | — | — | 259.6162 | 259.6162 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 255.8 | ms | 255.8024 | 249.669801 | 261.603719 | 261.73568 | 262.913376 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 328.1 | ms | 328.125 | 283.783382 | 384.966618 | 384.375 | 389.375 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 125.0 | ms | 125.0 | 77.485977 | 228.764023 | 234.375 | 246.875 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 171.9 | ms | 171.875 | 138.744539 | 223.755461 | 225.0 | 232.5 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 3,617.8 | expr/s | 3617.836371 | 2622.682242 | 4612.990499 | 3688.324666 | 3694.590292 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 96.3 | MB | 86.3125 | 83.654325 | 91.201702 | 93.670313 | 95.768438 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 96.292969 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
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
| cold_startup_ms | passed | 1 | 259.6162 | 259.6162 | 259.6162 | 259.6162 | — | — | 259.6162 | 259.6162 | 259.6162 | 259.6162 |
| warm_e2e_ms | passed | 5 | 255.63676 | 255.8024 | 250.3584 | 263.2078 | 4.805615 | 23.093933 | 255.8024 | 261.73568 | 262.913376 | 250.3584, 255.8472, 263.2078, 252.968, 255.8024 |
| cpu_time_ms | passed | 5 | 334.375 | 328.125 | 296.875 | 390.625 | 40.745015 | 1660.15625 | 328.125 | 384.375 | 389.375 | 296.875, 390.625, 296.875, 328.125, 359.375 |
| cpu_user_ms | passed | 5 | 153.125 | 125.0 | 93.75 | 250.0 | 60.917465 | 3710.9375 | 125.0 | 234.375 | 246.875 | 125.0, 250.0, 125.0, 93.75, 171.875 |
| cpu_system_ms | passed | 5 | 181.25 | 171.875 | 140.625 | 234.375 | 34.23266 | 1171.875 | 171.875 | 225.0 | 232.5 | 171.875, 140.625, 171.875, 234.375, 187.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 3617.836371 | 3617.836371 | 3539.516042 | 3696.156699 | 110.761671 | 12268.147713 | 3617.836371 | 3688.324666 | 3694.590292 | 3696.156699, 3539.516042 |
| peak_memory_mb | passed | 7 | 87.428013 | 86.3125 | 83.640625 | 96.292969 | 4.080344 | 16.649205 | 86.3125 | 93.670313 | 95.768438 | 85.972656, 86.367188, 96.292969, 83.640625, 87.550781, 86.3125, 85.859375 |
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
| cold_startup_ms | 259.6162 | 259.6162 | 259.6162 | 259.6162 | 259.6162 | 259.6162 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 252.968 | 255.8024 | 255.8472 | 260.26356 | 261.73568 | 262.913376 | 2.8792 | 1.879861 | 2.149136 | 249.669801 | 261.603719 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 296.875 | 328.125 | 359.375 | 378.125 | 384.375 | 389.375 | 62.5 | 12.185425 | 18.221725 | 283.783382 | 384.966618 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 125.0 | 125.0 | 171.875 | 218.75 | 234.375 | 246.875 | 46.875 | 39.782834 | 27.243118 | 77.485977 | 228.764023 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 171.875 | 171.875 | 187.5 | 215.625 | 225.0 | 232.5 | 15.625 | 18.886985 | 15.309311 | 138.744539 | 223.755461 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 3578.676206 | 3617.836371 | 3656.996535 | 3680.492633 | 3688.324666 | 3694.590292 | 78.320328 | 3.061545 | 78.320328 | 2622.682242 | 4612.990499 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 85.916016 | 86.3125 | 86.958984 | 91.047656 | 93.670313 | 95.768438 | 1.042969 | 4.66709 | 1.542225 | 83.654325 | 91.201702 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 259.6162, 250.3584, 255.8472, 263.2078, 252.968

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 259.6 | passed | 0 | 312.5 |
| 2 | simple | warm_sample_1 | 250.4 | passed | 0 | 296.9 |
| 3 | simple | warm_sample_2 | 255.8 | passed | 0 | 390.6 |
| 4 | simple | warm_sample_3 | 263.2 | passed | 0 | 296.9 |
| 5 | simple | warm_sample_4 | 253.0 | passed | 0 | 328.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 255.8 | 249.7 | 261.6 | 261.7 | 250.4 | 263.2 | 328.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 255.1 | 252.2 | 258.4 | 258.5 | 252.6 | 259.1 | 312.5 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 256.2 | 246.9 | 264.1 | 262.3 | 244.5 | 263.2 | 312.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 233.3 | 4.29 | 86.0 | 2/2 | 289.1 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 237.9 | 420.37 | 86.4 | 2/2 | 273.4 | 3.72324393538e-12 | 4.23272269133e-14 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 276.5 | 3,617.8 | 96.3 | 2/2 | 304.7 | 2.70006239589e-12 | 4.51833692412e-14 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 231.9 | 431.24 | 83.6 | 2/2 | 296.9 | 4.77839989799e-13 | 3.89541340588e-14 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 235.2 | 425.17 | 87.6 | 2/2 | 296.9 | 2.45847786573e-12 | 3.28480412269e-14 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 239.2 | 209.17 | 86.3 | 2/2 | 289.1 | 4.52970994047e-14 | 2.13246672862e-14 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 242.3 | 206.47 | 85.9 | 2/2 | 312.5 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 235.2 | 4.25 | 1/1 | 100.0% | 86.0 | 265.6 | 112.934743 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 231.4 | 4.32 | 1/1 | 100.0% | 85.9 | 312.5 | 135.064872 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 86.0 MB · status `passed` · polls 21 · repeats 2 · repeat min/max/mean 85.945312/85.972656/85.958984 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 3.72324393538e-12 · max rel 4.23272269133e-14 · mean abs 7.50895179369e-14 · mean rel 3.76305366286e-15 · RMSE 3.88671018391e-13 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 241.7 | 413.80 | 100/100 | 100.0% | 82.0 | 250.0 | 103.450702 | 0 | passed | 3.72324393538e-12 | 4.23272269133e-14 |  |
| 2 | passed | 234.2 | 426.93 | 100/100 | 100.0% | 86.4 | 296.9 | 126.744106 | 0 | passed | 3.72324393538e-12 | 4.23272269133e-14 |  |

- **mixed_100 memory:** 86.4 MB · status `passed` · polls 23 · repeats 2 · repeat min/max/mean 82.042969/86.367188/84.205078 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.70006239589e-12 · max rel 4.51833692412e-14 · mean abs 3.63743972171e-14 · mean rel 3.64345046273e-15 · RMSE 1.26743735562e-13 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 270.6 | 3,696.2 | 1000/1000 | 100.0% | 96.3 | 328.1 | 121.280142 | 0 | passed | 2.70006239589e-12 | 4.51833692412e-14 |  |
| 2 | passed | 282.5 | 3,539.5 | 1000/1000 | 100.0% | 96.1 | 281.2 | 99.548889 | 0 | passed | 2.70006239589e-12 | 4.51833692412e-14 |  |

- **mixed_1000 memory:** 96.3 MB · status `passed` · polls 26 · repeats 2 · repeat min/max/mean 96.144531/96.292969/96.21875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.77839989799e-13 · max rel 3.89541340588e-14 · mean abs 1.4381516131e-14 · mean rel 5.09034289944e-15 · RMSE 5.28611303653e-14 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 232.0 | 431.03 | 100/100 | 100.0% | 83.6 | 328.1 | 141.4313 | 0 | passed | 4.77839989799e-13 | 3.89541340588e-14 |  |
| 2 | passed | 231.8 | 431.45 | 100/100 | 100.0% | 83.6 | 265.6 | 114.60394 | 0 | passed | 4.77839989799e-13 | 3.89541340588e-14 |  |

- **trig_100 memory:** 83.6 MB · status `passed` · polls 22 · repeats 2 · repeat min/max/mean 83.617188/83.640625/83.628906 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 2.45847786573e-12 · max rel 3.28480412269e-14 · mean abs 6.01273544842e-14 · mean rel 5.55049167116e-15 · RMSE 2.65595741973e-13 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 235.1 | 425.33 | 100/100 | 100.0% | 86.3 | 296.9 | 126.268534 | 0 | passed | 2.45847786573e-12 | 3.28480412269e-14 |  |
| 2 | passed | 235.3 | 425.01 | 100/100 | 100.0% | 87.6 | 296.9 | 126.174995 | 0 | passed | 2.45847786573e-12 | 3.28480412269e-14 |  |

- **nested_100 memory:** 87.6 MB · status `passed` · polls 23 · repeats 2 · repeat min/max/mean 86.292969/87.550781/86.921875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.52970994047e-14 · max rel 2.13246672862e-14 · mean abs 4.47287672603e-15 · mean rel 2.92473453873e-15 · RMSE 1.04889883446e-14 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 244.2 | 204.72 | 50/50 | 100.0% | 86.3 | 265.6 | 108.754886 | 0 | passed | 4.52970994047e-14 | 2.13246672862e-14 |  |
| 2 | passed | 234.1 | 213.62 | 50/50 | 100.0% | 81.1 | 312.5 | 133.509409 | 0 | passed | 4.52970994047e-14 | 2.13246672862e-14 |  |

- **precision_50 memory:** 86.3 MB · status `passed` · polls 23 · repeats 2 · repeat min/max/mean 81.125/86.3125/83.71875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 235.8 | 212.08 | 50/50 | 100.0% | 85.9 | 312.5 | 132.549489 | 0 | passed | — | — |  |
| 2 | passed | 248.9 | 200.87 | 50/50 | 100.0% | 80.9 | 312.5 | 125.542595 | 0 | passed | — | — |  |

- **errors_50 memory:** 85.9 MB · status `passed` · polls 23 · repeats 2 · repeat min/max/mean 80.945312/85.859375/83.402344 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
