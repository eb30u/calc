# AWK (`awk`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `gawk -f calc.awk --`
- **Run flags:** ["-f", "calc.awk", "--"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** gawk
- **Compiler/runtime metadata:** GNU Awk (interpreter, version 5.4.0)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** Runs entirely inside BEGIN with gawk -f calc.awk -- so --deg and negative-leading expressions are read from ARGV without option parsing, and ARGV is never opened as input files. Domain and range inputs to gawk exp/log/sqrt builtins are pre-checked to avoid runtime stderr warnings.

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| gawk | GNU Awk 5.4.0, API 4.1, PMA Avon 8-g1, (GNU MPFR 4.2.2, GNU MP 6.3.0) | passed | D:\Polycalc\.tools\portable\gawk\gawk.EXE --version |  |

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
| Working directory | implementations/awk |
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
| Cold startup (ms) | passed | 20.62 | ms | 20.6185 | — | — | 20.6185 | 20.6185 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 19.78 | ms | 19.7796 | 13.596417 | 27.528183 | 28.0766 | 29.59012 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | -1.251365 | 20.001365 | 15.625 | 15.625 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -4.376365 | 16.876365 | 15.625 | 15.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 18,777.9 | expr/s | 18777.936573 | 16799.327693 | 20756.545453 | 18918.084479 | 18930.542071 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 9.9 | MB | 8.488281 | 7.903091 | 9.494231 | 9.899609 | 9.908047 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 9.910156 MB (nested_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 13.7 KiB | bytes | 13980.0 | — | — | 13980.0 | 13980.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.awk |
| Source LOC (lines) | passed | 449 | lines | 449.0 | — | — | 449.0 | 449.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 20.6185 | 20.6185 | 20.6185 | 20.6185 | — | — | 20.6185 | 20.6185 | 20.6185 | 20.6185 |
| warm_e2e_ms | passed | 5 | 20.5623 | 19.7796 | 16.0803 | 29.9685 | 5.610119 | 31.47344 | 19.7796 | 28.0766 | 29.59012 | 16.4741, 29.9685, 20.509, 19.7796, 16.0803 |
| cpu_time_ms | passed | 5 | 9.375 | 15.625 | 0.0 | 15.625 | 8.558165 | 73.242188 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 15.625, 0.0, 0.0 |
| cpu_user_ms | passed | 5 | 6.25 | 0.0 | 0.0 | 15.625 | 8.558165 | 73.242188 | 0.0 | 15.625 | 15.625 | 15.625, 15.625, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 0.0, 0.0, 15.625, 0.0, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 18777.936573 | 18777.936573 | 18622.216677 | 18933.656469 | 220.221189 | 48497.372021 | 18777.936573 | 18918.084479 | 18930.542071 | 18933.656469, 18622.216677 |
| peak_memory_mb | passed | 7 | 8.698661 | 8.488281 | 7.800781 | 9.910156 | 0.860219 | 0.739977 | 8.488281 | 9.899609 | 9.908047 | 8.523438, 8.367188, 9.875, 8.488281, 9.910156, 7.800781, 7.925781 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 13980.0 | 13980.0 | 13980.0 | 13980.0 | — | — | 13980.0 | 13980.0 | 13980.0 | 13980 |
| loc | passed | 1 | 449.0 | 449.0 | 449.0 | 449.0 | — | — | 449.0 | 449.0 | 449.0 | 449 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 20.6185 | 20.6185 | 20.6185 | 20.6185 | 20.6185 | 20.6185 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 16.4741 | 19.7796 | 20.509 | 26.1847 | 28.0766 | 29.59012 | 4.0349 | 27.283521 | 2.508922 | 13.596417 | 27.528183 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 91.287093 | 3.827328 | -1.251365 | 20.001365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 136.930639 | 3.827328 | -4.376365 | 16.876365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 18700.076625 | 18777.936573 | 18855.796521 | 18902.51249 | 18918.084479 | 18930.542071 | 155.719896 | 1.172766 | 155.719896 | 16799.327693 | 20756.545453 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 8.146484 | 8.488281 | 9.199219 | 9.889062 | 9.899609 | 9.908047 | 1.052734 | 9.8891 | 0.325132 | 7.903091 | 9.494231 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 13980.0 | 13980.0 | 13980.0 | 13980.0 | 13980.0 | 13980.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 449.0 | 449.0 | 449.0 | 449.0 | 449.0 | 449.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 20.6185, 16.4741, 29.9685, 20.509, 19.7796

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 20.62 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 16.47 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 29.97 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 20.51 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 19.78 | passed | 0 | 0.000 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 19.78 | 13.60 | 27.53 | 28.08 | 16.08 | 29.97 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 16.50 | 12.72 | 23.31 | 23.79 | 15.25 | 25.58 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 16.89 | 14.50 | 21.00 | 21.34 | 15.92 | 22.27 | 0.000 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 18.86 | 53.14 | 8.5 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 24.91 | 4,190.9 | 8.4 | 2/2 | 0.000 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 53.26 | 18,777.9 | 9.9 | 2/2 | 39.06 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 20.81 | 4,832.4 | 8.5 | 2/2 | 7.81 | 1.7763568394e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 25.34 | 3,972.6 | 9.9 | 2/2 | 7.81 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 17.94 | 2,789.2 | 7.8 | 2/2 | 15.62 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 22.30 | 2,382.9 | 7.9 | 2/2 | 0.000 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 17.96 | 55.67 | 1/1 | 100.0% | 8.5 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 19.76 | 50.60 | 1/1 | 100.0% | 7.9 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 8.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.910156/8.523438/8.216797 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 1.19959597811e-15 · mean rel 4.10037448622e-17 · RMSE 6.47811329466e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 30.01 | 3,332.5 | 100/100 | 100.0% | 8.0 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 19.80 | 5,049.4 | 100/100 | 100.0% | 8.4 | 0.000 | 0.0 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 8.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.988281/8.367188/8.177734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.4522104676e-16 · mean rel 3.9365752579e-17 · RMSE 1.65817284172e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 52.82 | 18,933.7 | 1000/1000 | 100.0% | 9.9 | 46.88 | 88.751515 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 53.70 | 18,622.2 | 1000/1000 | 100.0% | 9.9 | 31.25 | 58.194427 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 9.9 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 9.863281/9.875/9.869141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.7763568394e-15 · max rel 2.11877655631e-15 · mean abs 2.30544070208e-16 · mean rel 2.16008137742e-16 · RMSE 4.73300604472e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 22.34 | 4,475.4 | 100/100 | 100.0% | 7.8 | 15.62 | 69.928036 | 0 | passed | 1.7763568394e-15 | 2.11877655631e-15 |  |
| 2 | passed | 19.27 | 5,189.3 | 100/100 | 100.0% | 8.5 | 0.000 | 0.0 | 0 | passed | 1.7763568394e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 8.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.75/8.488281/8.119141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 27.42 | 3,647.1 | 100/100 | 100.0% | 9.9 | 15.62 | 56.985824 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 23.27 | 4,298.1 | 100/100 | 100.0% | 7.9 | 0.000 | 0.0 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 9.9 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 7.898438/9.910156/8.904297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.48478117327e-16 · mean rel 5.01201618557e-17 · RMSE 1.12659833553e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 18.47 | 2,707.7 | 50/50 | 100.0% | 7.8 | 15.62 | 84.616343 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 17.42 | 2,870.7 | 50/50 | 100.0% | 7.7 | 15.62 | 89.710172 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 7.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.746094/7.800781/7.773438 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 16.89 | 2,961.2 | 50/50 | 100.0% | 7.9 | 0.000 | 0.0 | 0 | passed | — | — |  |
| 2 | passed | 27.71 | 1,804.6 | 50/50 | 100.0% | 7.9 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 7.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.910156/7.925781/7.917968 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.82836070336e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 13.7 KiB · 449 non-empty/non-comment-ish lines · 14 comment-ish lines · 32 blank lines · 495 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.awk | 13980 | 449 | 14 | 32 | 495 | 5a9cc97b7868f0d6… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
