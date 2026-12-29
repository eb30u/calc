# Scala (`scala`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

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
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | "C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\java.EXE" -version |  |
| scala-cli | Scala CLI version: 1.20.0 | passed | "C:\Program Files\scala-cli-x86_64-pc-win32\scala-cli.EXE" --version |  |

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
| Build time (ms) | passed | 5,768.9 | ms | 5768.8857 | — | — | 5768.8857 | 5768.8857 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 169.2 | ms | 169.1803 | — | — | 169.1803 | 169.1803 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 176.3 | ms | 176.3059 | 163.311511 | 185.974969 | 184.22236 | 185.710952 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 187.5 | ms | 187.5 | 130.610977 | 281.889023 | 284.375 | 294.375 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 125.0 | ms | 125.0 | 70.439634 | 154.560366 | 140.625 | 140.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 93.75 | ms | 93.75 | 40.618173 | 146.881827 | 146.875 | 154.375 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 4,278.5 | expr/s | 4278.476813 | 2605.124407 | 5951.82922 | 4397.002935 | 4407.53859 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 64.0 | MB | 58.023438 | 56.579689 | 61.207141 | 62.829687 | 63.769062 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 64.003906 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 6.9 MiB | bytes | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 1 | largest compiled artifact: calc.jar (20 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 13.8 KiB | bytes | 14177.0 | — | — | 14177.0 | 14177.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.scala |
| Source LOC (lines) | passed | 357 | lines | 357.0 | — | — | 357.0 | 357.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 5768.8857 | 5768.8857 | 5768.8857 | 5768.8857 | — | — | 5768.8857 | 5768.8857 | 5768.8857 | 5768.8857 |
| cold_startup_ms | passed | 1 | 169.1803 | 169.1803 | 169.1803 | 169.1803 | — | — | 169.1803 | 169.1803 | 169.1803 | 169.1803 |
| warm_e2e_ms | passed | 5 | 174.64324 | 176.3059 | 160.7451 | 186.0831 | 9.126245 | 83.288339 | 176.3059 | 184.22236 | 185.710952 | 173.3027, 176.3059, 176.7794, 160.7451, 186.0831 |
| cpu_time_ms | passed | 5 | 206.25 | 187.5 | 140.625 | 296.875 | 60.917465 | 3710.9375 | 187.5 | 284.375 | 294.375 | 140.625, 171.875, 234.375, 187.5, 296.875 |
| cpu_user_ms | passed | 5 | 112.5 | 125.0 | 62.5 | 140.625 | 33.874193 | 1147.460938 | 125.0 | 140.625 | 140.625 | 93.75, 62.5, 140.625, 125.0, 140.625 |
| cpu_system_ms | passed | 5 | 93.75 | 93.75 | 46.875 | 156.25 | 42.790825 | 1831.054688 | 93.75 | 146.875 | 154.375 | 46.875, 109.375, 93.75, 62.5, 156.25 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 4278.476813 | 4278.476813 | 4146.781123 | 4410.172504 | 186.245832 | 34687.509793 | 4278.476813 | 4397.002935 | 4407.53859 | 4410.172504, 4146.781123 |
| peak_memory_mb | passed | 7 | 58.893415 | 58.023438 | 56.511719 | 64.003906 | 2.501743 | 6.258716 | 58.023438 | 62.829687 | 63.769062 | 58.023438, 57.34375, 64.003906, 56.511719, 60.089844, 58.0, 58.28125 |
| artifact_size_bytes | passed | 1 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 7194562.0 | 7194562 |
| source_size_bytes | passed | 1 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | — | — | 14177.0 | 14177.0 | 14177.0 | 14177 |
| loc | passed | 1 | 357.0 | 357.0 | 357.0 | 357.0 | — | — | 357.0 | 357.0 | 357.0 | 357 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 5768.8857 | 5768.8857 | 5768.8857 | 5768.8857 | 5768.8857 | 5768.8857 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 169.1803 | 169.1803 | 169.1803 | 169.1803 | 169.1803 | 169.1803 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 173.3027 | 176.3059 | 176.7794 | 182.36162 | 184.22236 | 185.710952 | 3.4767 | 5.22565 | 4.081381 | 163.311511 | 185.974969 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 171.875 | 187.5 | 234.375 | 271.875 | 284.375 | 294.375 | 62.5 | 29.53574 | 27.243118 | 130.610977 | 281.889023 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 93.75 | 125.0 | 140.625 | 140.625 | 140.625 | 140.625 | 46.875 | 30.110394 | 15.149 | 70.439634 | 154.560366 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 62.5 | 93.75 | 109.375 | 137.5 | 146.875 | 154.375 | 46.875 | 45.643546 | 19.136639 | 40.618173 | 146.881827 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 4212.628968 | 4278.476813 | 4344.324659 | 4383.833366 | 4397.002935 | 4407.53859 | 131.69569 | 4.353087 | 131.695691 | 2605.124407 | 5951.82922 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 57.671875 | 58.023438 | 59.185547 | 61.655469 | 62.829687 | 63.769062 | 1.513672 | 4.247916 | 0.94557 | 56.579689 | 61.207141 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 169.1803, 173.3027, 176.3059, 176.7794, 160.7451

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 169.2 | passed | 0 | 218.8 |
| 2 | simple | warm_sample_1 | 173.3 | passed | 0 | 140.6 |
| 3 | simple | warm_sample_2 | 176.3 | passed | 0 | 171.9 |
| 4 | simple | warm_sample_3 | 176.8 | passed | 0 | 234.4 |
| 5 | simple | warm_sample_4 | 160.7 | passed | 0 | 187.5 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 176.3 | 163.3 | 186.0 | 184.2 | 160.7 | 186.1 | 187.5 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 194.9 | 179.0 | 201.0 | 197.1 | 176.5 | 197.5 | 187.5 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 184.3 | 176.7 | 200.4 | 200.0 | 179.9 | 200.8 | 203.1 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 203.1 | 4.93 | 58.0 | 2/2 | 265.6 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 225.9 | 442.70 | 57.3 | 2/2 | 273.4 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 233.9 | 4,278.5 | 64.0 | 2/2 | 265.6 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 177.6 | 564.04 | 56.5 | 2/2 | 187.5 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 221.0 | 453.35 | 60.1 | 2/2 | 273.4 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 204.1 | 244.99 | 58.0 | 2/2 | 250.0 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 202.5 | 247.37 | 58.3 | 2/2 | 265.6 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 199.1 | 5.02 | 1/1 | 100.0% | 57.1 | 281.2 | 141.285794 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 207.1 | 4.83 | 1/1 | 100.0% | 58.0 | 250.0 | 120.696855 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 58.0 MB · status `passed` · polls 9 · repeats 2 · repeat min/max/mean 57.078125/58.023438/57.550781 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 222.8 | 448.90 | 100/100 | 100.0% | 57.1 | 234.4 | 105.211581 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 229.1 | 436.49 | 100/100 | 100.0% | 57.3 | 312.5 | 136.403853 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 57.3 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 57.121094/57.34375/57.232422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 226.7 | 4,410.2 | 1000/1000 | 100.0% | 64.0 | 250.0 | 110.254313 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 241.2 | 4,146.8 | 1000/1000 | 100.0% | 63.7 | 281.2 | 116.628219 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 64.0 MB · status `passed` · polls 9 · repeats 2 · repeat min/max/mean 63.679688/64.003906/63.841797 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.16111170888e-16 · mean rel 2.02237461222e-16 · RMSE 7.71618030653e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 185.0 | 540.47 | 100/100 | 100.0% | 55.5 | 187.5 | 101.337328 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 170.2 | 587.60 | 100/100 | 100.0% | 56.5 | 187.5 | 110.175841 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 56.5 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 55.476562/56.511719/55.994141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 211.2 | 473.40 | 100/100 | 100.0% | 59.5 | 250.0 | 118.351039 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 230.8 | 433.31 | 100/100 | 100.0% | 60.1 | 296.9 | 128.637489 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 60.1 MB · status `passed` · polls 9 · repeats 2 · repeat min/max/mean 59.488281/60.089844/59.789062 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 202.5 | 246.86 | 50/50 | 100.0% | 58.0 | 234.4 | 115.717597 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 205.7 | 243.11 | 50/50 | 100.0% | 55.9 | 265.6 | 129.151256 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 58.0 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 55.9375/58.0/56.96875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 193.7 | 258.14 | 50/50 | 100.0% | 57.0 | 312.5 | 161.335122 | 0 | passed | — | — |  |
| 2 | passed | 211.3 | 236.61 | 50/50 | 100.0% | 58.3 | 218.8 | 103.517317 | 0 | passed | — | — |  |

- **errors_50 memory:** 58.3 MB · status `passed` · polls 9 · repeats 2 · repeat min/max/mean 57.023438/58.28125/57.652344 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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


- Artifact: `calc.jar` · 6.9 MiB · largest compiled artifact: calc.jar (20 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.jar | 7194562 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$.class | 12851 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$.class | 12851 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/scala_1e8fce18df-52cb50646c-analysis.bin | 6383 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$Parser.class | 6129 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$Parser.class | 6129 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$Token.class | 3442 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$Token.class | 3442 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$TokenKind$.class | 3204 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$TokenKind$.class | 3204 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$TokenKind$$anon$1.class | 2359 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$TokenKind$$anon$1.class | 2359 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$Token$.class | 1712 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$Token$.class | 1712 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$TokenKind.class | 1415 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$TokenKind.class | 1415 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc$CalcError.class | 1007 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc$CalcError.class | 1007 |
| .scala-build/.bloop/scala_1e8fce18df-52cb50646c/bloop-internal-classes/main-U17rxdaDQtmulajMjaycUg==/Calc.class | 523 |
| .scala-build/scala_1e8fce18df-52cb50646c/classes/main/Calc.class | 523 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
