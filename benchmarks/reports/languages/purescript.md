# PureScript (`purescript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node run.js`
- **Run flags:** ["run.js"]
- **Build command:** `cmd /c spago build`
- **Build flags:** ["/c", "spago", "build"]
- **Toolchain:** spago, purs, node
- **Compiler/runtime metadata:** PureScript (compiler, version 0.15.17)
- **Dependencies:** effect, prelude
- **Manifest notes:** All tokenizing, parsing, and evaluation logic is written in PureScript in src/Main.purs. src/Main.js is a thin FFI shim exposing Node I/O (argv, stdin, stdout/stderr, exit code), basic string primitives, and JS Math wrappers. run.js is a thin CommonJS Node launcher that loads the ESM output of spago build (output/Main/index.js, exported main Effect thunk). Dependencies are limited to the PureScript core libraries effect and prelude (spago registry 88.0.2). On Windows, when tests/engine.py runs `cmd /c spago build` with a sanitized Python env mapping, all environment keys arrive uppercase (PATH instead of Path); spago 1.0.6's cross-spawn performs a case-sensitive lookup of 'Path' and otherwise fails with spawn EINVAL on purs.cmd. The local spago.cmd and spago-wrapper.js in this directory are resolved first by `cmd /c spago build` from this folder and simply re-invoke the real spago bundle.js with `Path` casing preserved.

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| node | v24.13.0 | passed | "C:\Program Files\nodejs\node.EXE" --version |  |
| purs | 0.15.17 | passed | C:\Users\LENOVO\AppData\Roaming\npm\purs.CMD --version |  |
| spago | 1.0.6 | passed | C:\Users\LENOVO\AppData\Roaming\npm\spago.CMD --version |  |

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
| Working directory | implementations/purescript |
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
| Build time (ms) | passed | 567.5 | ms | 567.5242 | — | — | 567.5242 | 567.5242 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 83.48 | ms | 83.482 | — | — | 83.482 | 83.482 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 72.18 | ms | 72.1771 | 67.53139 | 80.49037 | 80.8653 | 81.80602 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 46.88 | ms | 46.875 | 18.504457 | 62.745543 | 59.375 | 61.875 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 15.62 | ms | 15.625 | 1.906421 | 29.343579 | 28.125 | 30.625 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 15.62 | ms | 15.625 | 7.647218 | 42.352782 | 43.75 | 46.25 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 9,166.0 | expr/s | 9165.999896 | 2008.572589 | 16323.427202 | 9672.971466 | 9718.035606 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 41.3 | MB | 28.039062 | 25.138766 | 38.008555 | 41.846875 | 42.038125 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 42.085938 MB (errors_50); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 44.9 KiB | bytes | 46003.0 | — | — | 46003.0 | 46003.0 | 1 | sum of 7 source/build file(s) listed in manifest: src/Main.purs, src/Main.js, spago.yaml, spago.lock, spago.cmd, spago-wrapper.js, run.js |
| Source LOC (lines) | passed | 1,374 | lines | 1374.0 | — | — | 1374.0 | 1374.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 567.5242 | 567.5242 | 567.5242 | 567.5242 | — | — | 567.5242 | 567.5242 | 567.5242 | 567.5242 |
| cold_startup_ms | passed | 1 | 83.482 | 83.482 | 83.482 | 83.482 | — | — | 83.482 | 83.482 | 83.482 | 83.482 |
| warm_e2e_ms | passed | 5 | 74.01088 | 72.1771 | 68.9393 | 82.0412 | 5.218392 | 27.231618 | 72.1771 | 80.8653 | 81.80602 | 82.0412, 68.9393, 70.7351, 76.1617, 72.1771 |
| cpu_time_ms | passed | 5 | 40.625 | 46.875 | 15.625 | 62.5 | 17.815241 | 317.382812 | 46.875 | 59.375 | 61.875 | 31.25, 46.875, 46.875, 62.5, 15.625 |
| cpu_user_ms | passed | 5 | 15.625 | 15.625 | 0.0 | 31.25 | 11.048543 | 122.070312 | 15.625 | 28.125 | 30.625 | 15.625, 31.25, 15.625, 15.625, 0.0 |
| cpu_system_ms | passed | 5 | 25.0 | 15.625 | 15.625 | 46.875 | 13.975425 | 195.3125 | 15.625 | 43.75 | 46.25 | 15.625, 15.625, 31.25, 46.875, 15.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 9165.999896 | 9165.999896 | 8602.69815 | 9729.301641 | 796.628968 | 634617.712967 | 9165.999896 | 9672.971466 | 9718.035606 | 9729.301641, 8602.69815 |
| peak_memory_mb | passed | 7 | 31.57366 | 28.039062 | 25.972656 | 42.085938 | 6.957803 | 48.411026 | 28.039062 | 41.846875 | 42.038125 | 28.039062, 25.972656, 41.289062, 28.539062, 27.675781, 27.414062, 42.085938 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 46003.0 | 46003.0 | 46003.0 | 46003.0 | — | — | 46003.0 | 46003.0 | 46003.0 | 46003 |
| loc | passed | 1 | 1374.0 | 1374.0 | 1374.0 | 1374.0 | — | — | 1374.0 | 1374.0 | 1374.0 | 1374 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 567.5242 | 567.5242 | 567.5242 | 567.5242 | 567.5242 | 567.5242 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 83.482 | 83.482 | 83.482 | 83.482 | 83.482 | 83.482 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 70.7351 | 72.1771 | 76.1617 | 79.6894 | 80.8653 | 81.80602 | 5.4266 | 7.050845 | 2.333736 | 67.53139 | 80.49037 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 31.25 | 46.875 | 46.875 | 56.25 | 59.375 | 61.875 | 15.625 | 43.852901 | 7.967218 | 18.504457 | 62.745543 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 15.625 | 15.625 | 25.0 | 28.125 | 30.625 | 0.0 | 70.710678 | 4.941059 | 1.906421 | 29.343579 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 15.625 | 15.625 | 31.25 | 40.625 | 43.75 | 46.25 | 15.625 | 55.901699 | 6.25 | 7.647218 | 42.352782 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 8884.349023 | 9165.999896 | 9447.650768 | 9616.641292 | 9672.971466 | 9718.035606 | 563.301745 | 8.69113 | 563.301745 | 2008.572589 | 16323.427202 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 27.544922 | 28.039062 | 34.914062 | 41.607812 | 41.846875 | 42.038125 | 7.369141 | 22.036733 | 2.629802 | 25.138766 | 38.008555 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 46003.0 | 46003.0 | 46003.0 | 46003.0 | 46003.0 | 46003.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 1374.0 | 1374.0 | 1374.0 | 1374.0 | 1374.0 | 1374.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 83.482, 82.0412, 68.9393, 70.7351, 76.1617

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 83.48 | passed | 0 | 93.75 |
| 2 | simple | warm_sample_1 | 82.04 | passed | 0 | 31.25 |
| 3 | simple | warm_sample_2 | 68.94 | passed | 0 | 46.88 |
| 4 | simple | warm_sample_3 | 70.74 | passed | 0 | 46.88 |
| 5 | simple | warm_sample_4 | 76.16 | passed | 0 | 62.50 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 72.18 | 67.53 | 80.49 | 80.87 | 68.94 | 82.04 | 46.88 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 82.58 | 65.84 | 93.94 | 92.42 | 67.96 | 93.98 | 46.88 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 84.36 | 53.87 | 117.9 | 119.1 | 59.09 | 125.9 | 31.25 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 66.76 | 15.01 | 28.0 | 2/2 | 46.88 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 74.25 | 1,355.3 | 26.0 | 2/2 | 39.06 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 109.5 | 9,166.0 | 41.3 | 2/2 | 62.50 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 62.57 | 1,599.0 | 28.5 | 2/2 | 15.62 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 85.11 | 1,181.3 | 27.7 | 2/2 | 70.31 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 80.75 | 627.19 | 27.4 | 2/2 | 62.50 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 68.61 | 740.51 | 42.1 | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 69.71 | 14.35 | 1/1 | 100.0% | 28.0 | 46.88 | 67.245275 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 63.81 | 15.67 | 1/1 | 100.0% | 27.3 | 46.88 | 73.463957 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 28.0 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 27.339844/28.039062/27.689453 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 68.38 | 1,462.4 | 100/100 | 100.0% | 26.0 | 46.88 | 68.550846 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 80.12 | 1,248.1 | 100/100 | 100.0% | 22.4 | 31.25 | 39.003848 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 26.0 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 22.351562/25.972656/24.162109 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.38665526744e-16 · mean rel 2.45921412687e-17 · RMSE 1.83407905904e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 102.8 | 9,729.3 | 1000/1000 | 100.0% | 41.3 | 93.75 | 91.212203 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 116.2 | 8,602.7 | 1000/1000 | 100.0% | 41.3 | 31.25 | 26.883432 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 41.3 MB · status `passed` · polls 5 · repeats 2 · repeat min/max/mean 41.273438/41.289062/41.28125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.12780501814e-16 · mean rel 1.8137711444e-16 · RMSE 7.6851680461e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 63.92 | 1,564.6 | 100/100 | 100.0% | 28.5 | 15.62 | 24.446301 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 61.22 | 1,633.4 | 100/100 | 100.0% | 27.7 | 15.62 | 25.521746 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 28.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 27.671875/28.539062/28.105469 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 91.35 | 1,094.7 | 100/100 | 100.0% | 26.6 | 62.50 | 68.418247 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 78.87 | 1,267.9 | 100/100 | 100.0% | 27.7 | 78.12 | 99.051389 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 27.7 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 26.589844/27.675781/27.132812 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 89.89 | 556.22 | 50/50 | 100.0% | 22.8 | 62.50 | 69.527723 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 71.62 | 698.17 | 50/50 | 100.0% | 27.4 | 62.50 | 87.270635 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 27.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 22.757812/27.414062/25.085937 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 77.27 | 647.06 | 50/50 | 100.0% | 42.1 | 31.25 | 40.441295 | 0 | passed | — | — |  |
| 2 | passed | 59.95 | 833.97 | 50/50 | 100.0% | 29.1 | 0.000 | 0.0 | 0 | passed | — | — |  |

- **errors_50 memory:** 42.1 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 29.148438/42.085938/35.617188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.82836070336e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 44.9 KiB · 1,374 non-empty/non-comment-ish lines · 6 comment-ish lines · 132 blank lines · 1,512 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| src/Main.purs | 18911 | 536 | 0 | 82 | 618 | 31ea31f2ac4aadd4… |
| src/Main.js | 2321 | 59 | 0 | 43 | 102 | cc441fe6b8eb7b0f… |
| spago.yaml | 146 | 9 | 0 | 0 | 9 | 97752ff9023177ea… |
| spago.lock | 22661 | 723 | 0 | 0 | 723 | 5c815874d3035302… |
| spago.cmd | 214 | 3 | 2 | 0 | 5 | e04ad891fbd13dd9… |
| spago-wrapper.js | 1486 | 41 | 2 | 7 | 50 | 106485d2c3508d1b… |
| run.js | 264 | 3 | 2 | 0 | 5 | 4370b9a89c14c4a1… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
