# D (`d`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\d\calc.exe"`
- **Run flags:** []
- **Build command:** `dmd -O -release -of=calc.exe calc.d`
- **Build flags:** ["-O", "-release", "-of=calc.exe", "calc.d"]
- **Toolchain:** dmd
- **Compiler/runtime metadata:** dmd (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

### Runtime / compiler versions

- Probe timeout: 5.0 s · env: sanitized run environment (policy allowlist; denylist stripped)

| Executable | Version | Status | Command | Reason |
| --- | --- | --- | --- | --- |
| dmd | DMD32 D Compiler v2.114.0 | passed | "C:\Users\LENOVO\Documents\Default Project\.tools\dmd\dmd2\windows\bin\dmd.EXE" --version |  |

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
| Working directory | implementations/d |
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
| Build time (ms) | passed | 2,569.1 | ms | 2569.0769 | — | — | 2569.0769 | 2569.0769 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 1,432.6 | ms | 1432.647 | — | — | 1432.647 | 1432.647 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 44.07 | ms | 44.0739 | 31.217689 | 64.737431 | 65.76924 | 69.340968 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| CPU time, total (ms) | passed | 15.62 | ms | 15.625 | -0.712681 | 24.150181 | 15.625 | 15.625 | 4 | total CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, user (ms) | passed | 0.000 | ms | 0.0 | -8.525181 | 16.337681 | 13.28125 | 15.15625 | 4 | user CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| CPU time, system (ms) | passed | 7.81 | ms | 7.8125 | -6.54208 | 22.16708 | 15.625 | 15.625 | 4 | system CPU time: CPU time (user+system) of the psutil process tree sampled every ~5 ms; lower bound (process exit between polls may be missed); includes child processes; utilization may exceed 100% on multi-core runs |
| Startup only (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; runtime/process startup cannot be isolated from expression evaluation without in-process instrumentation |
| IPC overhead (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; spawn/pipe/stdin-stdout IPC overhead cannot be separated from total wall time |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 10,123.5 | expr/s | 10123.482903 | 9308.342068 | 10938.623738 | 10181.22058 | 10186.352818 | 2 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O; 2 repeat(s) completed); workload: mixed_1000; repeats: 2/2 |
| Peak memory (MB) | passed | 8.5 | MB | 8.136719 | 7.74065 | 8.720287 | 8.425 | 8.450625 | 3 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 8.457031 MB (mixed_1000); single-shot processes are too short to sample reliably; repeat-level stats for mixed_1000 stored in workloads.mixed_1000.memory; workload: mixed_1000 |
| Artifact size (bytes) | passed | 549.5 KiB | bytes | 562688.0 | — | — | 562688.0 | 562688.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 16.2 KiB | bytes | 16638.0 | — | — | 16638.0 | 16638.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.d |
| Source LOC (lines) | passed | 609 | lines | 609.0 | — | — | 609.0 | 609.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | — | — | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | variance | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 2569.0769 | 2569.0769 | 2569.0769 | 2569.0769 | — | — | 2569.0769 | 2569.0769 | 2569.0769 | 2569.0769 |
| cold_startup_ms | passed | 1 | 1432.647 | 1432.647 | 1432.647 | 1432.647 | — | — | 1432.647 | 1432.647 | 1432.647 | 1432.647 |
| warm_e2e_ms | passed | 5 | 47.97756 | 44.0739 | 33.7848 | 70.2339 | 13.497912 | 182.193618 | 44.0739 | 65.76924 | 69.340968 | 70.2339, 43.8846, 47.9106, 33.7848, 44.0739 |
| cpu_time_ms | passed | 4 | 11.71875 | 15.625 | 0.0 | 15.625 | 7.8125 | 61.035156 | 15.625 | 15.625 | 15.625 | 15.625, 15.625, 15.625, 0.0 |
| cpu_user_ms | passed | 4 | 3.90625 | 0.0 | 0.0 | 15.625 | 7.8125 | 61.035156 | 0.0 | 13.28125 | 15.15625 | 0.0, 15.625, 0.0, 0.0 |
| cpu_system_ms | passed | 4 | 7.8125 | 7.8125 | 0.0 | 15.625 | 9.021098 | 81.380208 | 7.8125 | 15.625 | 15.625 | 15.625, 0.0, 15.625, 0.0 |
| startup_only_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 2 | 10123.482903 | 10123.482903 | 10059.329928 | 10187.635878 | 90.726007 | 8231.208403 | 10123.482903 | 10181.22058 | 10186.352818 | 10059.329928, 10187.635878 |
| peak_memory_mb | passed | 3 | 8.230469 | 8.136719 | 8.097656 | 8.457031 | 0.197178 | 0.038879 | 8.136719 | 8.425 | 8.450625 | 8.097656, 8.457031, 8.136719 |
| artifact_size_bytes | passed | 1 | 562688.0 | 562688.0 | 562688.0 | 562688.0 | — | — | 562688.0 | 562688.0 | 562688.0 | 562688 |
| source_size_bytes | passed | 1 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | — | — | 16638.0 | 16638.0 | 16638.0 | 16638 |
| loc | passed | 1 | 609.0 | 609.0 | 609.0 | 609.0 | — | — | 609.0 | 609.0 | 609.0 | 609 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | — | — | 1.0 | 1.0 | 1.0 | 1.0 |

### Distribution and uncertainty

| Metric | p25 | p50 | p75 | p90 | p95 | p99 | IQR | CV% | SEM | CI95 low | CI95 high | CI95 method |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | 2569.0769 | 2569.0769 | 2569.0769 | 2569.0769 | 2569.0769 | 2569.0769 | 0.0 | — | — | — | — | undefined (n=1) |
| cold_startup_ms | 1432.647 | 1432.647 | 1432.647 | 1432.647 | 1432.647 | 1432.647 | 0.0 | — | — | — | — | undefined (n=1) |
| warm_e2e_ms | 43.8846 | 44.0739 | 47.9106 | 61.30458 | 65.76924 | 69.340968 | 4.026 | 28.133802 | 6.03645 | 31.217689 | 64.737431 | t-distribution df=n-1 (two-sided 95%) |
| cpu_time_ms | 11.71875 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 3.90625 | 66.666667 | 3.90625 | -0.712681 | 24.150181 | t-distribution df=n-1 (two-sided 95%) |
| cpu_user_ms | 0.0 | 0.0 | 3.90625 | 10.9375 | 13.28125 | 15.15625 | 3.90625 | 200.0 | 3.90625 | -8.525181 | 16.337681 | t-distribution df=n-1 (two-sided 95%) |
| cpu_system_ms | 0.0 | 7.8125 | 15.625 | 15.625 | 15.625 | 15.625 | 15.625 | 115.470054 | 4.510549 | -6.54208 | 22.16708 | t-distribution df=n-1 (two-sided 95%) |
| startup_only_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| ipc_overhead_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| in_process_computation_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | — | — | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | 10091.406415 | 10123.482903 | 10155.55939 | 10174.805283 | 10181.22058 | 10186.352818 | 64.152975 | 0.896194 | 64.152975 | 9308.342068 | 10938.623738 | t-distribution df=n-1 (two-sided 95%) |
| peak_memory_mb | 8.117188 | 8.136719 | 8.296875 | 8.392969 | 8.425 | 8.450625 | 0.179688 | 2.395714 | 0.113841 | 7.74065 | 8.720287 | t-distribution df=n-1 (two-sided 95%) |
| artifact_size_bytes | 562688.0 | 562688.0 | 562688.0 | 562688.0 | 562688.0 | 562688.0 | 0.0 | — | — | — | — | undefined (n=1) |
| source_size_bytes | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 16638.0 | 0.0 | — | — | — | — | undefined (n=1) |
| loc | 609.0 | 609.0 | 609.0 | 609.0 | 609.0 | 609.0 | 0.0 | — | — | — | — | undefined (n=1) |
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

- Durations (ms): 1432.647, 70.2339, 43.8846, 47.9106, 33.7848

| # | Expression | Phase | Duration (ms) | Status | Exit | CPU total (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | simple | cold | 1,432.6 | passed | 0 | 15.62 |
| 2 | simple | warm_sample_1 | 70.23 | passed | 0 | 15.62 |
| 3 | simple | warm_sample_2 | 43.88 | passed | 0 | 15.62 |
| 4 | simple | warm_sample_3 | 47.91 | passed | 0 | 15.62 |
| 5 | simple | warm_sample_4 | 33.78 | passed | 0 | — |

## Single-expression latency (separate processes)

Each expression is launched in separate processes; timings include process spawn, runtime startup and I/O (not pure computation). The `simple` expression reuses the warm samples; its cold launch is listed under `startup_sequence_ms` and `cold_startup_ms`.

| ID | Expression | Kind | Status | n | p50 (ms) | CI95 low | CI95 high | p95 (ms) | min (ms) | max (ms) | CPU p50 (ms) | Verified | Expected | Reason / errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| simple | 2 + 3 * 4 | numeric | passed | 5 | 44.07 | 31.22 | 64.74 | 65.77 | 33.78 | 70.23 | 15.62 | 5/5 | 14.0 |  |
| trig | sin(pi/2) + log(100) | numeric | passed | 5 | 47.90 | 31.04 | 56.93 | 53.81 | 29.24 | 54.55 | 15.62 | 5/5 | 3.0 |  |
| nested | ((2 + 3) * (4 - 1)) ^ 2 / 3 | numeric | passed | 5 | 37.39 | 23.36 | 43.48 | 40.87 | 24.43 | 41.32 | 15.62 | 5/5 | 75.0 |  |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Repeats | CPU (ms) | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 26.29 | 38.70 | — | 2/2 | — | 0.0 | 0.0 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 49.29 | 2,133.3 | 8.1 | 2/2 | 23.44 | 5.68434188608e-14 | 2.56395024851e-16 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 98.78 | 10,123.5 | 8.5 | 2/2 | 7.81 | 2.84217094304e-14 | 8.881784197e-16 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 49.79 | 2,053.9 | 8.1 | 2/2 | 15.62 | 7.1054273576e-15 | 2.11877655631e-15 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 38.29 | 2,615.3 | — | 2/2 | 7.81 | 1.42108547152e-13 | 7.1054273576e-16 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 23.85 | 2,100.5 | — | 2/2 | — | 4.4408920985e-16 | 2.22044604925e-16 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 33.45 | 1,522.0 | — | 2/2 | 15.62 | — | — |  |

### Workload details

- **single accuracy errors:** numeric cases 1 (compared 1), error cases 0 · max abs 0.0 · max rel 0.0 · mean abs 0.0 · mean rel 0.0 · RMSE 0.0 · aggregate verified 2/2

#### single repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 29.73 | 33.63 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |
| 2 | passed | 22.85 | 43.77 | 1/1 | 100.0% | — | — | — | 0 | passed | 0.0 | 0.0 |  |

- **single memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **mixed_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 5.68434188608e-14 · max rel 2.56395024851e-16 · mean abs 9.01084762361e-16 · mean rel 2.76505366305e-17 · RMSE 5.82048400857e-15 · aggregate verified 200/200

#### mixed_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 38.38 | 2,605.5 | 100/100 | 100.0% | — | 15.62 | 40.710672 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |
| 2 | passed | 60.20 | 1,661.2 | 100/100 | 100.0% | 8.1 | 31.25 | 51.911937 | 0 | passed | 5.68434188608e-14 | 2.56395024851e-16 |  |

- **mixed_100 memory:** 8.1 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 8.097656/8.097656/8.097656 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 accuracy errors:** numeric cases 1000 (compared 1000), error cases 0 · max abs 2.84217094304e-14 · max rel 8.881784197e-16 · mean abs 3.25093042179e-16 · mean rel 2.59491596474e-17 · RMSE 1.63414702056e-15 · aggregate verified 2000/2000

#### mixed_1000 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 99.41 | 10,059.3 | 1000/1000 | 100.0% | 8.4 | 15.62 | 15.717703 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |
| 2 | passed | 98.16 | 10,187.6 | 1000/1000 | 100.0% | 8.5 | 0.000 | 0.0 | 0 | passed | 2.84217094304e-14 | 8.881784197e-16 |  |

- **mixed_1000 memory:** 8.5 MB · status `passed` · polls 2 · repeats 2 · repeat min/max/mean 8.449219/8.457031/8.453125 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 7.1054273576e-15 · max rel 2.11877655631e-15 · mean abs 2.32764111804e-16 · mean rel 1.88567739952e-16 · RMSE 7.89247663382e-16 · aggregate verified 200/200

#### trig_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 57.20 | 1,748.2 | 100/100 | 100.0% | 8.1 | 15.62 | 27.31524 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |
| 2 | passed | 42.38 | 2,359.6 | 100/100 | 100.0% | — | 15.62 | 36.86898 | 0 | passed | 7.1054273576e-15 | 2.11877655631e-15 |  |

- **trig_100 memory:** 8.1 MB · status `passed` · polls 1 · repeats 1 · repeat min/max/mean 8.136719/8.136719/8.136719 MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 accuracy errors:** numeric cases 100 (compared 100), error cases 0 · max abs 1.42108547152e-13 · max rel 7.1054273576e-16 · mean abs 4.16907827705e-15 · mean rel 5.67758339134e-17 · RMSE 1.83387975535e-14 · aggregate verified 200/200

#### nested_100 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 39.78 | 2,514.1 | 100/100 | 100.0% | — | 0.000 | 0.0 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |
| 2 | passed | 36.81 | 2,716.6 | 100/100 | 100.0% | — | 15.62 | 42.446436 | 0 | passed | 1.42108547152e-13 | 7.1054273576e-16 |  |

- **nested_100 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **precision_50 accuracy errors:** numeric cases 50 (compared 50), error cases 0 · max abs 4.4408920985e-16 · max rel 2.22044604925e-16 · mean abs 4.41969594603e-17 · mean rel 5.33487194409e-17 · RMSE 9.75270569464e-17 · aggregate verified 100/100

#### precision_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 22.83 | 2,190.1 | 50/50 | 100.0% | — | — | — | 0 | passed | 4.4408920985e-16 | 2.22044604925e-16 |  |
| 2 | passed | 24.86 | 2,011.0 | 50/50 | 100.0% | — | — | — | 0 | passed | 4.4408920985e-16 | 2.22044604925e-16 |  |

- **precision_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled
- **errors_50 accuracy errors:** numeric cases 0 (compared 0), error cases 50 · max abs None · max rel None · mean abs None · mean rel None · RMSE None · aggregate verified 100/100

#### errors_50 repeats (2 completed of 2 requested)

| Repeat | Status | Duration (ms) | Throughput (expr/s) | Verified | Pass rate | Peak RSS (MB) | CPU total (ms) | CPU util % | Exit | Correctness | Max abs err | Max rel err | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | passed | 37.93 | 1,318.2 | 50/50 | 100.0% | — | 15.62 | 41.192893 | 0 | passed | — | — |  |
| 2 | passed | 28.97 | 1,725.8 | 50/50 | 100.0% | — | — | — | 0 | passed | — | — |  |

- **errors_50 memory:** — MB · status `unavailable` · polls 0 · repeats 0 · repeat min/max/mean —/—/— MB · psutil process-tree RSS sampled every ~5 ms in a monitor thread · process exited before RSS could be sampled

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Aggregate across repeats: 2802/2802 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Single-expression workloads: simple: passed (5/5); trig: passed (5/5); nested: passed (5/5)
- Accuracy error summary (max across workloads): max abs 1.42108547152e-13 · max rel 2.11877655631e-15 · max RMSE 1.83387975535e-14 · numeric cases 1351 (compared 1351) · error cases 50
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

- Source total: 16.2 KiB · 609 non-empty/non-comment-ish lines · 20 comment-ish lines · 50 blank lines · 679 total lines

| Source file | Bytes | LOC | Comments | Blanks | Total lines | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| calc.d | 16638 | 609 | 20 | 50 | 679 | f75ba6ae3d05cf46… |


- Artifact: `calc.exe` · 549.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 562688 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- `startup_only_ms`, `ipc_overhead_ms`, in-process parsing and computation latency are not separately measurable across the CLI process boundary (`unavailable`).
- CPU time is a lower bound from ~5 ms psutil process-tree polling; utilization is summed across threads/processes and may exceed 100%.
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree; workload peaks are the max across sequential repeats.
- Percentiles use linear interpolation; CI95 uses t(df=n-1) for 2<=n<=31 and 1.96 above that (small-sample intervals are wide/indicative).
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
