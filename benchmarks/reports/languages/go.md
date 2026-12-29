# Go (`go`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `"C:\Users\LENOVO\Documents\Default Project\implementations\go\calc.exe"`
- **Build command:** `go build -o calc.exe calc.go`
- **Toolchain:** go
- **Compiler/runtime metadata:** go (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 147.3 | ms | 147.332 | 147.332 | 147.332 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 22.68 | ms | 22.6797 | 22.6797 | 22.6797 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 7.99 | ms | 7.9875 | 9.33084 | 9.389048 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 39,504.5 | expr/s | 39504.456104 | 39504.456104 | 39504.456104 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 3.3 | MB | 4.492188 | 5.548047 | 5.659609 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 5.6875 MB (nested_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 2.6 MiB | bytes | 2681856.0 | 2681856.0 | 2681856.0 | 1 | largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: calc.exe |
| Source size (bytes) | passed | 12.4 KiB | bytes | 12714.0 | 12714.0 | 12714.0 | 1 | sum of 2 source/build file(s) listed in manifest: calc.go, go.mod |
| Source LOC (lines) | passed | 570 | lines | 570.0 | 570.0 | 570.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 147.332 | 147.332 | 147.332 | 147.332 | 0.0 | 147.332 | 147.332 | 147.332 | 147.332 |
| cold_startup_ms | passed | 1 | 22.6797 | 22.6797 | 22.6797 | 22.6797 | 0.0 | 22.6797 | 22.6797 | 22.6797 | 22.6797 |
| warm_e2e_ms | passed | 5 | 8.27938 | 7.9875 | 7.1233 | 9.4036 | 0.929316 | 7.9875 | 9.33084 | 9.389048 | 9.4036, 9.0398, 7.9875, 7.8427, 7.1233 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 39504.456104 | 39504.456104 | 39504.456104 | 39504.456104 | 0.0 | 39504.456104 | 39504.456104 | 39504.456104 | 39504.456104 |
| peak_memory_mb | passed | 7 | 4.502232 | 4.492188 | 3.339844 | 5.6875 | 0.78163 | 4.492188 | 5.548047 | 5.659609 | 4.628906, 4.121094, 3.339844, 4.492188, 5.6875, 4.023438, 5.222656 |
| artifact_size_bytes | passed | 1 | 2681856.0 | 2681856.0 | 2681856.0 | 2681856.0 | 0.0 | 2681856.0 | 2681856.0 | 2681856.0 | 2681856 |
| source_size_bytes | passed | 1 | 12714.0 | 12714.0 | 12714.0 | 12714.0 | 0.0 | 12714.0 | 12714.0 | 12714.0 | 12714 |
| loc | passed | 1 | 570.0 | 570.0 | 570.0 | 570.0 | 0.0 | 570.0 | 570.0 | 570.0 | 570 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 27.04 | 36.99 | 4.6 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 23.50 | 4,254.4 | 4.1 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 25.31 | 39,504.5 | 3.3 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 21.89 | 4,568.1 | 4.5 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 28.14 | 3,554.0 | 5.7 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 23.08 | 2,166.6 | 4.0 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 24.31 | 2,056.5 | 5.2 |  |

### Workload details

- **single memory:** 4.6 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 4.1 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 3.3 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 4.5 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 5.7 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 4.0 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 5.2 MB · status `passed` · polls 1 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 12.4 KiB · 570 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.go | 12686 | 568 |
| go.mod | 28 | 2 |


- Artifact: `calc.exe` · 2.6 MiB · largest compiled artifact: calc.exe (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| calc.exe | 2681856 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
