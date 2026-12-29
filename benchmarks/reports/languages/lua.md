# Lua (`lua`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `lua calc.lua`
- **Run flags:** ["calc.lua"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** lua
- **Compiler/runtime metadata:** lua (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| lua | — | unavailable | — | exit 1: C:\Users\LENOVO\AppData\Local\Programs\Lua\bin\lua.EXE: cannot open version: No such file or directory |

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
| Working directory | implementations/lua |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 32.39 | ms | 32.3929 | — | — | 32.3929 | 32.3929 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 32.76 | ms | 32.7615 | 30.726878 | 37.126482 | 37.0751 | 37.31334 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | unavailable | — | ms | — | — | — | — | — | — | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | unavailable | — | ms | — | — | — | — | — | — | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | unavailable | — | ms | — | — | — | — | — | — | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 22,195.9 | expr/s | 22195.911375 | -35854.646717 | 80246.469467 | 26307.721579 | 26673.215819 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 4.4 | MB | 4.359375 | — | — | 4.359375 | 4.359375 | 1 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 4.359375 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 19.3 KiB | bytes | 19725.0 | — | — | 19725.0 | 19725.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.lua |
| Source LOC (lines) | passed | 729 | lines | 729.0 | — | — | 729.0 | 729.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 32.3929 | 32.3929 | 32.3929 | 32.3929 | — | — | 32.3929 | 32.3929 | 32.3929 | 32.3929 |
| warm_e2e_ms | passed | 5 | 33.92668 | 32.7615 | 31.2986 | 37.3729 | 2.577027 | 6.641068 | 32.7615 | 37.0751 | 37.31334 | 37.3729, 31.2986, 32.3165, 35.8839, 32.7615 |
| cpu_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 22195.911375 | 22195.911375 | 17627.233371 | 26764.589379 | 6461.086395 | 41745637.408467 | 22195.911375 | 26307.721579 | 26673.215819 | 26764.589379, 17627.233371 |
| peak_memory_mb | passed | 1 | 4.359375 | 4.359375 | 4.359375 | 4.359375 | — | — | 4.359375 | 4.359375 | 4.359375 | 4.359375 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 19725.0 | 19725.0 | 19725.0 | 19725.0 | — | — | 19725.0 | 19725.0 | 19725.0 | 19725 |
| loc | passed | 1 | 729.0 | 729.0 | 729.0 | 729.0 | — | — | 729.0 | 729.0 | 729.0 | 729 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 32.3929 | 32.3929 | 32.3929 | 32.3929 | 32.3929 | 32.3929 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 32.3165 | 32.7615 | 35.8839 | 36.7773 | 37.0751 | 37.31334 | 3.5674 | 7.595871 | 1.152481 | 30.726878 | 37.126482 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_user_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cpu_system_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 19911.572373 | 22195.911375 | 24480.250377 | 25850.853778 | 26307.721579 | 26673.215819 | 4568.678004 | 29.109354 | 4568.678004 | -35854.646717 | 80246.469467 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 4.359375 | 4.359375 | 4.359375 | 4.359375 | 4.359375 | 4.359375 | 0.0 | — | — | — | — | undefined (n=1) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 19725.0 | 19725.0 | 19725.0 | 19725.0 | 19725.0 | 19725.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 729.0 | 729.0 | 729.0 | 729.0 | 729.0 | 729.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| Build time (ms) | build_time_ms | unavailable | no build step (manifest build is null) |
| CPU time, total (ms) | cpu_time_ms | unavailable | total CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, user (ms) | cpu_user_ms | unavailable | user CPU time not sampled (psutil unavailable or process exited before first poll) |
| CPU time, system (ms) | cpu_system_ms | unavailable | system CPU time not sampled (psutil unavailable or process exited before first poll) |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 32.3929, 37.3729, 31.2986, 32.3165, 35.8839

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 32.39 | passed | 0 | — |
| 2 | simple | warm_sample_1 | 37.37 | passed | 0 | — |
| 3 | simple | warm_sample_2 | 31.30 | passed | 0 | — |
| 4 | simple | warm_sample_3 | 32.32 | passed | 0 | — |
| 5 | simple | warm_sample_4 | 35.88 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 32.76 | 30.73 | 37.13 | 37.08 | 31.30 | 37.37 | — | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 32.11 | 30.89 | 34.88 | 35.10 | 31.81 | 35.68 | — | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 27.84 | 21.11 | 35.67 | 34.72 | 20.04 | 35.31 | — | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 29.11 | 34.36 | — | 2/2 | — | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 28.79 | 3,579.6 | — | 2/2 | — | 2.84217094304e-13 | 3.71068841692e-15 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 47.05 | 22,195.9 | 4.4 | 2/2 | 0.000 | 3.12638803734e-13 | 8.67376193608e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 30.51 | 3,277.7 | — | 2/2 | — | 4.26325641456e-14 | 2.41194357536e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 30.41 | 3,301.7 | — | 2/2 | — | 4.54747350886e-13 | 4.44870120262e-15 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 31.86 | 1,575.8 | — | 2/2 | — | 4.88498130835e-15 | 3.4542034091e-15 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 33.30 | 1,508.6 | — | 2/2 | — | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 29.25 | 34.19 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 28.96 | 34.53 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 2.84217094304e-13 · max rel 3.71068841692e-15 · mean abs 7.21256387948e-15 · mean rel 5.16355588428e-16 · RMSE 3.08294785966e-14 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 33.76 | 2,961.9 | 100/100 | 100.0% | — | — | — | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |
| 2 | passed | 23.82 | 4,197.3 | 100/100 | 100.0% | — | — | — | 0 | passed | 2.84217094304e-13 | 3.71068841692e-15 |  |

- **mixed_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 3.12638803734e-13 · max rel 8.67376193608e-15 · mean abs 3.98949690007e-15 · mean rel 4.04684287638e-16 · RMSE 1.424392218e-14 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 37.36 | 26,764.6 | 1000/1000 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |
| 2 | passed | 56.73 | 17,627.2 | 1000/1000 | 100.0% | 4.4 | 0.000 | 0.0 | 0 | passed | 3.12638803734e-13 | 8.67376193608e-15 |  |

- **mixed_1000 memory:** 4.4 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 4.359375/4.359375/4.359375 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.26325641456e-14 · max rel 2.41194357536e-15 · mean abs 2.28188927502e-15 · mean rel 6.40636245093e-16 · RMSE 6.67599730011e-15 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 30.73 | 3,253.9 | 100/100 | 100.0% | — | — | — | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |
| 2 | passed | 30.29 | 3,301.4 | 100/100 | 100.0% | — | — | — | 0 | passed | 4.26325641456e-14 | 2.41194357536e-15 |  |

- **trig_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 4.54747350886e-13 · max rel 4.44870120262e-15 · mean abs 9.25960697007e-15 · mean rel 7.16472614649e-16 · RMSE 4.72079341098e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 32.36 | 3,090.2 | 100/100 | 100.0% | — | — | — | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |
| 2 | passed | 28.46 | 3,513.2 | 100/100 | 100.0% | — | — | — | 0 | passed | 4.54747350886e-13 | 4.44870120262e-15 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.88498130835e-15 · max rel 3.4542034091e-15 · mean abs 8.30234982231e-16 · mean rel 4.96617784809e-16 · RMSE 1.73777982542e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 29.82 | 1,677.0 | 50/50 | 100.0% | — | — | — | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |
| 2 | passed | 33.91 | 1,474.7 | 50/50 | 100.0% | — | — | — | 0 | passed | 4.88498130835e-15 | 3.4542034091e-15 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 35.61 | 1,404.3 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |
| 2 | passed | 31.00 | 1,613.0 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 4.54747350886e-13 · max rel 8.67376193608e-15 · max RMSE 4.72079341098e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 19.3 KiB · 729 non-empty/non-comment-ish lines · 0 comment-ish lines · 72 blank lines · 801 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.lua | 19725 | 729 | 0 | 72 | 801 | 51aac93702db72e4… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
