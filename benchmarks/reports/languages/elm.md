# Elm (`elm`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node run.js`
- **Run flags:** ["run.js"]
- **Build command:** `cmd /c elm make src/Main.elm --output=main.js`
- **Build flags:** ["/c", "elm", "make", "src/Main.elm", "--output=main.js"]
- **Toolchain:** elm, node
- **Compiler/runtime metadata:** Elm (compiler, version 0.19.3)
- **Dependencies:** elm/core, elm/json
- **Manifest notes:** All tokenizing, parsing, numeric domain/error checks, CLI flag handling, and stdin batch/directive logic are written in Elm in src/Main.elm (Platform.worker with ports). run.js is a thin Node transport/CLI shim that reads argv and stdin, exchanges a single JSON request/response over ports, writes stdout/stderr, and sets the exit code. Build uses Elm 0.19.3 with elm/core and elm/json; Elm's DEV-mode banner is filtered out of stderr by run.js so exact 'Error: <kind>' output is preserved.

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| elm | 0.19.3 | passed | D:\Polycalc\.env\npm\node_modules\.bin\elm.CMD --version |  |
| node | v24.13.0 | passed | D:\Polycalc\.tools\portable\nodejs\node.EXE --version |  |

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
| Working directory | implementations/elm |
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
| Build time (ms) | passed | 131.8 | ms | 131.7554 | — | — | 131.7554 | 131.7554 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 42.85 | ms | 42.8535 | — | — | 42.8535 | 42.8535 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 39.83 | ms | 39.8262 | 38.120887 | 43.302353 | 43.5645 | 44.08706 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | 11.248635 | 32.501365 | 31.25 | 31.25 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | -3.732041 | 28.732041 | 28.125 | 30.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 0.000 | ms | 0.0 | -7.977782 | 26.727782 | 28.125 | 30.625 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 9,073.5 | expr/s | 9073.451737 | 9039.402152 | 9107.501323 | 9075.863522 | 9076.077903 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 44.0 | MB | 37.871094 | 33.96532 | 41.348297 | 43.102344 | 43.792344 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 43.964844 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 25.8 KiB | bytes | 26390.0 | — | — | 26390.0 | 26390.0 | 1 | sum of 3 source/build file(s) listed in manifest: src/Main.elm, elm.json, run.js |
| Source LOC (lines) | passed | 802 | lines | 802.0 | — | — | 802.0 | 802.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 131.7554 | 131.7554 | 131.7554 | 131.7554 | — | — | 131.7554 | 131.7554 | 131.7554 | 131.7554 |
| cold_startup_ms | passed | 1 | 42.8535 | 42.8535 | 42.8535 | 42.8535 | — | — | 42.8535 | 42.8535 | 42.8535 | 42.8535 |
| warm_e2e_ms | passed | 5 | 40.71162 | 39.8262 | 38.9748 | 44.2177 | 2.086501 | 4.353486 | 39.8262 | 43.5645 | 44.08706 | 39.5877, 40.9517, 38.9748, 44.2177, 39.8262 |
| cpu_time_ms | passed | 5 | 21.875 | 15.625 | 15.625 | 31.25 | 8.558165 | 73.242188 | 15.625 | 31.25 | 31.25 | 15.625, 15.625, 15.625, 31.25, 31.25 |
| cpu_user_ms | passed | 5 | 12.5 | 15.625 | 0.0 | 31.25 | 13.072813 | 170.898438 | 15.625 | 28.125 | 30.625 | 0.0, 15.625, 15.625, 31.25, 0.0 |
| cpu_system_ms | passed | 5 | 9.375 | 0.0 | 0.0 | 31.25 | 13.975425 | 195.3125 | 0.0 | 28.125 | 30.625 | 15.625, 0.0, 0.0, 0.0, 31.25 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 9073.451737 | 9073.451737 | 9070.771977 | 9076.131498 | 3.789754 | 14.362233 | 9073.451737 | 9075.863522 | 9076.077903 | 9070.771977, 9076.131498 |
| peak_memory_mb | passed | 7 | 37.656808 | 37.871094 | 32.996094 | 43.964844 | 3.991464 | 15.931786 | 37.871094 | 43.102344 | 43.792344 | 33.125, 38.117188, 43.964844, 37.871094, 41.089844, 32.996094, 36.433594 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 26390.0 | 26390.0 | 26390.0 | 26390.0 | — | — | 26390.0 | 26390.0 | 26390.0 | 26390 |
| loc | passed | 1 | 802.0 | 802.0 | 802.0 | 802.0 | — | — | 802.0 | 802.0 | 802.0 | 802 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 131.7554 | 131.7554 | 131.7554 | 131.7554 | 131.7554 | 131.7554 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 42.8535 | 42.8535 | 42.8535 | 42.8535 | 42.8535 | 42.8535 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 39.5877 | 39.8262 | 40.9517 | 42.9113 | 43.5645 | 44.08706 | 1.364 | 5.125075 | 0.933112 | 38.120887 | 43.302353 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 15.625 | 15.625 | 31.25 | 31.25 | 31.25 | 31.25 | 15.625 | 39.12304 | 3.827328 | 11.248635 | 32.501365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 104.582503 | 5.84634 | -3.732041 | 28.732041 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 0.0 | 15.625 | 25.0 | 28.125 | 30.625 | 15.625 | 149.071198 | 6.25 | -7.977782 | 26.727782 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 9072.111857 | 9073.451737 | 9074.791618 | 9075.595546 | 9075.863522 | 9076.077903 | 2.679761 | 0.041767 | 2.679761 | 9039.402152 | 9107.501323 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 34.779297 | 37.871094 | 39.603516 | 42.239844 | 43.102344 | 43.792344 | 4.824219 | 10.599582 | 1.508632 | 33.96532 | 41.348297 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 26390.0 | 26390.0 | 26390.0 | 26390.0 | 26390.0 | 26390.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 802.0 | 802.0 | 802.0 | 802.0 | 802.0 | 802.0 | 0.0 | — | — | — | — | undefined (n=1) |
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
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 42.8535, 39.5877, 40.9517, 38.9748, 44.2177

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 42.85 | passed | 0 | 0.000 |
| 2 | simple | warm_sample_1 | 39.59 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 40.95 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 38.97 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 44.22 | passed | 0 | 31.25 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 39.83 | 38.12 | 43.30 | 43.56 | 38.97 | 44.22 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 45.52 | 38.82 | 55.08 | 55.40 | 39.46 | 57.19 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 44.93 | 37.19 | 53.25 | 53.71 | 39.31 | 55.79 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 42.04 | 23.96 | 33.1 | 2/2 | 46.88 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 60.06 | 1,688.3 | 38.1 | 2/2 | 54.69 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 110.2 | 9,073.5 | 44.0 | 2/2 | 93.75 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 54.74 | 1,839.9 | 37.9 | 2/2 | 39.06 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 63.76 | 1,575.0 | 41.1 | 2/2 | 78.12 | 1.98951966013e-13 | 8.72596342162e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 51.16 | 977.99 | 33.0 | 2/2 | 15.62 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 44.49 | 1,126.2 | 36.4 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 45.63 | 21.92 | 1/1 | 100.0% | 32.9 | 15.62 | 34.242447 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 38.46 | 26.00 | 1/1 | 100.0% | 33.1 | 78.12 | 203.155839 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 33.1 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 32.890625/33.125/33.007812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 8.97615315409e-16 · mean rel 4.056896717e-17 · RMSE 5.81320504372e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 53.02 | 1,886.2 | 100/100 | 100.0% | 32.9 | 62.50 | 117.890496 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 67.10 | 1,490.3 | 100/100 | 100.0% | 38.1 | 46.88 | 69.85842 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 38.1 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 32.902344/38.117188/35.509766 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 4.18745566565e-16 · mean rel 4.10913790224e-17 · RMSE 2.05993204333e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 110.2 | 9,070.8 | 1000/1000 | 100.0% | 40.4 | 93.75 | 85.038487 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 110.2 | 9,076.1 | 1000/1000 | 100.0% | 44.0 | 93.75 | 85.088733 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 44.0 MB · status `passed` · polls 11 · repeats 2 · repeat min/max/mean 40.390625/43.964844/42.177734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 3.03818789834e-16 · mean rel 2.0733635224e-16 · RMSE 8.65362631039e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 50.11 | 1,995.6 | 100/100 | 100.0% | 32.9 | 15.62 | 31.180654 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 59.37 | 1,684.2 | 100/100 | 100.0% | 37.9 | 62.50 | 105.264753 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 37.9 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 32.875/37.871094/35.373047 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.98951966013e-13 · max rel 8.72596342162e-16 · mean abs 5.97430091509e-15 · mean rel 7.91467664126e-17 · RMSE 2.48113683906e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 67.89 | 1,472.9 | 100/100 | 100.0% | 36.6 | 62.50 | 92.055805 | 0 | passed | 1.98951966013e-13 | 8.72596342162e-16 |  |
| 2 | passed | 59.63 | 1,677.0 | 100/100 | 100.0% | 41.1 | 93.75 | 157.222684 | 0 | passed | 1.98951966013e-13 | 8.72596342162e-16 |  |

