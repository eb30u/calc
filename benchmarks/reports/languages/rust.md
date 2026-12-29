# Rust (`rust`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\rust\calc.exe"`
- **Build command:** `rustc -O calc.rs -o calc.exe`
- **Toolchain:** rustc
- **Compiler/runtime metadata:** rustc (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 525.8 | ms | 525.7793 | 525.7793 | 525.7793 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 74.42 | ms | 74.4231 | 74.4231 | 74.4231 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 8.27 | ms | 8.2697 | 19.91508 | 22.044616 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 27,654.5 | expr/s | 27654.484866 | 27654.484866 | 27654.484866 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 3.9 | MB | 3.214844 | 3.925 | 3.92875 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 3.929688 MB (mixed_1000); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 204.5 KiB | bytes | 209408.0 | 209408.0 | 209408.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 17.4 KiB | bytes | 17790.0 | 17790.0 | 17790.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.rs, build.cmd |
| Source LOC (lines) | passed | 598 | lines | 598.0 | 598.0 | 598.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 525.7793 | 525.7793 | 525.7793 | 525.7793 | 0.0 | 525.7793 | 525.7793 | 525.7793 | 525.7793 |
| cold_startup_ms | passed | 1 | 74.4231 | 74.4231 | 74.4231 | 74.4231 | 0.0 | 74.4231 | 74.4231 | 74.4231 | 74.4231 |
| warm_e2e_ms | passed | 5 | 11.1355 | 8.2697 | 7.6415 | 22.577 | 6.425453 | 8.2697 | 19.91508 | 22.044616 | 9.2674, 7.9219, 7.6415, 8.2697, 22.577 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 27654.484866 | 27654.484866 | 27654.484866 | 27654.484866 | 0.0 | 27654.484866 | 27654.484866 | 27654.484866 | 27654.484866 |
| peak_memory_mb | passed | 7 | 3.271764 | 3.214844 | 2.558594 | 3.929688 | 0.55459 | 3.214844 | 3.925 | 3.92875 | 3.214844, 3.914062, 3.929688, 2.636719, 2.558594, 3.125, 3.523438 |
| artifact_size_bytes | passed | 1 | 209408.0 | 209408.0 | 209408.0 | 209408.0 | 0.0 | 209408.0 | 209408.0 | 209408.0 | 209408 |
| source_size_bytes | passed | 1 | 17790.0 | 17790.0 | 17790.0 | 17790.0 | 0.0 | 17790.0 | 17790.0 | 17790.0 | 17790 |
| loc | passed | 1 | 598.0 | 598.0 | 598.0 | 598.0 | 0.0 | 598.0 | 598.0 | 598.0 | 598 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 30.77 | 32.50 | 3.2 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 24.58 | 4,068.5 | 3.9 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 36.16 | 27,654.5 | 3.9 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 21.27 | 4,700.8 | 2.6 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 23.22 | 4,307.1 | 2.6 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 25.44 | 1,965.7 | 3.1 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 22.66 | 2,206.3 | 3.5 |  |

### Workload details

- **single memory:** 3.2 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 3.9 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 3.9 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 3.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 3.5 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 17.4 KiB · 598 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.rs | 17751 | 596 |
| build.cmd | 39 | 2 |


- Artifact: `calc.exe` · 204.5 KiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 209408 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
