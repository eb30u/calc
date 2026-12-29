# Lua (`lua`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `lua calc.lua`
- **Build command:** `—`
- **Toolchain:** lua
- **Compiler/runtime metadata:** lua (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | unavailable | — | ms | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 15.85 | ms | 15.8455 | 15.8455 | 15.8455 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 14.44 | ms | 14.4416 | 18.48276 | 18.638072 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 32,432.6 | expr/s | 32432.572679 | 32432.572679 | 32432.572679 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 4.0 | MB | 3.9375 | 4.270703 | 4.307265 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 4.316406 MB (nested_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 19.3 KiB | bytes | 19725.0 | 19725.0 | 19725.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.lua |
| Source LOC (lines) | passed | 729 | lines | 729.0 | 729.0 | 729.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 15.8455 | 15.8455 | 15.8455 | 15.8455 | 0.0 | 15.8455 | 15.8455 | 15.8455 | 15.8455 |
| warm_e2e_ms | passed | 5 | 15.58602 | 14.4416 | 13.0398 | 18.6769 | 2.457301 | 14.4416 | 18.48276 | 18.638072 | 13.0398, 18.6769, 14.0656, 17.7062, 14.4416 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 32432.572679 | 32432.572679 | 32432.572679 | 32432.572679 | 0.0 | 32432.572679 | 32432.572679 | 32432.572679 | 32432.572679 |
| peak_memory_mb | passed | 7 | 3.555245 | 3.9375 | 2.296875 | 4.316406 | 0.801506 | 3.9375 | 4.270703 | 4.307265 | 4.164062, 2.558594, 3.972656, 2.296875, 4.316406, 3.640625, 3.9375 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 19725.0 | 19725.0 | 19725.0 | 19725.0 | 0.0 | 19725.0 | 19725.0 | 19725.0 | 19725 |
| loc | passed | 1 | 729.0 | 729.0 | 729.0 | 729.0 | 0.0 | 729.0 | 729.0 | 729.0 | 729 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 31.41 | 31.83 | 4.2 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 25.53 | 3,917.3 | 2.6 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 30.83 | 32,432.6 | 4.0 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 20.36 | 4,912.5 | 2.3 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 28.07 | 3,562.0 | 4.3 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 28.33 | 1,765.0 | 3.6 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 28.76 | 1,738.8 | 3.9 |  |

### Workload details

- **single memory:** 4.2 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 2.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 4.0 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 2.3 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 4.3 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 3.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 3.9 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 19.3 KiB · 729 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.lua | 19725 | 729 |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
