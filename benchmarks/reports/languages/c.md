# C (`c`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\c\calc.exe"`
- **Build command:** `cmd /c build.cmd`
- **Toolchain:** cl
- **Compiler/runtime metadata:** cl (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 1,865.6 | ms | 1865.6228 | 1865.6228 | 1865.6228 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 83.39 | ms | 83.385 | 83.385 | 83.385 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 3.97 | ms | 3.9735 | 4.95076 | 5.045192 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 120,108.6 | expr/s | 120108.578162 | 120108.578162 | 120108.578162 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 2.2 | MB | 2.148438 | 3.364843 | 3.779218 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.882812 MB (nested_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 217.5 KiB | bytes | 222720.0 | 222720.0 | 222720.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 16.8 KiB | bytes | 17252.0 | 17252.0 | 17252.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.c, build.cmd |
| Source LOC (lines) | passed | 578 | lines | 578.0 | 578.0 | 578.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 1865.6228 | 1865.6228 | 1865.6228 | 1865.6228 | 0.0 | 1865.6228 | 1865.6228 | 1865.6228 | 1865.6228 |
| cold_startup_ms | passed | 1 | 83.385 | 83.385 | 83.385 | 83.385 | 0.0 | 83.385 | 83.385 | 83.385 | 83.385 |
| warm_e2e_ms | passed | 5 | 4.11428 | 3.9735 | 3.524 | 5.0688 | 0.662867 | 3.9735 | 4.95076 | 5.045192 | 5.0688, 3.9735, 3.524, 3.5265, 4.4786 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 120108.578162 | 120108.578162 | 120108.578162 | 120108.578162 | 0.0 | 120108.578162 | 120108.578162 | 120108.578162 | 120108.578162 |
| peak_memory_mb | passed | 7 | 2.387277 | 2.148438 | 2.121094 | 3.882812 | 0.65963 | 2.148438 | 3.364843 | 3.779218 | 2.15625, 2.125, 2.152344, 2.125, 3.882812, 2.148438, 2.121094 |
| artifact_size_bytes | passed | 1 | 222720.0 | 222720.0 | 222720.0 | 222720.0 | 0.0 | 222720.0 | 222720.0 | 222720.0 | 222720 |
| source_size_bytes | passed | 1 | 17252.0 | 17252.0 | 17252.0 | 17252.0 | 0.0 | 17252.0 | 17252.0 | 17252.0 | 17252 |
| loc | passed | 1 | 578.0 | 578.0 | 578.0 | 578.0 | 0.0 | 578.0 | 578.0 | 578.0 | 578 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 8.53 | 117.30 | 2.2 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 6.44 | 15,516.1 | 2.1 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 8.33 | 120,108.6 | 2.2 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 6.38 | 15,668.1 | 2.1 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 18.13 | 5,515.4 | 3.9 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 6.15 | 8,131.8 | 2.1 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 5.93 | 8,433.8 | 2.1 |  |

### Workload details

- **single memory:** 2.2 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 2.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 2.2 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 2.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 3.9 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 2.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 2.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 16.8 KiB · 578 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.c | 16387 | 551 |
| build.cmd | 865 | 27 |


- Artifact: `calc.exe` · 217.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 222720 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
