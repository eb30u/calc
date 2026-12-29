# Racket (`racket`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `racket calc.rkt`
- **Run flags:** ["calc.rkt"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** racket
- **Compiler/runtime metadata:** Racket (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| racket | Welcome to Racket v9.4 [cs]. | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\racket\racket.EXE" --version |  |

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
| Working directory | implementations/racket |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 306.3 | ms | 306.2706 | — | — | 306.2706 | 306.2706 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 236.7 | ms | 236.7212 | 226.012595 | 250.560565 | 250.97922 | 253.495364 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 203.1 | ms | 203.125 | 166.829053 | 239.420947 | 240.625 | 248.125 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 125.0 | ms | 125.0 | 70.053877 | 167.446123 | 156.25 | 156.25 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 93.75 | ms | 93.75 | 54.951927 | 113.798073 | 106.25 | 108.75 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 3,852.3 | expr/s | 3852.321466 | 2179.143484 | 5525.499448 | 3970.835233 | 3981.36979 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 120.5 | MB | 120.488281 | 120.477457 | 120.510266 | 120.520703 | 120.529141 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 120.53125 MB (single); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 12.8 KiB | bytes | 13063.0 | — | — | 13063.0 | 13063.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.rkt |
| Source LOC (lines) | passed | 290 | lines | 290.0 | — | — | 290.0 | 290.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 306.2706 | 306.2706 | 306.2706 | 306.2706 | — | — | 306.2706 | 306.2706 | 306.2706 | 306.2706 |
| warm_e2e_ms | passed | 5 | 238.28658 | 236.7212 | 226.9648 | 254.1244 | 9.88511 | 97.715395 | 236.7212 | 250.97922 | 253.495364 | 235.224, 254.1244, 226.9648, 238.3985, 236.7212 |
| cpu_time_ms | passed | 5 | 203.125 | 203.125 | 171.875 | 250.0 | 29.231698 | 854.492188 | 203.125 | 240.625 | 248.125 | 203.125, 250.0, 187.5, 203.125, 171.875 |
| cpu_user_ms | passed | 5 | 118.75 | 125.0 | 78.125 | 156.25 | 39.218439 | 1538.085938 | 125.0 | 156.25 | 156.25 | 125.0, 156.25, 78.125, 156.25, 78.125 |
| cpu_system_ms | passed | 5 | 84.375 | 93.75 | 46.875 | 109.375 | 23.696486 | 561.523438 | 93.75 | 106.25 | 108.75 | 78.125, 93.75, 109.375, 46.875, 93.75 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 3852.321466 | 3852.321466 | 3720.639503 | 3984.003429 | 186.226418 | 34680.278759 | 3852.321466 | 3970.835233 | 3981.36979 | 3984.003429, 3720.639503 |
| peak_memory_mb | passed | 7 | 120.493862 | 120.488281 | 120.480469 | 120.53125 | 0.017738 | 0.000315 | 120.488281 | 120.520703 | 120.529141 | 120.53125, 120.488281, 120.484375, 120.496094, 120.496094, 120.480469, 120.480469 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 13063.0 | 13063.0 | 13063.0 | 13063.0 | — | — | 13063.0 | 13063.0 | 13063.0 | 13063 |
| loc | passed | 1 | 290.0 | 290.0 | 290.0 | 290.0 | — | — | 290.0 | 290.0 | 290.0 | 290 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 306.2706 | 306.2706 | 306.2706 | 306.2706 | 306.2706 | 306.2706 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 235.224 | 236.7212 | 238.3985 | 247.83404 | 250.97922 | 253.495364 | 3.1745 | 4.148412 | 4.420755 | 226.012595 | 250.560565 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 187.5 | 203.125 | 203.125 | 231.25 | 240.625 | 248.125 | 15.625 | 14.39099 | 13.072813 | 166.829053 | 239.420947 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 78.125 | 125.0 | 156.25 | 156.25 | 156.25 | 156.25 | 78.125 | 33.026054 | 17.539019 | 70.053877 | 167.446123 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 78.125 | 93.75 | 93.75 | 103.125 | 106.25 | 108.75 | 15.625 | 28.084724 | 10.597391 | 54.951927 | 113.798073 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 3786.480484 | 3852.321466 | 3918.162447 | 3957.667036 | 3970.835233 | 3981.36979 | 131.681963 | 4.834135 | 131.681963 | 2179.143484 | 5525.499448 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 120.482422 | 120.488281 | 120.496094 | 120.510156 | 120.520703 | 120.529141 | 0.013672 | 0.014721 | 0.006704 | 120.477457 | 120.510266 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 13063.0 | 13063.0 | 13063.0 | 13063.0 | 13063.0 | 13063.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 290.0 | 290.0 | 290.0 | 290.0 | 290.0 | 290.0 | 0.0 | — | — | — | — | undefined (n=1) |
| accuracy | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| test_pass_rate | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |
| feature_coverage | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | — | — | — | — | undefined (n=1) |

## Unavailable / non-passed metrics

| Metric | Key | Status | Reason |
| --- | --- | --- | --- |
| Build time (ms) | build_time_ms | unavailable | no build step (manifest build is null) |
| Startup only (ms) | startup_only_ms | unavailable | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | ipc_overhead_ms | unavailable | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | in_process_computation_ms | unavailable | CLI process boundary; not separately measurable |
| Parsing (ms) | parsing_ms | unavailable | CLI process boundary; not separately measurable |
| Artifact size (bytes) | artifact_size_bytes | unavailable | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Startup sequence (first launches after build)

- Durations (ms): 306.2706, 235.224, 254.1244, 226.9648, 238.3985

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 306.3 | passed | 0 | 281.2 |
| 2 | simple | warm_sample_1 | 235.2 | passed | 0 | 203.1 |
| 3 | simple | warm_sample_2 | 254.1 | passed | 0 | 250.0 |
| 4 | simple | warm_sample_3 | 227.0 | passed | 0 | 187.5 |
| 5 | simple | warm_sample_4 | 238.4 | passed | 0 | 203.1 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 236.7 | 226.0 | 250.6 | 251.0 | 227.0 | 254.1 | 203.1 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 245.3 | 230.2 | 274.9 | 277.2 | 238.0 | 283.5 | 203.1 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 240.4 | 233.9 | 249.4 | 248.3 | 234.2 | 248.6 | 187.5 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 236.3 | 4.25 | 120.5 | 2/2 | 195.3 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 239.5 | 417.60 | 120.5 | 2/2 | 195.3 | 5.68434188608e-14 | 9.27397306934e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 259.9 | 3,852.3 | 120.5 | 2/2 | 203.1 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 248.0 | 403.30 | 120.5 | 2/2 | 203.1 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 248.9 | 402.81 | 120.5 | 2/2 | 195.3 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 257.9 | 194.57 | 120.5 | 2/2 | 179.7 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 243.7 | 205.15 | 120.5 | 2/2 | 179.7 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 250.2 | 4.00 | 1/1 | 100.0% | 117.7 | 187.5 | 74.939239 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 222.3 | 4.50 | 1/1 | 100.0% | 120.5 | 203.1 | 91.365843 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 117.707031/120.53125/119.119141 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 9.27397306934e-16 · mean abs 9.15378883803e-16 · mean rel 3.8978741518e-17 · RMSE 5.8213414424e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 237.2 | 421.62 | 100/100 | 100.0% | 120.5 | 187.5 | 79.054316 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |
| 2 | passed | 241.8 | 413.57 | 100/100 | 100.0% | 120.5 | 203.1 | 84.006627 | 0 | passed | 5.68434188608e-14 | 9.27397306934e-16 |  |

- **mixed_100 memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 120.464844/120.488281/120.476562 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.58210656148e-16 · mean rel 3.88348698674e-17 · RMSE 1.83109388944e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 251.0 | 3,984.0 | 1000/1000 | 100.0% | 120.4 | 187.5 | 74.700064 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 268.8 | 3,720.6 | 1000/1000 | 100.0% | 120.5 | 218.8 | 81.388989 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 120.5 MB · status `passed` · polls 11 · repeats 2 · repeat min/max/mean 120.410156/120.484375/120.447266 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.20552062987e-16 · mean rel 1.99327573656e-16 · RMSE 7.73373192315e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 243.6 | 410.52 | 100/100 | 100.0% | 120.4 | 187.5 | 76.973003 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 252.5 | 396.08 | 100/100 | 100.0% | 120.5 | 218.8 | 86.642413 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 120.410156/120.496094/120.453125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.02474928385e-15 · mean rel 5.72353968004e-17 · RMSE 1.82836070336e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 261.5 | 382.41 | 100/100 | 100.0% | 120.5 | 203.1 | 77.676835 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 236.3 | 423.21 | 100/100 | 100.0% | 120.4 | 187.5 | 79.352584 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 120.429688/120.496094/120.462891 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.44037225229e-16 · mean rel 4.72686978311e-17 · RMSE 1.12616061621e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 242.4 | 206.23 | 50/50 | 100.0% | 120.4 | 156.2 | 64.448059 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 273.4 | 182.91 | 50/50 | 100.0% | 120.5 | 203.1 | 74.306775 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 120.355469/120.480469/120.417969 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 244.0 | 204.88 | 50/50 | 100.0% | 120.5 | 203.1 | 83.23168 | 0 | passed | — | — |  |
| 2 | passed | 243.4 | 205.42 | 50/50 | 100.0% | 120.4 | 156.2 | 64.193238 | 0 | passed | — | — |  |

- **errors_50 memory:** 120.5 MB · status `passed` · polls 10 · repeats 2 · repeat min/max/mean 120.410156/120.480469/120.445312 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 9.02071241352e-15 · max RMSE 1.82836070336e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 12.8 KiB · 290 non-empty/non-comment-ish lines · 2 comment-ish lines · 32 blank lines · 324 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.rkt | 13063 | 290 | 2 | 32 | 324 | 880064bca1a8d6ab… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
