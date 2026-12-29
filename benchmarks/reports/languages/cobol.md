# COBOL (`cobol`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\cobol\calc.exe"`
- **Run flags:** []
- **Build command:** `cmd /c build.cmd`
- **Build flags:** ["/c", "build.cmd"]
- **Toolchain:** cobc
- **Compiler/runtime metadata:** cobc (GnuCOBOL) (compiler, version 3.2.0)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** Compiled with GnuCOBOL 3.2.0 (-x -free -O2) using COMP-2 (double) arithmetic. build.cmd calls .tools/cobol/set_env.cmd and copies the GnuCOBOL runtime DLLs beside calc.exe so calc.exe runs directly with no environment setup. Stdin lines are read via static C getchar calls.

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| cobc | cobc (GnuCOBOL) 3.2.0 | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\cobol\bin\cobc.EXE" --version |  |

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
| Working directory | implementations/cobol |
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
| Build time (ms) | passed | 945.8 | ms | 945.7773 | — | — | 945.7773 | 945.7773 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 68.12 | ms | 68.122 | — | — | 68.122 | 68.122 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 14.47 | ms | 14.4719 | 14.155379 | 15.047861 | 15.09042 | 15.204724 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 0.000 | ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 5,859.7 | expr/s | 5859.695575 | 5570.751251 | 6148.6399 | 5880.161946 | 5881.981179 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 8.6 | MB | 8.410156 | 7.658782 | 8.629164 | 8.623437 | 8.630937 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 8.632812 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 1.8 MiB | bytes | 1880942.0 | — | — | 1880942.0 | 1880942.0 | 1 | largest compiled artifact: libdb-18.1.dll (8 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: libdb-18.1.dll |
| Source size (bytes) | passed | 45.6 KiB | bytes | 46671.0 | — | — | 46671.0 | 46671.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.cob, build.cmd |
| Source LOC (lines) | passed | 1,221 | lines | 1221.0 | — | — | 1221.0 | 1221.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 945.7773 | 945.7773 | 945.7773 | 945.7773 | — | — | 945.7773 | 945.7773 | 945.7773 | 945.7773 |
| cold_startup_ms | passed | 1 | 68.122 | 68.122 | 68.122 | 68.122 | — | — | 68.122 | 68.122 | 68.122 | 68.122 |
| warm_e2e_ms | passed | 5 | 14.60162 | 14.4719 | 14.3369 | 15.2333 | 0.359389 | 0.129161 | 14.4719 | 15.09042 | 15.204724 | 14.4471, 14.4719, 15.2333, 14.3369, 14.5189 |
| cpu_time_ms | passed | 5 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0, 0.0, 0.0, 0.0, 0.0 |
| cpu_user_ms | passed | 5 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0, 0.0, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0, 0.0, 0.0, 0.0, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 5859.695575 | 5859.695575 | 5836.955164 | 5882.435987 | 32.159798 | 1034.25263 | 5859.695575 | 5880.161946 | 5881.981179 | 5882.435987, 5836.955164 |
| peak_memory_mb | passed | 7 | 8.143973 | 8.410156 | 7.566406 | 8.632812 | 0.524619 | 0.275225 | 8.410156 | 8.623437 | 8.630937 | 7.605469, 7.566406, 8.632812, 8.410156, 8.601562, 8.597656, 7.59375 |
| artifact_size_bytes | passed | 1 | 1880942.0 | 1880942.0 | 1880942.0 | 1880942.0 | — | — | 1880942.0 | 1880942.0 | 1880942.0 | 1880942 |
| source_size_bytes | passed | 1 | 46671.0 | 46671.0 | 46671.0 | 46671.0 | — | — | 46671.0 | 46671.0 | 46671.0 | 46671 |
| loc | passed | 1 | 1221.0 | 1221.0 | 1221.0 | 1221.0 | — | — | 1221.0 | 1221.0 | 1221.0 | 1221 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 945.7773 | 945.7773 | 945.7773 | 945.7773 | 945.7773 | 945.7773 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 68.122 | 68.122 | 68.122 | 68.122 | 68.122 | 68.122 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 14.4471 | 14.4719 | 14.5189 | 14.94754 | 15.09042 | 15.204724 | 0.0718 | 2.461297 | 0.160724 | 14.155379 | 15.047861 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 5848.32537 | 5859.695575 | 5871.065781 | 5877.887905 | 5880.161946 | 5881.981179 | 22.740411 | 0.548831 | 22.740411 | 5570.751251 | 6148.6399 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 7.599609 | 8.410156 | 8.599609 | 8.614062 | 8.623437 | 8.630937 | 1.0 | 6.441803 | 0.198287 | 7.658782 | 8.629164 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 1880942.0 | 1880942.0 | 1880942.0 | 1880942.0 | 1880942.0 | 1880942.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 46671.0 | 46671.0 | 46671.0 | 46671.0 | 46671.0 | 46671.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 1221.0 | 1221.0 | 1221.0 | 1221.0 | 1221.0 | 1221.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 68.122, 14.4471, 14.4719, 15.2333, 14.3369

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 68.12 | passed | 0 | 0.000 |
| 2 | simple | warm_sample_1 | 14.45 | passed | 0 | 0.000 |
| 3 | simple | warm_sample_2 | 14.47 | passed | 0 | 0.000 |
| 4 | simple | warm_sample_3 | 15.23 | passed | 0 | 0.000 |
| 5 | simple | warm_sample_4 | 14.34 | passed | 0 | 0.000 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 14.47 | 14.16 | 15.05 | 15.09 | 14.34 | 15.23 | 0.000 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 15.60 | 13.68 | 19.08 | 19.33 | 15.16 | 20.25 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 18.82 | 10.18 | 31.11 | 32.07 | 14.62 | 35.15 | 46.88 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 20.35 | 50.54 | 7.6 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 36.04 | 2,780.0 | 7.6 | 2/2 | 39.06 | 1.70530256582e-13 | 1.44328993201e-15 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 170.7 | 5,859.7 | 8.6 | 2/2 | 156.2 | 1.70530256582e-13 | 1.44328993201e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 74.85 | 1,337.6 | 8.4 | 2/2 | 54.69 | 7.1054273576e-15 | 5.98943079061e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 57.93 | 1,740.9 | 8.6 | 2/2 | 46.88 | 1.13686837722e-13 | 9.96379606644e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 39.41 | 1,320.2 | 8.6 | 2/2 | 39.06 | 7.1054273576e-15 | 1.11022280258e-15 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 22.11 | 2,263.5 | 7.6 | 2/2 | 7.81 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 23.72 | 42.17 | 1/1 | 100.0% | 7.6 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 16.98 | 58.91 | 1/1 | 100.0% | 7.6 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 7.6 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.601562/7.605469/7.603516 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 1.44328993201e-15 · mean abs 3.01064728703e-15 · mean rel 1.13204429898e-16 · RMSE 1.75273074591e-14 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 37.60 | 2,659.7 | 100/100 | 100.0% | 7.6 | 46.88 | 124.674185 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |
| 2 | passed | 34.48 | 2,900.3 | 100/100 | 100.0% | 7.6 | 31.25 | 90.635668 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |

- **mixed_100 memory:** 7.6 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.558594/7.566406/7.5625 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 1.70530256582e-13 · max rel 1.44328993201e-15 · mean abs 2.03289535262e-15 · mean rel 9.65665642738e-17 · RMSE 1.08739403582e-14 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 170.0 | 5,882.4 | 1000/1000 | 100.0% | 8.6 | 156.2 | 91.913062 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |
| 2 | passed | 171.3 | 5,837.0 | 1000/1000 | 100.0% | 8.4 | 156.2 | 91.202424 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |

- **mixed_1000 memory:** 8.6 MB · status `passed` · polls 14 · repeats 2 · repeat min/max/mean 8.425781/8.632812/8.529297 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 5.98943079061e-15 · mean abs 6.18011905803e-16 · mean rel 4.22563993746e-16 · RMSE 1.39312422933e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 72.21 | 1,384.8 | 100/100 | 100.0% | 8.4 | 62.50 | 86.550712 | 0 | passed | 7.1054273576e-15 | 5.98943079061e-15 |  |
| 2 | passed | 77.49 | 1,290.5 | 100/100 | 100.0% | 8.4 | 46.88 | 60.490505 | 0 | passed | 7.1054273576e-15 | 5.98943079061e-15 |  |

- **trig_100 memory:** 8.4 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 8.402344/8.410156/8.40625 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.13686837722e-13 · max rel 9.96379606644e-16 · mean abs 9.58065224377e-15 · mean rel 2.32270481998e-16 · RMSE 2.86423963984e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.23 | 1,581.6 | 100/100 | 100.0% | 8.6 | 46.88 | 74.137279 | 0 | passed | 1.13686837722e-13 | 9.96379606644e-16 |  |
| 2 | passed | 52.63 | 1,900.2 | 100/100 | 100.0% | 8.4 | 46.88 | 89.072619 | 0 | passed | 1.13686837722e-13 | 9.96379606644e-16 |  |

- **nested_100 memory:** 8.6 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 8.394531/8.601562/8.498047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 1.11022280258e-15 · mean abs 2.66796797234e-16 · mean rel 1.24320579868e-16 · RMSE 1.03385204851e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 47.18 | 1,059.7 | 50/50 | 100.0% | 8.6 | 62.50 | 132.466894 | 0 | passed | 7.1054273576e-15 | 1.11022280258e-15 |  |
| 2 | passed | 31.63 | 1,580.7 | 50/50 | 100.0% | 8.4 | 15.62 | 49.396493 | 0 | passed | 7.1054273576e-15 | 1.11022280258e-15 |  |

- **precision_50 memory:** 8.6 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 8.398438/8.597656/8.498047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 22.73 | 2,200.1 | 50/50 | 100.0% | 7.6 | 15.62 | 68.75264 | 0 | passed | — | — |  |
| 2 | passed | 21.49 | 2,326.9 | 50/50 | 100.0% | 7.5 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 7.6 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.515625/7.59375/7.554688 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.70530256582e-13 · max rel 5.98943079061e-15 · max RMSE 2.86423963984e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 45.6 KiB · 1,221 non-empty/non-comment-ish lines · 0 comment-ish lines · 50 blank lines · 1,271 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.cob | 46319 | 1210 | 0 | 50 | 1260 | 909c3c920539c390… |
| build.cmd | 352 | 11 | 0 | 0 | 11 | 8f38707812fedef5… |


- Artifact: `libdb-18.1.dll` · 1.8 MiB · largest compiled artifact: libdb-18.1.dll (8 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| libdb-18.1.dll | 1880942 |
| libiconv-2.dll | 1023991 |
| libcob-4.dll | 606590 |
| libgmp-10.dll | 568432 |
| pdcurses.dll | 185615 |
| libgcc_s_dw2-1.dll | 126207 |
| libintl-8.dll | 124498 |
| calc.exe | 70034 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
