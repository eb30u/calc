# Java (`java`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `java -cp . Calc`
- **Run flags:** ["-cp", ".", "Calc"]
- **Build command:** `javac Calc.java`
- **Build flags:** ["Calc.java"]
- **Toolchain:** javac, java
- **Compiler/runtime metadata:** javac (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | "C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\java.EXE" -version |  |
| javac | javac 17.0.20.1 | passed | "C:\Program Files\Eclipse Adoptium\jdk-17.0.20.101-hotspot\bin\javac.EXE" --version |  |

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
| Working directory | implementations/java |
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
| Build time (ms) | passed | 552.3 | ms | 552.3026 | — | — | 552.3026 | 552.3026 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 55.13 | ms | 55.1274 | — | — | 55.1274 | 55.1274 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 76.78 | ms | 76.7764 | 69.80649 | 83.90595 | 82.22788 | 82.392216 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 31.25 | ms | 31.25 | 3.680747 | 96.319253 | 100.0 | 107.5 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -22.205564 | 47.205564 | 50.0 | 60.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 31.25 | ms | 31.25 | 15.379457 | 59.620543 | 59.375 | 61.875 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 8,461.8 | expr/s | 8461.79197 | 8352.344503 | 8571.239438 | 8469.544303 | 8470.233399 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 45.7 | MB | 37.835938 | 36.382441 | 42.094122 | 44.221094 | 45.381719 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 45.671875 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 7.1 KiB | bytes | 7309.0 | — | — | 7309.0 | 7309.0 | 1 | largest compiled artifact: Calc.class (5 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: Calc.class |
| Source size (bytes) | passed | 18.1 KiB | bytes | 18562.0 | — | — | 18562.0 | 18562.0 | 1 | sum of 1 source/build file(s) listed in manifest: Calc.java |
| Source LOC (lines) | passed | 511 | lines | 511.0 | — | — | 511.0 | 511.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 552.3026 | 552.3026 | 552.3026 | 552.3026 | — | — | 552.3026 | 552.3026 | 552.3026 | 552.3026 |
| cold_startup_ms | passed | 1 | 55.1274 | 55.1274 | 55.1274 | 55.1274 | — | — | 55.1274 | 55.1274 | 55.1274 | 55.1274 |
| warm_e2e_ms | passed | 5 | 76.85622 | 76.7764 | 68.1818 | 82.4333 | 5.677647 | 32.235677 | 76.7764 | 82.22788 | 82.392216 | 75.4834, 68.1818, 76.7764, 81.4062, 82.4333 |
| cpu_time_ms | passed | 5 | 50.0 | 31.25 | 15.625 | 109.375 | 37.304176 | 1391.601562 | 31.25 | 100.0 | 107.5 | 109.375, 15.625, 31.25, 31.25, 62.5 |
| cpu_user_ms | passed | 5 | 12.5 | 0.0 | 0.0 | 62.5 | 27.95085 | 781.25 | 0.0 | 50.0 | 60.0 | 62.5, 0.0, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 37.5 | 31.25 | 15.625 | 62.5 | 17.815241 | 317.382812 | 31.25 | 59.375 | 61.875 | 46.875, 15.625, 31.25, 31.25, 62.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 8461.79197 | 8461.79197 | 8453.178268 | 8470.405673 | 12.181615 | 148.391742 | 8461.79197 | 8469.544303 | 8470.233399 | 8453.178268, 8470.405673 |
| peak_memory_mb | passed | 7 | 39.238281 | 37.835938 | 37.269531 | 45.671875 | 3.08791 | 9.535187 | 37.835938 | 44.221094 | 45.381719 | 37.339844, 37.917969, 45.671875, 37.269531, 40.835938, 37.835938, 37.796875 |
| artifact_size_bytes | passed | 1 | 7309.0 | 7309.0 | 7309.0 | 7309.0 | — | — | 7309.0 | 7309.0 | 7309.0 | 7309 |
| source_size_bytes | passed | 1 | 18562.0 | 18562.0 | 18562.0 | 18562.0 | — | — | 18562.0 | 18562.0 | 18562.0 | 18562 |
| loc | passed | 1 | 511.0 | 511.0 | 511.0 | 511.0 | — | — | 511.0 | 511.0 | 511.0 | 511 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 552.3026 | 552.3026 | 552.3026 | 552.3026 | 552.3026 | 552.3026 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 55.1274 | 55.1274 | 55.1274 | 55.1274 | 55.1274 | 55.1274 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 75.4834 | 76.7764 | 81.4062 | 82.02246 | 82.22788 | 82.392216 | 5.9228 | 7.387362 | 2.539121 | 69.80649 | 83.90595 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 31.25 | 31.25 | 62.5 | 90.625 | 100.0 | 107.5 | 31.25 | 74.608352 | 16.682935 | 3.680747 | 96.319253 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 37.5 | 50.0 | 60.0 | 0.0 | 223.606798 | 12.5 | -22.205564 | 47.205564 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 31.25 | 46.875 | 56.25 | 59.375 | 61.875 | 15.625 | 47.507309 | 7.967218 | 15.379457 | 59.620543 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 8457.485119 | 8461.79197 | 8466.098822 | 8468.682932 | 8469.544303 | 8470.233399 | 8.613703 | 0.14396 | 8.613702 | 8352.344503 | 8571.239438 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 37.568359 | 37.835938 | 39.376953 | 42.770313 | 44.221094 | 45.381719 | 1.808594 | 7.869636 | 1.16712 | 36.382441 | 42.094122 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 7309.0 | 7309.0 | 7309.0 | 7309.0 | 7309.0 | 7309.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 18562.0 | 18562.0 | 18562.0 | 18562.0 | 18562.0 | 18562.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 511.0 | 511.0 | 511.0 | 511.0 | 511.0 | 511.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 55.1274, 75.4834, 68.1818, 76.7764, 81.4062

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 55.13 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 75.48 | passed | 0 | 109.4 |
| 3 | simple | warm_sample_2 | 68.18 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 76.78 | passed | 0 | 31.25 |
| 5 | simple | warm_sample_4 | 81.41 | passed | 0 | 31.25 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 76.78 | 69.81 | 83.91 | 82.23 | 68.18 | 82.43 | 31.25 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 73.90 | 62.10 | 86.28 | 85.22 | 60.12 | 87.32 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 78.22 | 60.79 | 93.38 | 90.99 | 58.11 | 92.52 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 76.53 | 13.43 | 37.3 | 2/2 | 7.81 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 72.07 | 1,387.9 | 37.9 | 2/2 | 15.62 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 118.2 | 8,461.8 | 45.7 | 2/2 | 62.50 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 72.56 | 1,379.2 | 37.3 | 2/2 | 46.88 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 91.11 | 1,141.1 | 40.8 | 2/2 | 62.50 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 80.87 | 628.80 | 37.8 | 2/2 | 39.06 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 71.73 | 697.24 | 37.8 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 89.15 | 11.22 | 1/1 | 100.0% | 37.3 | 15.62 | 17.526778 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 63.92 | 15.65 | 1/1 | 100.0% | 36.9 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 37.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 36.945312/37.339844/37.142578 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 70.79 | 1,412.7 | 100/100 | 100.0% | 37.9 | 15.62 | 22.073044 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 73.36 | 1,363.1 | 100/100 | 100.0% | 37.6 | 15.62 | 21.298434 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 37.9 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 37.632812/37.917969/37.775391 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 118.3 | 8,453.2 | 1000/1000 | 100.0% | 45.7 | 62.50 | 52.832364 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 118.1 | 8,470.4 | 1000/1000 | 100.0% | 40.5 | 62.50 | 52.940035 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 45.7 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 40.496094/45.671875/43.083984 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.13890724839e-16 · mean rel 2.01080295345e-16 · RMSE 7.7129848124e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 74.47 | 1,342.8 | 100/100 | 100.0% | 37.3 | 46.88 | 62.943289 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 70.64 | 1,415.6 | 100/100 | 100.0% | 36.8 | 46.88 | 66.357306 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 37.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 36.816406/37.269531/37.042969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 108.9 | 918.11 | 100/100 | 100.0% | 40.8 | 109.4 | 100.41783 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 73.31 | 1,364.1 | 100/100 | 100.0% | 38.0 | 15.62 | 21.314065 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 40.8 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 38.015625/40.835938/39.425781 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 70.40 | 710.21 | 50/50 | 100.0% | 37.8 | 0.000 | 0.0 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 91.34 | 547.40 | 50/50 | 100.0% | 37.8 | 78.12 | 85.530486 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 37.8 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 37.804688/37.835938/37.820313 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 70.47 | 709.50 | 50/50 | 100.0% | 37.8 | 31.25 | 44.343538 | 0 | passed | — | — |  |
| 2 | passed | 72.99 | 684.99 | 50/50 | 100.0% | 37.5 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 37.8 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 37.519531/37.796875/37.658203 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 18.1 KiB · 511 non-empty/non-comment-ish lines · 14 comment-ish lines · 40 blank lines · 565 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| Calc.java | 18562 | 511 | 14 | 40 | 565 | eba3287c3a45d1e9… |


- Artifact: `Calc.class` · 7.1 KiB · largest compiled artifact: Calc.class (5 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| Calc.class | 7309 |
| Calc$Parser.class | 5423 |
| Calc$Kind.class | 1188 |
| Calc$Token.class | 429 |
| Calc$CalcError.class | 352 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
