# PowerShell (`powershell`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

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
| Cold startup (ms) | passed | 281.8 | ms | 281.8302 | 281.8302 | 281.8302 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 262.8 | ms | 262.8383 | 278.48852 | 280.939464 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 787.16 | expr/s | 787.155511 | 787.155511 | 787.155511 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 167.4 | MB | 169.148438 | 184.575 | 187.186875 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 187.839844 MB (trig_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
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
| cold_startup_ms | passed | 1 | 281.8302 | 281.8302 | 281.8302 | 281.8302 | 0.0 | 281.8302 | 281.8302 | 281.8302 | 281.8302 |
| warm_e2e_ms | passed | 5 | 264.24886 | 262.8383 | 254.8831 | 281.5522 | 10.787796 | 262.8383 | 278.48852 | 280.939464 | 254.8831, 266.2338, 255.7369, 262.8383, 281.5522 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 787.155511 | 787.155511 | 787.155511 | 787.155511 | 0.0 | 787.155511 | 787.155511 | 787.155511 | 787.155511 |
| peak_memory_mb | passed | 7 | 160.176339 | 169.148438 | 77.519531 | 187.839844 | 37.160479 | 169.148438 | 184.575 | 187.186875 | 77.519531, 175.144531, 167.351562, 187.839844, 167.273438, 169.148438, 176.957031 |
| artifact_size_bytes | unavailable | — | — | — | — | — | — | — | — | — | — |
| source_size_bytes | passed | 1 | 17763.0 | 17763.0 | 17763.0 | 17763.0 | 0.0 | 17763.0 | 17763.0 | 17763.0 | 17763 |
| loc | passed | 1 | 549.0 | 549.0 | 549.0 | 549.0 | 0.0 | 549.0 | 549.0 | 549.0 | 549 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 268.4 | 3.73 | 77.5 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 464.2 | 215.40 | 175.1 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 1,270.4 | 787.16 | 167.4 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 449.7 | 222.35 | 187.8 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 552.4 | 181.04 | 167.3 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 387.2 | 129.12 | 169.1 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 433.4 | 115.38 | 177.0 |  |

### Workload details

- **single memory:** 77.5 MB · status `passed` · polls 12 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 175.1 MB · status `passed` · polls 23 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 167.4 MB · status `passed` · polls 63 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 187.8 MB · status `passed` · polls 22 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 167.3 MB · status `passed` · polls 27 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 169.1 MB · status `passed` · polls 18 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 177.0 MB · status `passed` · polls 23 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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
