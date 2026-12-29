# Groovy (`groovy`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `py -3 run.py`
- **Build command:** `—`
- **Toolchain:** groovy
- **Compiler/runtime metadata:** groovy (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | unavailable | — | ms | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 1,940.8 | ms | 1940.7772 | 1940.7772 | 1940.7772 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 1,886.0 | ms | 1885.9626 | 1980.52086 | 1989.917052 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 415.29 | expr/s | 415.289032 | 415.289032 | 415.289032 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 387.8 | MB | 381.929688 | 391.585547 | 391.648359 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 391.664062 MB (trig_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 21.7 KiB | bytes | 22187.0 | 22187.0 | 22187.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.groovy, run.py |
| Source LOC (lines) | passed | 616 | lines | 616.0 | 616.0 | 616.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 1940.7772 | 1940.7772 | 1940.7772 | 1940.7772 | 0.0 | 1940.7772 | 1940.7772 | 1940.7772 | 1940.7772 |
| warm_e2e_ms | passed | 5 | 1910.4437 | 1885.9626 | 1863.3402 | 1992.2661 | 52.814674 | 1885.9626 | 1980.52086 | 1989.917052 | 1863.3402, 1885.9626, 1992.2661, 1877.1097, 1933.5399 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 415.289032 | 415.289032 | 415.289032 | 415.289032 | 0.0 | 415.289032 | 415.289032 | 415.289032 | 415.289032 |
| peak_memory_mb | passed | 7 | 378.996652 | 381.929688 | 355.953125 | 391.664062 | 13.94459 | 381.929688 | 391.585547 | 391.648359 | 380.566406, 391.402344, 387.75, 391.664062, 363.710938, 355.953125, 381.929688 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 22187.0 | 22187.0 | 22187.0 | 22187.0 | 0.0 | 22187.0 | 22187.0 | 22187.0 | 22187 |
| loc | passed | 1 | 616.0 | 616.0 | 616.0 | 616.0 | 0.0 | 616.0 | 616.0 | 616.0 | 616 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 1,947.3 | 0.51 | 380.6 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 2,185.2 | 45.76 | 391.4 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 2,408.0 | 415.29 | 387.8 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 2,025.8 | 49.36 | 391.7 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 2,096.2 | 47.71 | 363.7 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 1,980.8 | 25.24 | 356.0 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 1,940.2 | 25.77 | 381.9 |  |

### Workload details

- **single memory:** 380.6 MB · status `passed` · polls 93 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 391.4 MB · status `passed` · polls 107 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 387.8 MB · status `passed` · polls 123 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 391.7 MB · status `passed` · polls 105 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 363.7 MB · status `passed` · polls 106 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 356.0 MB · status `passed` · polls 100 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 381.9 MB · status `passed` · polls 96 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 21.7 KiB · 616 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.groovy | 19763 | 551 |
| run.py | 2424 | 65 |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
