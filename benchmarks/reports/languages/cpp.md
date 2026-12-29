# C++ (`cpp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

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
| Build time (ms) | passed | 3,072.5 | ms | 3072.5277 | 3072.5277 | 3072.5277 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 117.6 | ms | 117.6177 | 117.6177 | 117.6177 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 10.06 | ms | 10.0632 | 18.44178 | 19.423556 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 21,845.8 | expr/s | 21845.794903 | 21845.794903 | 21845.794903 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 3.6 | MB | 2.777344 | 3.42539 | 3.600703 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.644531 MB (mixed_1000); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 350.0 KiB | bytes | 358400.0 | 358400.0 | 358400.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 18.2 KiB | bytes | 18652.0 | 18652.0 | 18652.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.cpp, build.cmd |
| Source LOC (lines) | passed | 543 | lines | 543.0 | 543.0 | 543.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 3072.5277 | 3072.5277 | 3072.5277 | 3072.5277 | 0.0 | 3072.5277 | 3072.5277 | 3072.5277 | 3072.5277 |
| cold_startup_ms | passed | 1 | 117.6177 | 117.6177 | 117.6177 | 117.6177 | 0.0 | 117.6177 | 117.6177 | 117.6177 | 117.6177 |
| warm_e2e_ms | passed | 5 | 12.31854 | 10.0632 | 8.3915 | 19.669 | 4.519075 | 10.0632 | 18.44178 | 19.423556 | 10.0632, 19.669, 8.3915, 13.5329, 9.9361 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 21845.794903 | 21845.794903 | 21845.794903 | 21845.794903 | 0.0 | 21845.794903 | 21845.794903 | 21845.794903 | 21845.794903 |
| peak_memory_mb | passed | 7 | 2.854911 | 2.777344 | 2.550781 | 3.644531 | 0.37547 | 2.777344 | 3.42539 | 3.600703 | 2.585938, 2.550781, 3.644531, 2.636719, 2.875, 2.777344, 2.914062 |
| artifact_size_bytes | passed | 1 | 358400.0 | 358400.0 | 358400.0 | 358400.0 | 0.0 | 358400.0 | 358400.0 | 358400.0 | 358400 |
| source_size_bytes | passed | 1 | 18652.0 | 18652.0 | 18652.0 | 18652.0 | 0.0 | 18652.0 | 18652.0 | 18652.0 | 18652 |
| loc | passed | 1 | 543.0 | 543.0 | 543.0 | 543.0 | 0.0 | 543.0 | 543.0 | 543.0 | 543 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 28.53 | 35.05 | 2.6 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 16.05 | 6,231.1 | 2.6 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 45.78 | 21,845.8 | 3.6 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 20.85 | 4,797.0 | 2.6 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 28.55 | 3,502.2 | 2.9 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 25.12 | 1,990.2 | 2.8 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 22.03 | 2,269.5 | 2.9 |  |

### Workload details

- **single memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 3.6 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 2.9 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 2.8 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 2.9 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
