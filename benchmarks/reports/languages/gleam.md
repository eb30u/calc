# Gleam (`gleam`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node run.mjs`
- **Run flags:** ["run.mjs"]
- **Build command:** `gleam build --target javascript`
- **Build flags:** ["build", "--target", "javascript"]
- **Toolchain:** gleam, node
- **Compiler/runtime metadata:** gleam (compiler, version unpinned)
- **Dependencies:** gleam_stdlib
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| gleam | gleam 1.19.2 | passed | C:\Users\LENOVO\AppData\Local\Microsoft\WinGet\Links\gleam.EXE --version |  |
| node | v24.13.0 | passed | "C:\Program Files\nodejs\node.EXE" --version |  |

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
| Working directory | implementations/gleam |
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
| Build time (ms) | passed | 1,486.5 | ms | 1486.4805 | — | — | 1486.4805 | 1486.4805 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 106.7 | ms | 106.745 | — | — | 106.745 | 106.745 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 78.23 | ms | 78.2317 | 73.413619 | 90.500661 | 91.24262 | 92.596844 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 62.50 | ms | 62.5 | 34.079191 | 84.670809 | 78.125 | 78.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 31.25 | ms | 31.25 | 14.373635 | 35.626365 | 31.25 | 31.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 46.88 | ms | 46.875 | 9.079191 | 59.670809 | 46.875 | 46.875 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 7,593.7 | expr/s | 7593.724009 | 865.259083 | 14322.188935 | 8070.311516 | 8112.67485 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 60.8 | MB | 47.421875 | 44.632508 | 54.010349 | 56.830859 | 60.019297 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 60.816406 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 27.8 KiB | bytes | 28442.0 | — | — | 28442.0 | 28442.0 | 1 | sum of 5 source/build file(s) listed in manifest: gleam.toml, manifest.toml, src/calc.gleam, src/calc_ffi.mjs, run.mjs |
| Source LOC (lines) | passed | 948 | lines | 948.0 | — | — | 948.0 | 948.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1486.4805 | 1486.4805 | 1486.4805 | 1486.4805 | — | — | 1486.4805 | 1486.4805 | 1486.4805 | 1486.4805 |
| cold_startup_ms | passed | 1 | 106.745 | 106.745 | 106.745 | 106.745 | — | — | 106.745 | 106.745 | 106.745 | 106.745 |
| warm_e2e_ms | passed | 5 | 81.95714 | 78.2317 | 76.3828 | 92.9354 | 6.880703 | 47.344069 | 78.2317 | 91.24262 | 92.596844 | 76.3828, 78.2317, 92.9354, 84.4715, 77.7643 |
| cpu_time_ms | passed | 5 | 59.375 | 62.5 | 31.25 | 78.125 | 20.372508 | 415.039062 | 62.5 | 78.125 | 78.125 | 78.125, 78.125, 31.25, 62.5, 46.875 |
| cpu_user_ms | passed | 5 | 25.0 | 31.25 | 15.625 | 31.25 | 8.558165 | 73.242188 | 31.25 | 31.25 | 31.25 | 31.25, 31.25, 31.25, 15.625, 15.625 |
| cpu_system_ms | passed | 5 | 34.375 | 46.875 | 0.0 | 46.875 | 20.372508 | 415.039062 | 46.875 | 46.875 | 46.875 | 46.875, 46.875, 0.0, 46.875, 31.25 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 7593.724009 | 7593.724009 | 7064.182335 | 8123.265683 | 748.885017 | 560828.769005 | 7593.724009 | 8070.311516 | 8112.67485 | 7064.182335, 8123.265683 |
| peak_memory_mb | passed | 7 | 49.321429 | 47.421875 | 47.214844 | 60.816406 | 5.069949 | 25.704384 | 47.421875 | 56.830859 | 60.019297 | 47.511719, 47.332031, 60.816406, 47.214844, 47.421875, 47.421875, 47.53125 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | — | — | 28442.0 | 28442.0 | 28442.0 | 28442 |
| loc | passed | 1 | 948.0 | 948.0 | 948.0 | 948.0 | — | — | 948.0 | 948.0 | 948.0 | 948 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 1486.4805 | 1486.4805 | 1486.4805 | 1486.4805 | 1486.4805 | 1486.4805 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 106.745 | 106.745 | 106.745 | 106.745 | 106.745 | 106.745 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 77.7643 | 78.2317 | 84.4715 | 89.54984 | 91.24262 | 92.596844 | 6.7072 | 8.395489 | 3.077144 | 73.413619 | 90.500661 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 46.875 | 62.5 | 78.125 | 78.125 | 78.125 | 78.125 | 31.25 | 34.311592 | 9.110862 | 34.079191 | 84.670809 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 15.625 | 31.25 | 31.25 | 31.25 | 31.25 | 31.25 | 15.625 | 34.23266 | 3.827328 | 14.373635 | 35.626365 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 31.25 | 46.875 | 46.875 | 46.875 | 46.875 | 46.875 | 15.625 | 59.265476 | 9.110862 | 9.079191 | 59.670809 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 7328.953172 | 7593.724009 | 7858.494846 | 8017.357348 | 8070.311516 | 8112.67485 | 529.541674 | 9.861894 | 529.541674 | 865.259083 | 14322.188935 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 47.376953 | 47.421875 | 47.521484 | 52.845312 | 56.830859 | 60.019297 | 0.144531 | 10.279404 | 1.916261 | 44.632508 | 54.010349 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 28442.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 948.0 | 948.0 | 948.0 | 948.0 | 948.0 | 948.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 106.745, 76.3828, 78.2317, 92.9354, 84.4715

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 106.7 | passed | 0 | 46.88 |
| 2 | simple | warm_sample_1 | 76.38 | passed | 0 | 78.12 |
| 3 | simple | warm_sample_2 | 78.23 | passed | 0 | 78.12 |
| 4 | simple | warm_sample_3 | 92.94 | passed | 0 | 31.25 |
| 5 | simple | warm_sample_4 | 84.47 | passed | 0 | 62.50 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 78.23 | 73.41 | 90.50 | 91.24 | 76.38 | 92.94 | 62.50 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 103.7 | 85.22 | 115.2 | 113.1 | 83.38 | 115.1 | 46.88 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 81.07 | 74.63 | 96.23 | 95.27 | 77.51 | 95.56 | 62.50 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 92.37 | 10.84 | 47.5 | 2/2 | 39.06 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 104.9 | 954.10 | 47.3 | 2/2 | 78.12 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 132.3 | 7,593.7 | 60.8 | 2/2 | 70.31 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 84.04 | 1,190.2 | 47.2 | 2/2 | 70.31 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 92.64 | 1,081.1 | 47.4 | 2/2 | 46.88 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 86.93 | 575.22 | 47.4 | 2/2 | 46.88 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 87.63 | 574.24 | 47.5 | 2/2 | 54.69 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 88.92 | 11.25 | 1/1 | 100.0% | 47.2 | 15.62 | 17.571244 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 95.81 | 10.44 | 1/1 | 100.0% | 47.5 | 62.50 | 65.235044 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 47.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 47.203125/47.511719/47.357422 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 101.2 | 987.76 | 100/100 | 100.0% | 47.3 | 46.88 | 46.301144 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 108.6 | 920.45 | 100/100 | 100.0% | 46.9 | 109.4 | 100.673859 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 47.3 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 46.898438/47.332031/47.115234 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.54652738299e-16 · mean rel 2.48920047206e-17 · RMSE 1.88916643792e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 141.6 | 7,064.2 | 1000/1000 | 100.0% | 60.8 | 93.75 | 66.226709 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 123.1 | 8,123.3 | 1000/1000 | 100.0% | 58.9 | 46.88 | 38.077808 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 60.8 MB · status `passed` · polls 4 · repeats 2 · repeat min/max/mean 58.921875/60.816406/59.869141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.8383477539e-16 · mean rel 1.86323594215e-16 · RMSE 8.46661575721e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 85.22 | 1,173.4 | 100/100 | 100.0% | 45.5 | 62.50 | 73.338301 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 82.85 | 1,206.9 | 100/100 | 100.0% | 47.2 | 78.12 | 94.292028 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 47.2 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 45.496094/47.214844/46.355469 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 96.33 | 1,038.2 | 100/100 | 100.0% | 47.4 | 62.50 | 64.884506 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 88.96 | 1,124.1 | 100/100 | 100.0% | 47.2 | 31.25 | 35.127516 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 47.4 MB · status `passed` · polls 3 · repeats 2 · repeat min/max/mean 47.226562/47.421875/47.324219 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 87.49 | 571.50 | 50/50 | 100.0% | 47.4 | 46.88 | 53.577674 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 86.36 | 578.94 | 50/50 | 100.0% | 47.3 | 46.88 | 54.275584 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 47.4 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 47.261719/47.421875/47.341797 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 80.65 | 619.98 | 50/50 | 100.0% | 47.5 | 46.88 | 58.12281 | 0 | passed | — | — |  |
| 2 | passed | 94.61 | 528.50 | 50/50 | 100.0% | 47.2 | 62.50 | 66.062067 | 0 | passed | — | — |  |

- **errors_50 memory:** 47.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 47.207031/47.53125/47.369141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 27.8 KiB · 948 non-empty/non-comment-ish lines · 59 comment-ish lines · 124 blank lines · 1,131 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| gleam.toml | 188 | 6 | 0 | 1 | 7 | 8773d9f52d47afc2… |
| manifest.toml | 606 | 5 | 7 | 2 | 14 | 3a72b279888c3942… |
| src/calc.gleam | 25431 | 851 | 44 | 92 | 987 | 9fb0e7a9b821c1b4… |
| src/calc_ffi.mjs | 1951 | 84 | 5 | 27 | 116 | 12b64e5d8ff1987b… |
| run.mjs | 266 | 2 | 3 | 2 | 7 | c9a3c15650fd1233… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
