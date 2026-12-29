# Raku (`raku`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `raku calc.raku`
- **Run flags:** ["calc.raku"]
- **Build command:** `—`
- **Build flags:** —
- **Toolchain:** raku
- **Compiler/runtime metadata:** rakudo (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| raku | Welcome to Rakudo™ Star v2026.11. | passed | D:\Polycalc\.tools\portable\rakudo\bin\raku.EXE --version |  |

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
| Working directory | implementations/raku |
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
| Build time (ms) | unavailable | — | ms | — | — | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 868.6 | ms | 868.5856 | — | — | 868.5856 | 868.5856 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 888.6 | ms | 888.5901 | 877.924687 | 894.130753 | 891.3875 | 891.76334 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 1,234.4 | ms | 1234.375 | 1154.404163 | 1283.095837 | 1271.875 | 1279.375 | 5 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 1,015.6 | ms | 1015.625 | 933.675799 | 1122.574201 | 1125.0 | 1137.5 | 5 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 187.5 | ms | 187.5 | 144.305747 | 236.944253 | 231.25 | 233.75 | 5 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 675.24 | expr/s | 675.239287 | 596.334759 | 754.143815 | 680.828216 | 681.32501 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 217.4 | MB | 209.695312 | 206.948472 | 213.929876 | 215.902344 | 217.092969 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 217.390625 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 16.0 KiB | bytes | 16398.0 | — | — | 16398.0 | 16398.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.raku |
| Source LOC (lines) | passed | 510 | lines | 510.0 | — | — | 510.0 | 510.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 868.5856 | 868.5856 | 868.5856 | 868.5856 | — | — | 868.5856 | 868.5856 | 868.5856 | 868.5856 |
| warm_e2e_ms | passed | 5 | 886.02772 | 888.5901 | 875.233 | 891.8573 | 6.525946 | 42.587977 | 888.5901 | 891.3875 | 891.76334 | 884.9499, 891.8573, 875.233, 888.5901, 889.5083 |
| cpu_time_ms | passed | 5 | 1218.75 | 1234.375 | 1140.625 | 1281.25 | 51.822262 | 2685.546875 | 1234.375 | 1271.875 | 1279.375 | 1234.375, 1203.125, 1140.625, 1234.375, 1281.25 |
| cpu_user_ms | passed | 5 | 1028.125 | 1015.625 | 953.125 | 1140.625 | 76.066634 | 5786.132812 | 1015.625 | 1125.0 | 1137.5 | 1015.625, 968.75, 953.125, 1062.5, 1140.625 |
| cpu_system_ms | passed | 5 | 190.625 | 187.5 | 140.625 | 234.375 | 37.304176 | 1391.601562 | 187.5 | 231.25 | 233.75 | 218.75, 234.375, 187.5, 171.875, 140.625 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 675.239287 | 675.239287 | 669.029366 | 681.449208 | 8.782154 | 77.126238 | 675.239287 | 680.828216 | 681.32501 | 681.449208, 669.029366 |
| peak_memory_mb | passed | 7 | 210.439174 | 209.695312 | 205.308594 | 217.390625 | 3.774361 | 14.245803 | 209.695312 | 215.902344 | 217.092969 | 205.308594, 210.777344, 217.390625, 209.695312, 212.429688, 209.183594, 208.289062 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | — | — | 16398.0 | 16398.0 | 16398.0 | 16398 |
| loc | passed | 1 | 510.0 | 510.0 | 510.0 | 510.0 | — | — | 510.0 | 510.0 | 510.0 | 510 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | 868.5856 | 868.5856 | 868.5856 | 868.5856 | 868.5856 | 868.5856 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 884.9499 | 888.5901 | 889.5083 | 890.9177 | 891.3875 | 891.76334 | 4.5584 | 0.73654 | 2.918492 | 877.924687 | 894.130753 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 1203.125 | 1234.375 | 1234.375 | 1262.5 | 1271.875 | 1279.375 | 31.25 | 4.252083 | 23.17562 | 1154.404163 | 1283.095837 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 968.75 | 1015.625 | 1062.5 | 1109.375 | 1125.0 | 1137.5 | 93.75 | 7.398578 | 34.018033 | 933.675799 | 1122.574201 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 171.875 | 187.5 | 218.75 | 228.125 | 231.25 | 233.75 | 46.875 | 19.569404 | 16.682935 | 144.305747 | 236.944253 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 672.134327 | 675.239287 | 678.344247 | 680.207224 | 680.828216 | 681.32501 | 6.209921 | 1.300599 | 6.209921 | 596.334759 | 754.143815 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 208.736328 | 209.695312 | 211.603516 | 214.414063 | 215.902344 | 217.092969 | 2.867188 | 1.793564 | 1.426574 | 206.948472 | 213.929876 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | — | — | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 16398.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 510.0 | 510.0 | 510.0 | 510.0 | 510.0 | 510.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 868.5856, 884.9499, 891.8573, 875.233, 888.5901

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 868.6 | passed | 0 | 1,218.8 |
| 2 | simple | warm_sample_1 | 884.9 | passed | 0 | 1,234.4 |
| 3 | simple | warm_sample_2 | 891.9 | passed | 0 | 1,203.1 |
| 4 | simple | warm_sample_3 | 875.2 | passed | 0 | 1,140.6 |
| 5 | simple | warm_sample_4 | 888.6 | passed | 0 | 1,234.4 |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 888.6 | 877.9 | 894.1 | 891.4 | 875.2 | 891.9 | 1,234.4 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 883.6 | 871.4 | 893.7 | 891.0 | 868.2 | 891.8 | 1,218.8 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 880.6 | 865.6 | 892.1 | 890.7 | 867.7 | 892.0 | 1,265.6 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 860.7 | 1.16 | 205.3 | 2/2 | 1,203.1 | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 967.4 | 103.37 | 210.8 | 2/2 | 1,328.1 | 7.1054273576e-15 | 8.11472643567e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 1,481.1 | 675.24 | 217.4 | 2/2 | 1,562.5 | 2.84217094304e-14 | 9.02071241352e-15 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 988.1 | 101.21 | 209.7 | 2/2 | 1,218.8 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 1,020.3 | 98.01 | 212.4 | 2/2 | 1,414.1 | 1.70530256582e-13 | 7.47939721853e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 927.4 | 53.92 | 209.2 | 2/2 | 1,273.4 | 7.1054273576e-15 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 931.9 | 53.66 | 208.3 | 2/2 | 1,226.6 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 852.5 | 1.17 | 1/1 | 100.0% | 204.3 | 1,187.5 | 139.291253 | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 868.9 | 1.15 | 1/1 | 100.0% | 205.3 | 1,218.8 | 140.264601 | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** 205.3 MB · status `passed` · polls 85 · repeats 2 · repeat min/max/mean 204.296875/205.308594/204.802734 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 8.11472643567e-16 · mean abs 3.63459262687e-16 · mean rel 3.67074847161e-17 · RMSE 1.26794155972e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 958.8 | 104.29 | 100/100 | 100.0% | 210.8 | 1,343.8 | 140.143897 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |
| 2 | passed | 976.0 | 102.45 | 100/100 | 100.0% | 209.1 | 1,312.5 | 134.471989 | 0 | passed | 7.1054273576e-15 | 8.11472643567e-16 |  |

- **mixed_100 memory:** 210.8 MB · status `passed` · polls 96 · repeats 2 · repeat min/max/mean 209.09375/210.777344/209.935547 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 9.02071241352e-15 · mean abs 3.65121794476e-16 · mean rel 3.99682783436e-17 · RMSE 1.82554569538e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,467.5 | 681.45 | 1000/1000 | 100.0% | 217.4 | 1,625.0 | 110.735496 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |
| 2 | passed | 1,494.7 | 669.03 | 1000/1000 | 100.0% | 217.1 | 1,500.0 | 100.354405 | 0 | passed | 2.84217094304e-14 | 9.02071241352e-15 |  |

- **mixed_1000 memory:** 217.4 MB · status `passed` · polls 146 · repeats 2 · repeat min/max/mean 217.09375/217.390625/217.242188 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.52748530701e-16 · mean rel 2.02189454799e-16 · RMSE 8.47225521957e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 989.7 | 101.04 | 100/100 | 100.0% | 208.3 | 1,171.9 | 118.406531 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 986.5 | 101.37 | 100/100 | 100.0% | 209.7 | 1,265.6 | 128.2993 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 209.7 MB · status `passed` · polls 95 · repeats 2 · repeat min/max/mean 208.269531/209.695312/208.982421 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.70530256582e-13 · max rel 7.47939721853e-16 · mean abs 4.36898781042e-15 · mean rel 7.06570702695e-17 · RMSE 2.05744517004e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 1,024.7 | 97.59 | 100/100 | 100.0% | 211.9 | 1,390.6 | 135.704744 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |
| 2 | passed | 1,015.9 | 98.44 | 100/100 | 100.0% | 212.4 | 1,437.5 | 141.50473 | 0 | passed | 1.70530256582e-13 | 7.47939721853e-16 |  |

- **nested_100 memory:** 212.4 MB · status `passed` · polls 99 · repeats 2 · repeat min/max/mean 211.890625/212.429688/212.160156 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 7.1054273576e-15 · max rel 2.22044604925e-16 · mean abs 2.41261667667e-16 · mean rel 4.17175827079e-17 · RMSE 1.12604431841e-15 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 915.5 | 54.62 | 50/50 | 100.0% | 207.6 | 1,281.2 | 139.952849 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |
| 2 | passed | 939.4 | 53.22 | 50/50 | 100.0% | 209.2 | 1,265.6 | 134.725448 | 0 | passed | 7.1054273576e-15 | 2.22044604925e-16 |  |

- **precision_50 memory:** 209.2 MB · status `passed` · polls 91 · repeats 2 · repeat min/max/mean 207.578125/209.183594/208.380859 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 927.8 | 53.89 | 50/50 | 100.0% | 207.8 | 1,218.8 | 131.356779 | 0 | passed | — | — |  |
| 2 | passed | 935.9 | 53.43 | 50/50 | 100.0% | 208.3 | 1,234.4 | 131.89358 | 0 | passed | — | — |  |

- **errors_50 memory:** 208.3 MB · status `passed` · polls 92 · repeats 2 · repeat min/max/mean 207.824219/208.289062/208.056641 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.70530256582e-13 · max rel 9.02071241352e-15 · max RMSE 2.05744517004e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 16.0 KiB · 510 non-empty/non-comment-ish lines · 18 comment-ish lines · 66 blank lines · 594 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.raku | 16398 | 510 | 18 | 66 | 594 | 51e40efebbe5a83f… |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
