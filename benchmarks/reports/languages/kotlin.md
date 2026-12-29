# Kotlin (`kotlin`) — Benchmark Report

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
- **Build command:** `cmd /c kotlinc Calc.kt -include-runtime -d calc.jar`
- **Build flags:** ["/c", "kotlinc", "Calc.kt", "-include-runtime", "-d", "calc.jar"]
- **Toolchain:** kotlinc, java
- **Compiler/runtime metadata:** kotlinc (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | "C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\java.EXE" -version |  |
| kotlinc | info: kotlinc-jvm 2.5.0 (JRE 17.0.20.1+1) | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\kotlin\kotlinc\bin\kotlinc.BAT" -version |  |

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
| Working directory | implementations/kotlin |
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
| Build time (ms) | passed | 8,409.1 | ms | 8409.0826 | — | — | 8409.0826 | 8409.0826 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 105.8 | ms | 105.847 | — | — | 105.847 | 105.847 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 91.34 | ms | 91.3365 | 75.076849 | 114.493111 | 115.89792 | 120.782864 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 93.75 | ms | 93.75 | 21.283382 | 122.466618 | 93.75 | 93.75 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 31.25 | ms | 31.25 | -0.651333 | 56.901333 | 56.25 | 61.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 46.88 | ms | 46.875 | 6.431431 | 81.068569 | 75.0 | 77.5 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 6,057.7 | expr/s | 6057.733678 | 2275.263488 | 9840.203868 | 6325.651852 | 6349.466801 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 56.6 | MB | 43.929688 | 39.12483 | 50.94325 | 54.596484 | 56.219297 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 56.625 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 5.6 MiB | bytes | 5893651.0 | — | — | 5893651.0 | 5893651.0 | 1 | largest compiled artifact: calc.jar (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 14.4 KiB | bytes | 14784.0 | — | — | 14784.0 | 14784.0 | 1 | sum of 1 source/build file(s) listed in manifest: Calc.kt |
| Source LOC (lines) | passed | 393 | lines | 393.0 | — | — | 393.0 | 393.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 8409.0826 | 8409.0826 | 8409.0826 | 8409.0826 | — | — | 8409.0826 | 8409.0826 | 8409.0826 | 8409.0826 |
| cold_startup_ms | passed | 1 | 105.847 | 105.847 | 105.847 | 105.847 | — | — | 105.847 | 105.847 | 105.847 | 105.847 |
| warm_e2e_ms | passed | 5 | 94.78498 | 91.3365 | 80.39 | 122.0041 | 15.872354 | 251.931621 | 91.3365 | 115.89792 | 120.782864 | 91.3365, 88.7211, 80.39, 122.0041, 91.4732 |
| cpu_time_ms | passed | 5 | 71.875 | 93.75 | 0.0 | 93.75 | 40.745015 | 1660.15625 | 93.75 | 93.75 | 93.75 | 0.0, 93.75, 93.75, 78.125, 93.75 |
| cpu_user_ms | passed | 5 | 28.125 | 31.25 | 0.0 | 62.5 | 23.17562 | 537.109375 | 31.25 | 56.25 | 61.25 | 0.0, 31.25, 62.5, 31.25, 15.625 |
| cpu_system_ms | passed | 5 | 43.75 | 46.875 | 0.0 | 78.125 | 30.055288 | 903.320312 | 46.875 | 75.0 | 77.5 | 0.0, 62.5, 31.25, 46.875, 78.125 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 6057.733678 | 6057.733678 | 5760.046818 | 6355.420538 | 420.992795 | 177234.933233 | 6057.733678 | 6325.651852 | 6349.466801 | 5760.046818, 6355.420538 |
| peak_memory_mb | passed | 7 | 45.03404 | 43.929688 | 38.546875 | 56.625 | 6.389401 | 40.824441 | 43.929688 | 54.596484 | 56.219297 | 38.546875, 43.929688, 56.625, 40.226562, 49.863281, 40.496094, 45.550781 |
| artifact_size_bytes | passed | 1 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | — | — | 5893651.0 | 5893651.0 | 5893651.0 | 5893651 |
| source_size_bytes | passed | 1 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | — | — | 14784.0 | 14784.0 | 14784.0 | 14784 |
| loc | passed | 1 | 393.0 | 393.0 | 393.0 | 393.0 | — | — | 393.0 | 393.0 | 393.0 | 393 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 8409.0826 | 8409.0826 | 8409.0826 | 8409.0826 | 8409.0826 | 8409.0826 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 105.847 | 105.847 | 105.847 | 105.847 | 105.847 | 105.847 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 88.7211 | 91.3365 | 91.4732 | 109.79174 | 115.89792 | 120.782864 | 2.7521 | 16.745643 | 7.098332 | 75.076849 | 114.493111 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 78.125 | 93.75 | 93.75 | 93.75 | 93.75 | 93.75 | 15.625 | 56.688717 | 18.221725 | 21.283382 | 122.466618 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 31.25 | 31.25 | 50.0 | 56.25 | 61.25 | 15.625 | 82.402205 | 10.364452 | -0.651333 | 56.901333 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 46.875 | 62.5 | 71.875 | 75.0 | 77.5 | 31.25 | 68.6978 | 13.441133 | 6.431431 | 81.068569 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 5908.890248 | 6057.733678 | 6206.577108 | 6295.883166 | 6325.651852 | 6349.466801 | 297.68686 | 6.949675 | 297.68686 | 2275.263488 | 9840.203868 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 40.361328 | 43.929688 | 47.707031 | 52.567969 | 54.596484 | 56.219297 | 7.345703 | 14.187936 | 2.414966 | 39.12483 | 50.94325 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 5893651.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 14784.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 393.0 | 393.0 | 393.0 | 393.0 | 393.0 | 393.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 105.847, 91.3365, 88.7211, 80.39, 122.0041

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 105.8 | passed | 0 | 93.75 |
| 2 | simple | warm_sample_1 | 91.34 | passed | 0 | 0.000 |
| 3 | simple | warm_sample_2 | 88.72 | passed | 0 | 93.75 |
| 4 | simple | warm_sample_3 | 80.39 | passed | 0 | 93.75 |
| 5 | simple | warm_sample_4 | 122.0 | passed | 0 | 78.12 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 91.34 | 75.08 | 114.5 | 115.9 | 80.39 | 122.0 | 93.75 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 106.6 | 95.08 | 119.2 | 119.3 | 96.72 | 121.2 | 109.4 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 99.17 | 86.02 | 119.0 | 117.8 | 89.45 | 118.8 | 93.75 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 98.56 | 10.15 | 38.5 | 2/2 | 39.06 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 103.7 | 966.05 | 43.9 | 2/2 | 179.7 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 165.5 | 6,057.7 | 56.6 | 2/2 | 125.0 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 98.81 | 1,013.3 | 40.2 | 2/2 | 15.62 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 123.0 | 812.94 | 49.9 | 2/2 | 140.6 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 102.2 | 493.70 | 40.5 | 2/2 | 62.50 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 108.0 | 464.37 | 45.6 | 2/2 | 117.2 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 98.25 | 10.18 | 1/1 | 100.0% | 38.5 | 15.62 | 15.902547 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 98.87 | 10.11 | 1/1 | 100.0% | 38.5 | 62.50 | 63.212404 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 38.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 38.464844/38.546875/38.505859 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 99.01 | 1,010.0 | 100/100 | 100.0% | 38.7 | 203.1 | 205.149207 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 108.4 | 922.14 | 100/100 | 100.0% | 43.9 | 156.2 | 144.085044 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 43.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 38.679688/43.929688/41.304688 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 173.6 | 5,760.0 | 1000/1000 | 100.0% | 55.9 | 93.75 | 54.000439 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 157.3 | 6,355.4 | 1000/1000 | 100.0% | 56.6 | 156.2 | 99.303446 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 56.6 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 55.941406/56.625/56.283203 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.13890724839e-16 · mean rel 2.01080295345e-16 · RMSE 7.7129848124e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 95.25 | 1,049.9 | 100/100 | 100.0% | 39.2 | 15.62 | 16.404079 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 102.4 | 976.81 | 100/100 | 100.0% | 40.2 | 15.62 | 15.26262 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 40.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 39.214844/40.226562/39.720703 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 121.8 | 820.73 | 100/100 | 100.0% | 49.9 | 140.6 | 115.414919 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 124.2 | 805.16 | 100/100 | 100.0% | 45.0 | 140.6 | 113.225185 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 49.9 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 45.035156/49.863281/47.449219 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 112.1 | 446.08 | 50/50 | 100.0% | 40.5 | 109.4 | 97.58106 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 92.37 | 541.31 | 50/50 | 100.0% | 38.1 | 15.62 | 16.915812 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 40.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 38.089844/40.496094/39.292969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 113.6 | 440.16 | 50/50 | 100.0% | 45.6 | 93.75 | 82.52975 | 0 | passed | — | — |  |
| 2 | passed | 102.3 | 488.59 | 50/50 | 100.0% | 38.9 | 140.6 | 137.414717 | 0 | passed | — | — |  |

- **errors_50 memory:** 45.6 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 38.945312/45.550781/42.248047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 14.4 KiB · 393 non-empty/non-comment-ish lines · 19 comment-ish lines · 39 blank lines · 451 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| Calc.kt | 14784 | 393 | 19 | 39 | 451 | 0d0fb5aeb9ed5dc4… |


- Artifact: `calc.jar` · 5.6 MiB · largest compiled artifact: calc.jar (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.jar | 5893651 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
