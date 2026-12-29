# C++ (`cpp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\cpp\calc.exe"`
- **Build command:** `cmd /c build.cmd`
- **Toolchain:** cl
- **Compiler/runtime metadata:** cl (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 2,761.7 | ms | 2761.6963 | 2761.6963 | 2761.6963 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 107.3 | ms | 107.3324 | 107.3324 | 107.3324 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 9.75 | ms | 9.747 | 17.98614 | 19.312988 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 34,167.6 | expr/s | 34167.592039 | 34167.592039 | 34167.592039 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 2.7 | MB | 2.660156 | 3.514453 | 3.543515 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.550781 MB (single); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 350.0 KiB | bytes | 358400.0 | 358400.0 | 358400.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 18.2 KiB | bytes | 18652.0 | 18652.0 | 18652.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.cpp, build.cmd |
| Source LOC (lines) | passed | 543 | lines | 543.0 | 543.0 | 543.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 2761.6963 | 2761.6963 | 2761.6963 | 2761.6963 | 0.0 | 2761.6963 | 2761.6963 | 2761.6963 | 2761.6963 |
| cold_startup_ms | passed | 1 | 107.3324 | 107.3324 | 107.3324 | 107.3324 | 0.0 | 107.3324 | 107.3324 | 107.3324 | 107.3324 |
| warm_e2e_ms | passed | 5 | 11.81496 | 9.747 | 8.8785 | 19.6447 | 4.472102 | 9.747 | 17.98614 | 19.312988 | 8.8785, 19.6447, 11.3519, 9.747, 9.4527 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 34167.592039 | 34167.592039 | 34167.592039 | 34167.592039 | 0.0 | 34167.592039 | 34167.592039 | 34167.592039 | 34167.592039 |
| peak_memory_mb | passed | 7 | 2.887835 | 2.660156 | 2.371094 | 3.550781 | 0.453432 | 2.660156 | 3.514453 | 3.543515 | 3.550781, 2.371094, 2.652344, 2.660156, 3.429688, 3.0, 2.550781 |
| artifact_size_bytes | passed | 1 | 358400.0 | 358400.0 | 358400.0 | 358400.0 | 0.0 | 358400.0 | 358400.0 | 358400.0 | 358400 |
| source_size_bytes | passed | 1 | 18652.0 | 18652.0 | 18652.0 | 18652.0 | 0.0 | 18652.0 | 18652.0 | 18652.0 | 18652 |
| loc | passed | 1 | 543.0 | 543.0 | 543.0 | 543.0 | 0.0 | 543.0 | 543.0 | 543.0 | 543 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 30.29 | 33.01 | 3.6 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 16.33 | 6,123.1 | 2.4 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 29.27 | 34,167.6 | 2.7 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 17.07 | 5,859.2 | 2.7 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 23.12 | 4,324.3 | 3.4 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 22.96 | 2,177.3 | 3.0 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 16.69 | 2,995.2 | 2.6 |  |

### Workload details

- **single memory:** 3.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 2.4 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 2.7 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 2.7 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 3.4 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 3.0 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

## Correctness (benchmark run)

- Status: `passed`
- Batch outputs verified: 1401/1401 (pass rate 100.0%)
- Cold single (`2 + 3 * 4`): status `passed`, verified 1/1
- Warm single (`2 + 3 * 4`): status `passed`, verified 5/5
- Notes: batch outputs verified against the high-precision reference; tolerance 1e-9 (abs(actual-expected) <= 1e-9 * max(1, abs(expected))); stdin mode must exit 0 and print one line per expression

### Shared test vectors (from correctness.json)

- Status: `passed` · passed 186/186 · pass rate 100.0% · failed 0 · skipped 0 · timeouts 0

## Feature coverage

- Coverage: 100.0% (9/9 spec categories)
- Supported (manifest): arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans
- Covered: arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans
- Missing: none
- Features declared true: 30/35 · mandatory tier 17 · optional tier 18

## Source and artifact

- Source total: 18.2 KiB · 543 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.cpp | 17768 | 516 |
| build.cmd | 884 | 27 |


- Artifact: `calc.exe` · 350.0 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 358400 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
