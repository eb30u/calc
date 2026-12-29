# PowerShell (`powershell`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `powershell -NoProfile -ExecutionPolicy Bypass -File calc.ps1`
- **Build command:** `—`
- **Toolchain:** powershell
- **Compiler/runtime metadata:** PowerShell (interpreter, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | unavailable | — | ms | — | — | — | — | no build step (manifest build is null) |
| Cold startup (ms) | passed | 309.5 | ms | 309.4804 | 309.4804 | 309.4804 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 266.0 | ms | 266.0427 | 279.6103 | 281.18966 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 793.62 | expr/s | 793.617348 | 793.617348 | 793.617348 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 176.3 | MB | 176.203125 | 187.063281 | 190.593906 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 191.476562 MB (trig_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | unavailable | — | bytes | — | — | — | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| Source size (bytes) | passed | 17.3 KiB | bytes | 17763.0 | 17763.0 | 17763.0 | 1 | sum of 1 source/build file(s) listed in manifest: calc.ps1 |
| Source LOC (lines) | passed | 549 | lines | 549.0 | 549.0 | 549.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| cold_startup_ms | passed | 1 | 309.4804 | 309.4804 | 309.4804 | 309.4804 | 0.0 | 309.4804 | 309.4804 | 309.4804 | 309.4804 |
| warm_e2e_ms | passed | 5 | 266.6358 | 266.0427 | 253.7512 | 281.5845 | 10.706269 | 266.0427 | 279.6103 | 281.18966 | 266.0427, 271.7135, 281.5845, 253.7512, 260.0871 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 793.617348 | 793.617348 | 793.617348 | 793.617348 | 0.0 | 793.617348 | 793.617348 | 793.617348 | 793.617348 |
| peak_memory_mb | passed | 7 | 159.810826 | 176.203125 | 78.558594 | 191.476562 | 37.507233 | 176.203125 | 187.063281 | 190.593906 | 78.558594, 176.203125, 176.3125, 191.476562, 161.628906, 157.730469, 176.765625 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 17763.0 | 17763.0 | 17763.0 | 17763.0 | 0.0 | 17763.0 | 17763.0 | 17763.0 | 17763 |
| loc | passed | 1 | 549.0 | 549.0 | 549.0 | 549.0 | 0.0 | 549.0 | 549.0 | 549.0 | 549 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 280.6 | 3.56 | 78.6 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 473.8 | 211.06 | 176.2 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 1,260.1 | 793.62 | 176.3 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 428.5 | 233.36 | 191.5 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 568.9 | 175.76 | 161.6 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 404.8 | 123.51 | 157.7 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 421.8 | 118.54 | 176.8 |  |

### Workload details

- **single memory:** 78.6 MB · status `passed` · polls 14 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 176.2 MB · status `passed` · polls 25 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 176.3 MB · status `passed` · polls 66 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 191.5 MB · status `passed` · polls 24 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 161.6 MB · status `passed` · polls 30 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 157.7 MB · status `passed` · polls 19 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 176.8 MB · status `passed` · polls 21 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 17.3 KiB · 549 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| calc.ps1 | 17763 | 549 |


- Artifact: unavailable — no compiled artifact found (interpreted implementation or build produced no artifact)

## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
