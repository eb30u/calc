# TypeScript (`typescript`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `node calc.ts`
- **Build command:** `—`
- **Toolchain:** node
- **Compiler/runtime metadata:** node (runtime, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | unavailable | — | ms | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 78.40 | ms | 78.3995 | 78.3995 | 78.3995 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 72.43 | ms | 72.4283 | 74.14706 | 74.270692 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 10,835.0 | expr/s | 10835.010954 | 10835.010954 | 10835.010954 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 62.7 | MB | 61.085938 | 63.244141 | 63.408203 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 63.449219 MB (errors_50); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 13.0 KiB | bytes | 13293.0 | 13293.0 | 13293.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.ts |
| Source LOC (lines) | passed | 518 | lines | 518.0 | 518.0 | 518.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 78.3995 | 78.3995 | 78.3995 | 78.3995 | 0.0 | 78.3995 | 78.3995 | 78.3995 | 78.3995 |
| warm_e2e_ms | passed | 5 | 70.55776 | 72.4283 | 62.0115 | 74.3016 | 4.984552 | 72.4283 | 74.14706 | 74.270692 | 72.4283, 73.5289, 74.3016, 62.0115, 70.5185 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 10835.010954 | 10835.010954 | 10835.010954 | 10835.010954 | 0.0 | 10835.010954 | 10835.010954 | 10835.010954 | 10835.010954 |
| peak_memory_mb | passed | 7 | 61.767299 | 61.085938 | 60.710938 | 63.449219 | 1.155292 | 61.085938 | 63.244141 | 63.408203 | 60.890625, 62.765625, 62.691406, 61.085938, 60.710938, 60.777344, 63.449219 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 13293.0 | 13293.0 | 13293.0 | 13293.0 | 0.0 | 13293.0 | 13293.0 | 13293.0 | 13293 |
| loc | passed | 1 | 518.0 | 518.0 | 518.0 | 518.0 | 0.0 | 518.0 | 518.0 | 518.0 | 518 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 74.34 | 13.45 | 60.9 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 76.95 | 1,299.6 | 62.8 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 92.29 | 10,835.0 | 62.7 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 81.27 | 1,230.5 | 61.1 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 86.50 | 1,156.1 | 60.7 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 76.97 | 649.58 | 60.8 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 74.22 | 673.65 | 63.4 |  |

### Workload details

- **single memory:** 60.9 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 62.8 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 62.7 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 61.1 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 60.7 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 60.8 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 63.4 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 13.0 KiB · 518 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.ts | 13293 | 518 |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