- **nested_100 memory:** 41.1 MB · status `passed` · polls 7 · repeats 2 · repeat min/max/mean 36.625/41.089844/38.857422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 52.51 | 952.24 | 50/50 | 100.0% | 33.0 | 15.62 | 29.757484 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 49.81 | 1,003.7 | 50/50 | 100.0% | 32.5 | 15.62 | 31.366873 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 33.0 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 32.488281/32.996094/32.742188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 42.44 | 1,178.1 | 50/50 | 100.0% | 36.4 | 15.62 | 36.814687 | 0 | passed | — | — |  |
| 2 | passed | 46.54 | 1,074.3 | 50/50 | 100.0% | 32.8 | 15.62 | 33.572333 | 0 | passed | — | — |  |

- **errors_50 memory:** 36.4 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 32.761719/36.433594/34.597656 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.98951966013e-13 · max rel 9.02071241352e-15 · max RMSE 2.48113683906e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 25.8 KiB · 802 non-empty/non-comment-ish lines · 5 comment-ish lines · 300 blank lines · 1,107 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| src/Main.elm | 24593 | 744 | 0 | 292 | 1036 | 0a344e211706d4fd… |
| elm.json | 275 | 16 | 0 | 0 | 16 | 3370b3fa9f0b7482… |
| run.js | 1522 | 42 | 5 | 8 | 55 | 3dfe33cbdb48ce04… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
