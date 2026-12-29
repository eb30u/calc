# Scala (`scala`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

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
| Build time (ms) | passed | 1,140.6 | ms | 1140.5721 | — | — | 1140.5721 | 1140.5721 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 183.5 | ms | 183.5371 | — | — | 183.5371 | 183.5371 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 171.5 | ms | 171.5253 | 166.571674 | 173.541126 | 172.30306 | 172.451172 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 203.1 | ms | 203.125 | 149.993173 | 256.256827 | 256.25 | 263.75 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 140.6 | ms | 140.625 | 99.508913 | 187.991087 | 190.625 | 200.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 62.50 | ms | 62.5 | 43.142959 | 75.607041 | 75.0 | 77.5 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 4,506.0 | expr/s | 4506.012007 | 1885.947306 | 7126.076708 | 4691.595215 | 4708.0915 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 57.5 | MB | 57.101562 | 55.918101 | 58.10422 | 58.452343 | 58.793594 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 58.878906 MB (nested_100); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 6.9 MiB | bytes | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 1 | largest compiled artifact: calc.jar (20 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.jar |
| Source size (bytes) | passed | 13.8 KiB | bytes | 14177.0 | — | — | 14177.0 | 14177.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.scala |
| Source LOC (lines) | passed | 357 | lines | 357.0 | — | — | 357.0 | 357.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1140.5721 | 1140.5721 | 1140.5721 | 1140.5721 | — | — | 1140.5721 | 1140.5721 | 1140.5721 | 1140.5721 |
| cold_startup_ms | passed | 1 | 183.5371 | 183.5371 | 183.5371 | 183.5371 | — | — | 183.5371 | 183.5371 | 183.5371 | 183.5371 |
| warm_e2e_ms | passed | 5 | 170.0564 | 171.5253 | 165.5434 | 172.4882 | 2.806497 | 7.876426 | 171.5253 | 172.30306 | 172.451172 | 171.5625, 171.5253, 165.5434, 172.4882, 169.1626 |
| cpu_time_ms | passed | 5 | 203.125 | 203.125 | 156.25 | 265.625 | 42.790825 | 1831.054688 | 203.125 | 256.25 | 263.75 | 218.75, 171.875, 156.25, 203.125, 265.625 |
| cpu_user_ms | passed | 5 | 143.75 | 140.625 | 109.375 | 203.125 | 35.630482 | 1269.53125 | 140.625 | 190.625 | 200.625 | 140.625, 125.0, 109.375, 140.625, 203.125 |
| cpu_system_ms | passed | 5 | 59.375 | 62.5 | 46.875 | 78.125 | 13.072813 | 170.898438 | 62.5 | 75.0 | 77.5 | 78.125, 46.875, 46.875, 62.5, 62.5 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 4506.012007 | 4506.012007 | 4299.808443 | 4712.215571 | 291.615877 | 85039.819613 | 4506.012007 | 4691.595215 | 4708.0915 | 4712.215571, 4299.808443 |
| peak_memory_mb | passed | 7 | 57.01116 | 57.101562 | 55.007812 | 58.878906 | 1.181883 | 1.396848 | 57.101562 | 58.452343 | 58.793594 | 55.007812, 56.949219, 57.457031, 57.394531, 58.878906, 57.101562, 56.289062 |
| artifact_size_bytes | passed | 1 | 7194562.0 | 7194562.0 | 7194562.0 | 7194562.0 | — | — | 7194562.0 | 7194562.0 | 7194562.0 | 7194562 |
| source_size_bytes | passed | 1 | 14177.0 | 14177.0 | 14177.0 | 14177.0 | — | — | 14177.0 | 14177.0 | 14177.0 | 14177 |
| loc | passed | 1 | 357.0 | 357.0 | 357.0 | 357.0 | — | — | 357.0 | 357.0 | 357.0 | 357 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1140.5721 | 1140.5721 | 1140.5721 | 1140.5721 | 1140.5721 | 1140.5721 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 183.5371 | 183.5371 | 183.5371 | 183.5371 | 183.5371 | 183.5371 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 169.1626 | 171.5253 | 171.5625 | 172.11792 | 172.30306 | 172.451172 | 2.3999 | 1.650333 | 1.255104 | 166.571674 | 173.541126 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 171.875 | 203.125 | 218.75 | 246.875 | 256.25 | 263.75 | 46.875 | 21.066252 | 19.136639 | 149.993173 | 256.256827 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 125.0 | 140.625 | 140.625 | 178.125 | 190.625 | 200.625 | 15.625 | 24.786422 | 15.934436 | 99.508913 | 187.991087 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 46.875 | 62.5 | 62.5 | 71.875 | 75.0 | 77.5 | 15.625 | 22.017369 | 5.84634 | 43.142959 | 75.607041 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 4402.910225 | 4506.012007 | 4609.113789 | 4670.974858 | 4691.595215 | 4708.0915 | 206.203564 | 6.471707 | 206.203564 | 1885.947306 | 7126.076708 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 56.619141 | 57.101562 | 57.425781 | 58.025781 | 58.452343 | 58.793594 | 0.806641 | 2.073073 | 0.44671 | 55.918101 | 58.10422 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 183.5371, 171.5625, 171.5253, 165.5434, 172.4882

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 183.5 | passed | 0 | 234.4 |
| 2 | simple | warm_sample_1 | 171.6 | passed | 0 | 218.8 |
| 3 | simple | warm_sample_2 | 171.5 | passed | 0 | 171.9 |
| 4 | simple | warm_sample_3 | 165.5 | passed | 0 | 156.2 |
| 5 | simple | warm_sample_4 | 172.5 | passed | 0 | 203.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 171.5 | 166.6 | 173.5 | 172.3 | 165.5 | 172.5 | 203.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 171.8 | 160.8 | 175.9 | 173.4 | 161.5 | 173.4 | 250.0 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 153.2 | 147.7 | 172.8 | 171.3 | 152.4 | 171.3 | 187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 183.8 | 5.45 | 55.0 | 2/2 | 179.7 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 181.2 | 553.12 | 56.9 | 2/2 | 257.8 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 222.4 | 4,506.0 | 57.5 | 2/2 | 296.9 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 168.9 | 592.12 | 57.4 | 2/2 | 203.1 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 193.5 | 517.02 | 58.9 | 2/2 | 164.1 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 164.9 | 303.39 | 57.1 | 2/2 | 250.0 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 164.4 | 304.07 | 56.3 | 2/2 | 203.1 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 176.1 | 5.68 | 1/1 | 100.0% | 48.2 | 187.5 | 106.47172 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 191.6 | 5.22 | 1/1 | 100.0% | 55.0 | 171.9 | 89.72305 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 55.0 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 48.242188/55.007812/51.625 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.02056207508e-16 · mean rel 3.57652630662e-17 · RMSE 5.82049443155e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 173.0 | 577.99 | 100/100 | 100.0% | 49.6 | 312.5 | 180.620386 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 189.3 | 528.26 | 100/100 | 100.0% | 56.9 | 203.1 | 107.302882 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 56.9 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 49.617188/56.949219/53.283203 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.42001399988e-16 · mean rel 3.37492013853e-17 · RMSE 1.82813638616e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 212.2 | 4,712.2 | 1000/1000 | 100.0% | 56.4 | 359.4 | 169.345247 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 232.6 | 4,299.8 | 1000/1000 | 100.0% | 57.5 | 234.4 | 100.77676 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 57.5 MB · status `passed` · polls 8 · repeats 2 · repeat min/max/mean 56.410156/57.457031/56.933594 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.16111170888e-16 · mean rel 2.02237461222e-16 · RMSE 7.71618030653e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 170.6 | 586.12 | 100/100 | 100.0% | 55.1 | 203.1 | 119.055225 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 167.2 | 598.12 | 100/100 | 100.0% | 57.4 | 203.1 | 121.493002 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 57.4 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 55.109375/57.394531/56.251953 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.0225288378e-15 · mean rel 5.378687983e-17 · RMSE 1.8283600292e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 197.3 | 506.93 | 100/100 | 100.0% | 58.9 | 125.0 | 63.366859 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 189.7 | 527.11 | 100/100 | 100.0% | 58.7 | 203.1 | 107.069908 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 58.9 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 58.738281/58.878906/58.808594 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 162.0 | 308.71 | 50/50 | 100.0% | 57.1 | 265.6 | 164.000368 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 167.7 | 298.08 | 50/50 | 100.0% | 50.0 | 234.4 | 139.726086 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 57.1 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 49.957031/57.101562/53.529297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 163.1 | 306.64 | 50/50 | 100.0% | 51.9 | 218.8 | 134.153155 | 0 | passed | — | — |  |
| 2 | passed | 165.8 | 301.51 | 50/50 | 100.0% | 56.3 | 187.5 | 113.067736 | 0 | passed | — | — |  |

- **errors_50 memory:** 56.3 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 51.910156/56.289062/54.099609 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
