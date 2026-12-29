# Java (`java`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `java -cp . Calc`
- **Build command:** `javac Calc.java`
- **Toolchain:** javac, java
- **Compiler/runtime metadata:** javac (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 495.4 | ms | 495.3587 | 495.3587 | 495.3587 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 67.86 | ms | 67.8634 | 67.8634 | 67.8634 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 69.51 | ms | 69.5094 | 79.01332 | 80.264504 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 8,397.1 | expr/s | 8397.109379 | 8397.109379 | 8397.109379 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 46.5 | MB | 37.539062 | 44.465234 | 46.099296 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 46.507812 MB (mixed_1000); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 7.1 KiB | bytes | 7309.0 | 7309.0 | 7309.0 | 1 | largest compiled artifact: Calc.class (5 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: Calc.class |
| Source size (bytes) | passed | 18.1 KiB | bytes | 18562.0 | 18562.0 | 18562.0 | 1 | sum of 1 source/build file(s) listed in manifest: Calc.java |
| Source LOC (lines) | passed | 511 | lines | 511.0 | 511.0 | 511.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 495.3587 | 495.3587 | 495.3587 | 495.3587 | 0.0 | 495.3587 | 495.3587 | 495.3587 | 495.3587 |
| cold_startup_ms | passed | 1 | 67.8634 | 67.8634 | 67.8634 | 67.8634 | 0.0 | 67.8634 | 67.8634 | 67.8634 | 67.8634 |
| warm_e2e_ms | passed | 5 | 64.51802 | 69.5094 | 49.7281 | 80.5773 | 13.961527 | 69.5094 | 79.01332 | 80.264504 | 80.5773, 69.5094, 72.7574, 50.0179, 49.7281 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 8397.109379 | 8397.109379 | 8397.109379 | 8397.109379 | 0.0 | 8397.109379 | 8397.109379 | 8397.109379 | 8397.109379 |
| peak_memory_mb | passed | 7 | 38.927455 | 37.539062 | 36.292969 | 46.507812 | 3.513404 | 37.539062 | 44.465234 | 46.099296 | 36.292969, 37.539062, 46.507812, 38.253906, 39.699219, 37.0625, 37.136719 |
| artifact_size_bytes | passed | 1 | 7309.0 | 7309.0 | 7309.0 | 7309.0 | 0.0 | 7309.0 | 7309.0 | 7309.0 | 7309 |
| source_size_bytes | passed | 1 | 18562.0 | 18562.0 | 18562.0 | 18562.0 | 0.0 | 18562.0 | 18562.0 | 18562.0 | 18562 |
| loc | passed | 1 | 511.0 | 511.0 | 511.0 | 511.0 | 0.0 | 511.0 | 511.0 | 511.0 | 511 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 77.76 | 12.86 | 36.3 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 85.50 | 1,169.5 | 37.5 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 119.1 | 8,397.1 | 46.5 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 76.94 | 1,299.7 | 38.3 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 82.67 | 1,209.6 | 39.7 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 66.57 | 751.13 | 37.1 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 65.43 | 764.14 | 37.1 |  |

### Workload details

- **single memory:** 36.3 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 37.5 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 46.5 MB · status `passed` · polls 5 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 38.3 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 39.7 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 37.1 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 37.1 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 18.1 KiB · 511 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| Calc.java | 18562 | 511 |


- Artifact: `Calc.class` · 7.1 KiB · largest compiled artifact: Calc.class (5 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| Calc.class | 7309 |
| Calc$Parser.class | 5423 |
| Calc$Kind.class | 1188 |
| Calc$Token.class | 429 |
| Calc$CalcError.class | 352 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
