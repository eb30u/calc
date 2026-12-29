# COBOL (`cobol`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `D:\Polycalc\implementations\cobol\calc.exe`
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
| cobc | cobc (GnuCOBOL) 3.2.0 | passed | D:\Polycalc\.tools\cobol\bin\cobc.EXE --version |  |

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
| Build time (ms) | passed | 977.6 | ms | 977.6232 | — | — | 977.6232 | 977.6232 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 72.62 | ms | 72.6211 | — | — | 72.6211 | 72.6211 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 14.97 | ms | 14.9723 | 11.46722 | 22.44538 | 22.94762 | 24.474404 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -5.551391 | 11.801391 | 12.5 | 15.0 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 6,204.7 | expr/s | 6204.687127 | 5419.972564 | 6989.401691 | 6260.269665 | 6265.210335 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 8.4 | MB | 8.429688 | 7.648589 | 8.696277 | 8.609765 | 8.612578 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 8.613281 MB (precision_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 1.8 MiB | bytes | 1880942.0 | — | — | 1880942.0 | 1880942.0 | 1 | largest compiled artifact: libdb-18.1.dll (8 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: libdb-18.1.dll |
| Source size (bytes) | passed | 45.6 KiB | bytes | 46671.0 | — | — | 46671.0 | 46671.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.cob, build.cmd |
| Source LOC (lines) | passed | 1,221 | lines | 1221.0 | — | — | 1221.0 | 1221.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 977.6232 | 977.6232 | 977.6232 | 977.6232 | — | — | 977.6232 | 977.6232 | 977.6232 | 977.6232 |
| cold_startup_ms | passed | 1 | 72.6211 | 72.6211 | 72.6211 | 72.6211 | — | — | 72.6211 | 72.6211 | 72.6211 | 72.6211 |
| warm_e2e_ms | passed | 5 | 16.9563 | 14.9723 | 14.8023 | 24.8561 | 4.420745 | 19.542989 | 14.9723 | 22.94762 | 24.474404 | 15.3137, 14.8023, 14.9723, 24.8561, 14.8371 |
| cpu_time_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 0.0, 0.0, 0.0, 15.625, 0.0 |
| cpu_user_ms | passed | 5 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0, 0.0, 0.0, 0.0, 0.0 |
| cpu_system_ms | passed | 5 | 3.125 | 0.0 | 0.0 | 15.625 | 6.987712 | 48.828125 | 0.0 | 12.5 | 15.0 | 0.0, 0.0, 0.0, 15.625, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 6204.687127 | 6204.687127 | 6142.928752 | 6266.445503 | 87.339532 | 7628.193889 | 6204.687127 | 6260.269665 | 6265.210335 | 6142.928752, 6266.445503 |
| peak_memory_mb | passed | 7 | 8.172433 | 8.429688 | 7.34375 | 8.613281 | 0.566413 | 0.320823 | 8.429688 | 8.609765 | 8.612578 | 7.359375, 8.429688, 8.4375, 8.421875, 8.601562, 8.613281, 7.34375 |
| artifact_size_bytes | passed | 1 | 1880942.0 | 1880942.0 | 1880942.0 | 1880942.0 | — | — | 1880942.0 | 1880942.0 | 1880942.0 | 1880942 |
| source_size_bytes | passed | 1 | 46671.0 | 46671.0 | 46671.0 | 46671.0 | — | — | 46671.0 | 46671.0 | 46671.0 | 46671 |
| loc | passed | 1 | 1221.0 | 1221.0 | 1221.0 | 1221.0 | — | — | 1221.0 | 1221.0 | 1221.0 | 1221 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 977.6232 | 977.6232 | 977.6232 | 977.6232 | 977.6232 | 977.6232 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 72.6211 | 72.6211 | 72.6211 | 72.6211 | 72.6211 | 72.6211 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 14.8371 | 14.9723 | 15.3137 | 21.03914 | 22.94762 | 24.474404 | 0.4766 | 26.071403 | 1.977017 | 11.46722 | 22.44538 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 0.0 | 9.375 | 12.5 | 15.0 | 0.0 | 223.606798 | 3.125 | -5.551391 | 11.801391 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 6173.80794 | 6204.687127 | 6235.566315 | 6254.093828 | 6260.269665 | 6265.210335 | 61.758376 | 1.407638 | 61.758376 | 5419.972564 | 6989.401691 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 7.890625 | 8.429688 | 8.519531 | 8.60625 | 8.609765 | 8.612578 | 0.628906 | 6.930771 | 0.214084 | 7.648589 | 8.696277 | t-distribution df=n-1 (two-sided 95%) |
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

- Durations (ms): 72.6211, 15.3137, 14.8023, 14.9723, 24.8561

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 72.62 | passed | 0 | 0.000 |
| 2 | simple | warm_sample_1 | 15.31 | passed | 0 | 0.000 |
| 3 | simple | warm_sample_2 | 14.80 | passed | 0 | 0.000 |
| 4 | simple | warm_sample_3 | 14.97 | passed | 0 | 0.000 |
| 5 | simple | warm_sample_4 | 24.86 | passed | 0 | 15.62 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 14.97 | 11.47 | 22.45 | 22.95 | 14.80 | 24.86 | 0.000 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 19.46 | 11.11 | 31.14 | 32.04 | 15.42 | 35.05 | 0.000 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 14.98 | 12.27 | 24.76 | 24.40 | 14.78 | 24.66 | 0.000 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 16.75 | 60.61 | 7.4 | 2/2 | 0.000 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 33.12 | 3,019.8 | 8.4 | 2/2 | 7.81 | 1.70530256582e-13 | 1.44328993201e-15 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 161.2 | 6,204.7 | 8.4 | 2/2 | 148.4 | 1.70530256582e-13 | 1.44328993201e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 66.99 | 1,494.0 | 8.4 | 2/2 | 54.69 | 7.1054273576e-15 | 5.98943079061e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 48.67 | 2,072.9 | 8.6 | 2/2 | 23.44 | 1.13686837722e-13 | 9.96379606644e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 28.73 | 1,761.5 | 8.6 | 2/2 | 23.44 | 7.1054273576e-15 | 1.11022280258e-15 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 17.90 | 2,793.7 | 7.3 | 2/2 | 0.000 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 18.79 | 53.22 | 1/1 | 100.0% | 7.3 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 14.70 | 68.01 | 1/1 | 100.0% | 7.4 | 0.000 | 0.0 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 7.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.28125/7.359375/7.320312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 1.44328993201e-15 · mean abs 3.01064728703e-15 · mean rel 1.13204429898e-16 · RMSE 1.75273074591e-14 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 32.60 | 3,067.4 | 100/100 | 100.0% | 8.4 | 15.62 | 47.92739 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |
| 2 | passed | 33.64 | 2,972.3 | 100/100 | 100.0% | 7.4 | 0.000 | 0.0 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |

- **mixed_100 memory:** 8.4 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 7.414062/8.429688/7.921875 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 1.70530256582e-13 · max rel 1.44328993201e-15 · mean abs 2.03289535262e-15 · mean rel 9.65665642738e-17 · RMSE 1.08739403582e-14 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 162.8 | 6,142.9 | 1000/1000 | 100.0% | 8.4 | 156.2 | 95.983262 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |
| 2 | passed | 159.6 | 6,266.4 | 1000/1000 | 100.0% | 8.4 | 140.6 | 88.12189 | 0 | passed | 1.70530256582e-13 | 1.44328993201e-15 |  |

- **mixed_1000 memory:** 8.4 MB · status `passed` · polls 17 · repeats 2 · repeat min/max/mean 8.433594/8.4375/8.435547 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 5.98943079061e-15 · mean abs 6.18011905803e-16 · mean rel 4.22563993746e-16 · RMSE 1.39312422933e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 65.05 | 1,537.4 | 100/100 | 100.0% | 8.4 | 46.88 | 72.063388 | 0 | passed | 7.1054273576e-15 | 5.98943079061e-15 |  |
| 2 | passed | 68.94 | 1,450.6 | 100/100 | 100.0% | 8.4 | 62.50 | 90.661042 | 0 | passed | 7.1054273576e-15 | 5.98943079061e-15 |  |

- **trig_100 memory:** 8.4 MB · status `passed` · polls 6 · repeats 2 · repeat min/max/mean 8.417969/8.421875/8.419922 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.13686837722e-13 · max rel 9.96379606644e-16 · mean abs 9.58065224377e-15 · mean rel 2.32270481998e-16 · RMSE 2.86423963984e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 53.23 | 1,878.5 | 100/100 | 100.0% | 8.6 | 31.25 | 58.703746 | 0 | passed | 1.13686837722e-13 | 9.96379606644e-16 |  |
| 2 | passed | 44.10 | 2,267.3 | 100/100 | 100.0% | 8.4 | 15.62 | 35.426822 | 0 | passed | 1.13686837722e-13 | 9.96379606644e-16 |  |

- **nested_100 memory:** 8.6 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 8.421875/8.601562/8.511719 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 1.11022280258e-15 · mean abs 2.66796797234e-16 · mean rel 1.24320579868e-16 · RMSE 1.03385204851e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 25.58 | 1,954.9 | 50/50 | 100.0% | 8.5 | 15.62 | 61.091953 | 0 | passed | 7.1054273576e-15 | 1.11022280258e-15 |  |
| 2 | passed | 31.89 | 1,568.1 | 50/50 | 100.0% | 8.6 | 31.25 | 98.005702 | 0 | passed | 7.1054273576e-15 | 1.11022280258e-15 |  |

- **precision_50 memory:** 8.6 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 8.46875/8.613281/8.541016 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 17.62 | 2,838.1 | 50/50 | 100.0% | 7.3 | 0.000 | 0.0 | 0 | passed | — | — |  |
| 2 | passed | 18.19 | 2,749.4 | 50/50 | 100.0% | 7.3 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 7.3 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 7.289062/7.34375/7.316406 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
