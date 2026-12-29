# Scala (`scala`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `java -jar calc.jar`
- **Run flags:** ["-jar", "calc.jar"]
- **Build command:** `scala-cli --power package calc.scala -o calc.jar --assembly --force`
- **Build flags:** ["--power", "package", "calc.scala", "-o", "calc.jar", "--assembly", "--force"]
- **Toolchain:** scala-cli, java
- **Compiler/runtime metadata:** scala-cli (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | D:\Polycalc\.tools\portable\jdk17\bin\java.EXE -version |  |
| scala-cli | Scala CLI version: 1.20.0 | passed | D:\Polycalc\.tools\portable\scala-cli\scala-cli.EXE --version |  |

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
| Working directory | implementations/scala |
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
| Build time (ms) | passed | 1,185.4 | ms | 1185.4068 | — | — | 1185.4068 | 1185.4068 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 154.1 | ms | 154.1214 | — | — | 154.1214 | 154.1214 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 153.2 | ms | 153.214 | 148.372747 | 166.793253 | 167.7692 | 169.46896 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 171.9 | ms | 171.875 | 141.01923 | 221.48077 | 225.0 | 232.5 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 93.75 | ms | 93.75 | 62.89423 | 143.35577 | 146.875 | 154.375 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 78.12 | ms | 78.125 | 64.406421 | 91.843579 | 90.625 | 93.125 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 4,592.5 | expr/s | 4592.530188 | 3510.045787 | 5675.014589 | 4669.204221 | 4676.019691 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 64.9 | MB | 58.136719 | 56.250121 | 61.788942 | 63.773438 | 64.701563 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 64.933594 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 6.9 MiB | bytes | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 1 | largest compiled artifact: calc.jar (39 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 13.8 KiB | bytes | 14177.0 | — | — | 14177.0 | 14177.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.scala |
| Source LOC (lines) | passed | 357 | lines | 357.0 | — | — | 357.0 | 357.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1185.4068 | 1185.4068 | 1185.4068 | 1185.4068 | — | — | 1185.4068 | 1185.4068 | 1185.4068 | 1185.4068 |
| cold_startup_ms | passed | 1 | 154.1214 | 154.1214 | 154.1214 | 154.1214 | — | — | 154.1214 | 154.1214 | 154.1214 | 154.1214 |
| warm_e2e_ms | passed | 5 | 157.583 | 153.214 | 152.4279 | 169.8939 | 7.417669 | 55.021815 | 153.214 | 167.7692 | 169.46896 | 159.2704, 153.214, 169.8939, 153.1088, 152.4279 |
| cpu_time_ms | passed | 5 | 181.25 | 171.875 | 156.25 | 234.375 | 32.40069 | 1049.804688 | 171.875 | 225.0 | 232.5 | 156.25, 171.875, 156.25, 187.5, 234.375 |
| cpu_user_ms | passed | 5 | 103.125 | 93.75 | 78.125 | 156.25 | 32.40069 | 1049.804688 | 93.75 | 146.875 | 154.375 | 78.125, 109.375, 78.125, 93.75, 156.25 |
| cpu_system_ms | passed | 5 | 78.125 | 78.125 | 62.5 | 93.75 | 11.048543 | 122.070312 | 78.125 | 90.625 | 93.125 | 78.125, 62.5, 78.125, 93.75, 78.125 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 4592.530188 | 4592.530188 | 4507.336818 | 4677.723558 | 120.481619 | 14515.820584 | 4592.530188 | 4669.204221 | 4676.019691 | 4507.336818, 4677.723558 |
| peak_memory_mb | passed | 7 | 59.019531 | 58.136719 | 56.875 | 64.933594 | 2.994457 | 8.966772 | 58.136719 | 63.773438 | 64.701563 | 56.875, 58.136719, 64.933594, 56.988281, 61.066406, 58.246094, 56.890625 |
| artifact_size_bytes | passed | 1 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 7194562.0 | 7194562 |
| source_size_bytes | passed | 1 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | — | — | 14177.0 | 14177.0 | 14177.0 | 14177 |
| loc | passed | 1 | 357.0 | 357.0 | 357.0 | 357.0 | — | — | 357.0 | 357.0 | 357.0 | 357 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1185.4068 | 1185.4068 | 1185.4068 | 1185.4068 | 1185.4068 | 1185.4068 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 154.1214 | 154.1214 | 154.1214 | 154.1214 | 154.1214 | 154.1214 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 153.1088 | 153.214 | 159.2704 | 165.6445 | 167.7692 | 169.46896 | 6.1616 | 4.707151 | 3.317282 | 148.372747 | 166.793253 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 156.25 | 171.875 | 187.5 | 215.625 | 225.0 | 232.5 | 31.25 | 17.876243 | 14.490029 | 141.01923 | 221.48077 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 78.125 | 93.75 | 109.375 | 137.5 | 146.875 | 154.375 | 31.25 | 31.418851 | 14.490029 | 62.89423 | 143.35577 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 78.125 | 78.125 | 78.125 | 87.5 | 90.625 | 93.125 | 0.0 | 14.142136 | 4.941059 | 64.406421 | 91.843579 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 4549.933503 | 4592.530188 | 4635.126873 | 4660.684884 | 4669.204221 | 4676.019691 | 85.19337 | 2.623426 | 85.19337 | 3510.045787 | 5675.014589 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 56.939453 | 58.136719 | 59.65625 | 62.613281 | 63.773438 | 64.701563 | 2.716797 | 5.073671 | 1.131798 | 56.250121 | 61.788942 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 14177.0 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 357.0 | 357.0 | 357.0 | 357.0 | 357.0 | 357.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 154.1214, 159.2704, 153.214, 169.8939, 153.1088

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 154.1 | passed | 0 | 234.4 |
| 2 | simple | warm_sample_1 | 159.3 | passed | 0 | 156.2 |
| 3 | simple | warm_sample_2 | 153.2 | passed | 0 | 171.9 |
| 4 | simple | warm_sample_3 | 169.9 | passed | 0 | 156.2 |
| 5 | simple | warm_sample_4 | 153.1 | passed | 0 | 187.5 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 153.2 | 148.4 | 166.8 | 167.8 | 152.4 | 169.9 | 171.9 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 152.3 | 148.1 | 158.5 | 158.9 | 149.2 | 160.1 | 218.8 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 156.7 | 151.4 | 161.8 | 161.1 | 151.8 | 161.4 | 187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 176.4 | 5.67 | 56.9 | 2/2 | 234.4 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 180.2 | 556.05 | 58.1 | 2/2 | 203.1 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 217.8 | 4,592.5 | 64.9 | 2/2 | 312.5 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 161.3 | 620.13 | 57.0 | 2/2 | 210.9 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 180.9 | 552.82 | 61.1 | 2/2 | 242.2 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 170.1 | 294.54 | 58.2 | 2/2 | 148.4 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 157.4 | 317.92 | 56.9 | 2/2 | 250.0 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 173.3 | 5.77 | 1/1 | 100.0% | 56.9 | 203.1 | 117.199626 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 179.4 | 5.57 | 1/1 | 100.0% | 56.7 | 265.6 | 148.063978 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 56.9 MB · status `passed` · polls 15 · repeats 2 · repeat min/max/mean 56.664062/56.875/56.769531 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 171.7 | 582.50 | 100/100 | 100.0% | 56.9 | 171.9 | 100.116616 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 188.8 | 529.60 | 100/100 | 100.0% | 58.1 | 234.4 | 124.12556 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 58.1 MB · status `passed` · polls 16 · repeats 2 · repeat min/max/mean 56.878906/58.136719/57.507812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 221.9 | 4,507.3 | 1000/1000 | 100.0% | 64.9 | 218.8 | 98.597993 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 213.8 | 4,677.7 | 1000/1000 | 100.0% | 63.6 | 406.2 | 190.03252 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 64.9 MB · status `passed` · polls 19 · repeats 2 · repeat min/max/mean 63.550781/64.933594/64.242188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.16111170888e-16 · mean rel 2.02237461222e-16 · RMSE 7.71618030653e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 158.7 | 630.14 | 100/100 | 100.0% | 57.0 | 234.4 | 147.688312 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 163.9 | 610.13 | 100/100 | 100.0% | 56.5 | 187.5 | 114.398954 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 57.0 MB · status `passed` · polls 15 · repeats 2 · repeat min/max/mean 56.476562/56.988281/56.732422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 178.4 | 560.42 | 100/100 | 100.0% | 61.1 | 281.2 | 157.617949 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 183.4 | 545.23 | 100/100 | 100.0% | 58.4 | 203.1 | 110.749504 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 61.1 MB · status `passed` · polls 17 · repeats 2 · repeat min/max/mean 58.398438/61.066406/59.732422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 162.2 | 308.19 | 50/50 | 100.0% | 56.8 | 171.9 | 105.939908 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 178.0 | 280.89 | 50/50 | 100.0% | 58.2 | 125.0 | 70.222628 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 58.2 MB · status `passed` · polls 15 · repeats 2 · repeat min/max/mean 56.796875/58.246094/57.521484 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 153.3 | 326.15 | 50/50 | 100.0% | 56.7 | 250.0 | 163.072548 | 0 | passed | — | — |  |
| 2 | passed | 161.4 | 309.69 | 50/50 | 100.0% | 56.9 | 250.0 | 154.847373 | 0 | passed | — | — |  |

- **errors_50 memory:** 56.9 MB · status `passed` · polls 15 · repeats 2 · repeat min/max/mean 56.742188/56.890625/56.816406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.8283600292e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 13.8 KiB · 357 non-empty/non-comment-ish lines · 16 comment-ish lines · 38 blank lines · 411 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.scala | 14177 | 357 | 16 | 38 | 411 | dda9566d588e5f78… |


- Artifact: `calc.jar` · 6.9 MiB · largest compiled artifact: calc.jar (39 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.jar | 7194562 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$.class | 12851 |
| .scala-build/.bloop/scala_1e8fce18df-b18270d24f/bloop-internal-classes/main-bf_uwYvlS5u3w-4t3Ey6Cg==/Calc$.class | 12851 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$.class | 12851 |
| .scala-build/scala_1e8fce18df-b18270d24f/classes/main/Calc$.class | 12851 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/scala_1e8fce18df-52cb50646c-analysis.bin | 6383 |
| .scala-build/.bloop/scala_1e8fce18df-b18270d24f/scala_1e8fce18df-b18270d24f-analysis.bin | 6302 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$Parser.class | 6129 |
| .scala-build/.bloop/scala_1e8fce18df-b18270d24f/bloop-internal-classes/main-bf_uwYvlS5u3w-4t3Ey6Cg==/Calc$Parser.class | 6129 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$Parser.class | 6129 |
| .scala-build/scala_1e8fce18df-b18270d24f/classes/main/Calc$Parser.class | 6129 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$Token.class | 3442 |
| .scala-build/.bloop/scala_1e8fce18df-b18270d24f/bloop-internal-classes/main-bf_uwYvlS5u3w-4t3Ey6Cg==/Calc$Token.class | 3442 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$Token.class | 3442 |
| .scala-build/scala_1e8fce18df-b18270d24f/classes/main/Calc$Token.class | 3442 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$TokenKind$.class | 3204 |
| .scala-build/.bloop/scala_1e8fce18df-b18270d24f/bloop-internal-classes/main-bf_uwYvlS5u3w-4t3Ey6Cg==/Calc$TokenKind$.class | 3204 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$TokenKind$.class | 3204 |
| .scala-build/scala_1e8fce18df-b18270d24f/classes/main/Calc$TokenKind$.class | 3204 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$TokenKind$$anon$1.class | 2359 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
