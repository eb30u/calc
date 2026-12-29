# Scala (`scala`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| Build time (ms) | passed | 1,209.8 | ms | 1209.7985 | — | — | 1209.7985 | 1209.7985 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 172.0 | ms | 171.9932 | — | — | 171.9932 | 171.9932 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 172.9 | ms | 172.8843 | 154.837019 | 179.286061 | 174.63622 | 174.859884 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 187.5 | ms | 187.5 | 153.306431 | 227.943569 | 228.125 | 233.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 125.0 | ms | 125.0 | 80.620904 | 144.379096 | 137.5 | 140.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 78.12 | ms | 78.125 | 47.449326 | 108.800674 | 106.25 | 108.75 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 4,163.6 | expr/s | 4163.62636 | 825.835197 | 7501.417522 | 4400.047235 | 4421.062424 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 62.8 | MB | 57.265625 | 53.580603 | 60.814486 | 61.701953 | 62.584141 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 62.804688 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 6.9 MiB | bytes | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 1 | largest compiled artifact: calc.jar (20 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 13.8 KiB | bytes | 14177.0 | — | — | 14177.0 | 14177.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.scala |
| Source LOC (lines) | passed | 357 | lines | 357.0 | — | — | 357.0 | 357.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1209.7985 | 1209.7985 | 1209.7985 | 1209.7985 | — | — | 1209.7985 | 1209.7985 | 1209.7985 | 1209.7985 |
| cold_startup_ms | passed | 1 | 171.9932 | 171.9932 | 171.9932 | 171.9932 | — | — | 171.9932 | 171.9932 | 171.9932 | 171.9932 |
| warm_e2e_ms | passed | 5 | 167.06154 | 172.8843 | 152.108 | 174.9158 | 9.845273 | 96.929405 | 172.8843 | 174.63622 | 174.859884 | 172.8843, 152.108, 161.8817, 173.5179, 174.9158 |
| cpu_time_ms | passed | 5 | 190.625 | 187.5 | 156.25 | 234.375 | 30.055288 | 903.320312 | 187.5 | 228.125 | 233.125 | 187.5, 234.375, 171.875, 156.25, 203.125 |
| cpu_user_ms | passed | 5 | 112.5 | 125.0 | 78.125 | 140.625 | 25.674495 | 659.179688 | 125.0 | 137.5 | 140.0 | 140.625, 125.0, 78.125, 93.75, 125.0 |
| cpu_system_ms | passed | 5 | 78.125 | 78.125 | 46.875 | 109.375 | 24.705294 | 610.351562 | 78.125 | 106.25 | 108.75 | 46.875, 109.375, 93.75, 62.5, 78.125 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 4163.62636 | 4163.62636 | 3900.936498 | 4426.316221 | 371.499565 | 138011.92667 | 4163.62636 | 4400.047235 | 4421.062424 | 4426.316221, 3900.936498 |
| peak_memory_mb | passed | 7 | 57.197545 | 57.265625 | 49.710938 | 62.804688 | 3.910859 | 15.294819 | 57.265625 | 61.701953 | 62.584141 | 57.261719, 57.617188, 62.804688, 49.710938, 59.128906, 57.265625, 56.59375 |
| artifact_size_bytes | passed | 1 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 7194562.0 | 7194562 |
| source_size_bytes | passed | 1 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | — | — | 14177.0 | 14177.0 | 14177.0 | 14177 |
| loc | passed | 1 | 357.0 | 357.0 | 357.0 | 357.0 | — | — | 357.0 | 357.0 | 357.0 | 357 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1209.7985 | 1209.7985 | 1209.7985 | 1209.7985 | 1209.7985 | 1209.7985 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 171.9932 | 171.9932 | 171.9932 | 171.9932 | 171.9932 | 171.9932 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 161.8817 | 172.8843 | 173.5179 | 174.35664 | 174.63622 | 174.859884 | 11.6362 | 5.893202 | 4.40294 | 154.837019 | 179.286061 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 171.875 | 187.5 | 203.125 | 221.875 | 228.125 | 233.125 | 31.25 | 15.766708 | 13.441133 | 153.306431 | 227.943569 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 93.75 | 125.0 | 125.0 | 134.375 | 137.5 | 140.0 | 31.25 | 22.821773 | 11.481983 | 80.620904 | 144.379096 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 62.5 | 78.125 | 93.75 | 103.125 | 106.25 | 108.75 | 31.25 | 31.622777 | 11.048543 | 47.449326 | 108.800674 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 4032.281429 | 4163.62636 | 4294.97129 | 4373.778249 | 4400.047235 | 4421.062424 | 262.689861 | 8.9225 | 262.689862 | 825.835197 | 7501.417522 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 56.927734 | 57.265625 | 58.373047 | 60.599219 | 61.701953 | 62.584141 | 1.445312 | 6.83746 | 1.478166 | 53.580603 | 60.814486 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 171.9932, 172.8843, 152.108, 161.8817, 173.5179

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 172.0 | passed | 0 | 312.5 |
| 2 | simple | warm_sample_1 | 172.9 | passed | 0 | 187.5 |
| 3 | simple | warm_sample_2 | 152.1 | passed | 0 | 234.4 |
| 4 | simple | warm_sample_3 | 161.9 | passed | 0 | 171.9 |
| 5 | simple | warm_sample_4 | 173.5 | passed | 0 | 156.2 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 172.9 | 154.8 | 179.3 | 174.6 | 152.1 | 174.9 | 187.5 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 169.4 | 162.1 | 177.1 | 177.4 | 163.0 | 179.4 | 187.5 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 168.7 | 163.0 | 180.8 | 180.3 | 163.5 | 180.9 | 187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 171.7 | 5.83 | 57.3 | 2/2 | 187.5 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 189.4 | 528.97 | 57.6 | 2/2 | 234.4 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 241.1 | 4,163.6 | 62.8 | 2/2 | 257.8 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 174.9 | 572.45 | 49.7 | 2/2 | 218.8 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 197.6 | 506.15 | 59.1 | 2/2 | 250.0 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 180.5 | 278.67 | 57.3 | 2/2 | 148.4 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 167.0 | 300.24 | 56.6 | 2/2 | 218.8 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 177.2 | 5.64 | 1/1 | 100.0% | 54.6 | 187.5 | 105.783807 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 166.1 | 6.02 | 1/1 | 100.0% | 57.3 | 187.5 | 112.890126 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 57.3 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 54.632812/57.261719/55.947266 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 181.6 | 550.62 | 100/100 | 100.0% | 50.0 | 265.6 | 146.258723 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 197.1 | 507.32 | 100/100 | 100.0% | 57.6 | 203.1 | 103.049766 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 57.6 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 49.980469/57.617188/53.798828 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 225.9 | 4,426.3 | 1000/1000 | 100.0% | 62.3 | 218.8 | 96.825667 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 256.3 | 3,900.9 | 1000/1000 | 100.0% | 62.8 | 296.9 | 115.809052 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 62.8 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 62.269531/62.804688/62.537109 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.16111170888e-16 · mean rel 2.02237461222e-16 · RMSE 7.71618030653e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 169.4 | 590.38 | 100/100 | 100.0% | 49.4 | 187.5 | 110.695356 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 180.3 | 554.53 | 100/100 | 100.0% | 49.7 | 250.0 | 138.631958 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 49.7 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 49.445312/49.710938/49.578125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 197.3 | 506.89 | 100/100 | 100.0% | 59.1 | 328.1 | 166.324092 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 197.9 | 505.41 | 100/100 | 100.0% | 57.9 | 171.9 | 86.867284 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 59.1 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 57.855469/59.128906/58.492188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 194.4 | 257.16 | 50/50 | 100.0% | 53.8 | 109.4 | 56.254092 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 166.6 | 300.18 | 50/50 | 100.0% | 57.3 | 187.5 | 112.568599 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 57.3 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 53.832031/57.265625/55.548828 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 157.9 | 316.60 | 50/50 | 100.0% | 56.6 | 156.2 | 98.93605 | 0 | passed | — | — |  |
| 2 | passed | 176.1 | 283.89 | 50/50 | 100.0% | 49.6 | 281.2 | 159.689263 | 0 | passed | — | — |  |

- **errors_50 memory:** 56.6 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 49.625/56.59375/53.109375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
