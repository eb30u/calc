# Java (`java`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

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
| java | openjdk version "17.0.20.1" 2026-08-18 | passed | D:\Polycalc\.tools\portable\jdk17\bin\java.EXE -version |  |
| javac | javac 17.0.20.1 | passed | D:\Polycalc\.tools\portable\jdk17\bin\javac.EXE --version |  |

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
| Build time (ms) | passed | 454.9 | ms | 454.9446 | — | — | 454.9446 | 454.9446 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 54.09 | ms | 54.0945 | — | — | 54.0945 | 54.0945 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 49.84 | ms | 49.8361 | 48.102093 | 52.637907 | 52.74498 | 53.078756 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 27.495904 | 91.254096 | 90.625 | 93.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 31.25 | ms | 31.25 | -0.651333 | 56.901333 | 56.25 | 61.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 31.25 | ms | 31.25 | 17.531421 | 44.968579 | 43.75 | 46.25 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 10,943.1 | expr/s | 10943.065801 | -2034.017692 | 23920.149293 | 11862.252559 | 11943.958049 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 47.3 | MB | 37.949219 | 35.52351 | 42.693008 | 45.072656 | 46.852031 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 47.296875 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 7.1 KiB | bytes | 7309.0 | — | — | 7309.0 | 7309.0 | 1 | largest compiled artifact: Calc.class (5 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: Calc.class |
| Source size (bytes) | passed | 18.1 KiB | bytes | 18562.0 | — | — | 18562.0 | 18562.0 | 1 | sum of 1 source/build file(s) listed in manifest: Calc.java |
| Source LOC (lines) | passed | 511 | lines | 511.0 | — | — | 511.0 | 511.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 454.9446 | 454.9446 | 454.9446 | 454.9446 | — | — | 454.9446 | 454.9446 | 454.9446 | 454.9446 |
| cold_startup_ms | passed | 1 | 54.0945 | 54.0945 | 54.0945 | 54.0945 | — | — | 54.0945 | 54.0945 | 54.0945 | 54.0945 |
| warm_e2e_ms | passed | 5 | 50.37 | 49.8361 | 48.4573 | 53.1622 | 1.826506 | 3.336125 | 49.8361 | 52.74498 | 53.078756 | 49.3183, 53.1622, 51.0761, 49.8361, 48.4573 |
| cpu_time_ms | passed | 5 | 59.375 | 46.875 | 31.25 | 93.75 | 25.674495 | 659.179688 | 46.875 | 90.625 | 93.125 | 46.875, 78.125, 46.875, 31.25, 93.75 |
| cpu_user_ms | passed | 5 | 28.125 | 31.25 | 0.0 | 62.5 | 23.17562 | 537.109375 | 31.25 | 56.25 | 61.25 | 31.25, 31.25, 15.625, 0.0, 62.5 |
| cpu_system_ms | passed | 5 | 31.25 | 31.25 | 15.625 | 46.875 | 11.048543 | 122.070312 | 31.25 | 43.75 | 46.25 | 15.625, 46.875, 31.25, 31.25, 31.25 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 10943.065801 | 10943.065801 | 9921.74718 | 11964.384421 | 1444.362645 | 2086183.44916 | 10943.065801 | 11862.252559 | 11943.958049 | 9921.74718, 11964.384421 |
| peak_memory_mb | passed | 7 | 39.108259 | 37.949219 | 35.070312 | 47.296875 | 3.87605 | 15.023767 | 37.949219 | 45.072656 | 46.852031 | 35.070312, 37.949219, 47.296875, 38.125, 39.882812, 37.6875, 37.746094 |
| artifact_size_bytes | passed | 1 | 7309.0 | 7309.0 | 7309.0 | 7309.0 | — | — | 7309.0 | 7309.0 | 7309.0 | 7309 |
| source_size_bytes | passed | 1 | 18562.0 | 18562.0 | 18562.0 | 18562.0 | — | — | 18562.0 | 18562.0 | 18562.0 | 18562 |
| loc | passed | 1 | 511.0 | 511.0 | 511.0 | 511.0 | — | — | 511.0 | 511.0 | 511.0 | 511 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 454.9446 | 454.9446 | 454.9446 | 454.9446 | 454.9446 | 454.9446 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 54.0945 | 54.0945 | 54.0945 | 54.0945 | 54.0945 | 54.0945 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 49.3183 | 49.8361 | 51.0761 | 52.32776 | 52.74498 | 53.078756 | 1.7578 | 3.626179 | 0.816838 | 48.102093 | 52.637907 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 46.875 | 46.875 | 78.125 | 87.5 | 90.625 | 93.125 | 31.25 | 43.241255 | 11.481983 | 27.495904 | 91.254096 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 31.25 | 31.25 | 50.0 | 56.25 | 61.25 | 15.625 | 82.402205 | 10.364452 | -0.651333 | 56.901333 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 31.25 | 31.25 | 40.625 | 43.75 | 46.25 | 0.0 | 35.355339 | 4.941059 | 17.531421 | 44.968579 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 10432.40649 | 10943.065801 | 11453.725111 | 11760.120697 | 11862.252559 | 11943.958049 | 1021.318621 | 13.198885 | 1021.318621 | -2034.017692 | 23920.149293 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 37.716797 | 37.949219 | 39.003906 | 42.848437 | 45.072656 | 46.852031 | 1.287109 | 9.911079 | 1.465009 | 35.52351 | 42.693008 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 54.0945, 49.3183, 53.1622, 51.0761, 49.8361

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 54.09 | passed | 0 | 31.25 |
| 2 | simple | warm_sample_1 | 49.32 | passed | 0 | 46.88 |
| 3 | simple | warm_sample_2 | 53.16 | passed | 0 | 78.12 |
| 4 | simple | warm_sample_3 | 51.08 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 49.84 | passed | 0 | 31.25 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 49.84 | 48.10 | 52.64 | 52.74 | 48.46 | 53.16 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 53.00 | 44.45 | 68.80 | 69.97 | 48.60 | 72.87 | 62.50 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 51.64 | 50.08 | 55.61 | 55.89 | 51.22 | 56.50 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 51.55 | 19.41 | 35.1 | 2/2 | 39.06 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 74.25 | 1,350.2 | 37.9 | 2/2 | 78.12 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 92.19 | 10,943.1 | 47.3 | 2/2 | 101.6 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 59.77 | 1,674.6 | 38.1 | 2/2 | 46.88 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 81.20 | 1,232.4 | 39.9 | 2/2 | 54.69 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 59.93 | 834.64 | 37.7 | 2/2 | 54.69 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 60.47 | 828.83 | 37.7 | 2/2 | 54.69 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 52.80 | 18.94 | 1/1 | 100.0% | 34.7 | 31.25 | 59.1874 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 50.29 | 19.88 | 1/1 | 100.0% | 35.1 | 46.88 | 93.202528 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 35.1 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 34.683594/35.070312/34.876953 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 77.95 | 1,282.8 | 100/100 | 100.0% | 37.9 | 109.4 | 140.308544 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 70.55 | 1,417.5 | 100/100 | 100.0% | 37.7 | 46.88 | 66.44676 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 37.9 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 37.734375/37.949219/37.841797 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 100.8 | 9,921.7 | 1000/1000 | 100.0% | 47.3 | 62.50 | 62.01092 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 83.58 | 11,964.4 | 1000/1000 | 100.0% | 43.7 | 140.6 | 168.249156 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 47.3 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 43.695312/47.296875/45.496094 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.13890724839e-16 · mean rel 2.01080295345e-16 · RMSE 7.7129848124e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.97 | 1,725.1 | 100/100 | 100.0% | 38.1 | 46.88 | 80.86344 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 61.57 | 1,624.0 | 100/100 | 100.0% | 37.7 | 46.88 | 76.126798 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 38.1 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 37.742188/38.125/37.933594 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 83.30 | 1,200.4 | 100/100 | 100.0% | 39.2 | 62.50 | 75.02758 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 79.10 | 1,264.3 | 100/100 | 100.0% | 39.9 | 46.88 | 59.263127 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 39.9 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 39.167969/39.882812/39.525391 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 58.74 | 851.20 | 50/50 | 100.0% | 37.6 | 46.88 | 79.80041 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 61.12 | 818.09 | 50/50 | 100.0% | 37.7 | 62.50 | 102.260698 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 37.7 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 37.621094/37.6875/37.654297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.43 | 788.22 | 50/50 | 100.0% | 37.1 | 62.50 | 98.526982 | 0 | passed | — | — |  |
| 2 | passed | 57.51 | 869.44 | 50/50 | 100.0% | 37.7 | 46.88 | 81.510115 | 0 | passed | — | — |  |

- **errors_50 memory:** 37.7 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 37.089844/37.746094/37.417969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
