# C# (`csharp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../../README.md) · [Latency](../ranking_latency.md) · [Throughput](../ranking_throughput.md) · [Memory](../memory.md) · [Accuracy](../accuracy.md) · [Coverage](../coverage.md) · [Tests](../tests.md) · [Methodology](../../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../../docs/LIMITATIONS.md) · [Security model](../../../docs/SECURITY.md) · [Latest JSON](../../results/latest.json) · [Correctness JSON](../../results/correctness.json)

## Status

- **Overall status:** `passed`
- **Error:** —
- **Implementation version:** `1.0.0`
- **Manifest status:** `done` · manifest schema `1.0.0`
- **Run command:** `dotnet out/calc.dll`
- **Build command:** `dotnet build -c Release -o out --nologo -v q`
- **Toolchain:** dotnet
- **Compiler/runtime metadata:** dotnet (compiler, version unpinned)
- **Dependencies:** none (stdlib only)
- **Manifest notes:** —

## Metrics

| Metric | Status | Value | Unit | p50 | p95 | p99 | n | Notes / reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build time (ms) | passed | 663.9 | ms | 663.8783 | 663.8783 | 663.8783 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 56.23 | ms | 56.2284 | 56.2284 | 56.2284 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 61.04 | ms | 61.0359 | 70.94936 | 72.542032 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 18,532.0 | expr/s | 18532.040044 | 18532.040044 | 18532.040044 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 18.1 | MB | 20.117188 | 21.288672 | 21.407734 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 21.4375 MB (single); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 14.5 KiB | bytes | 14848.0 | 14848.0 | 14848.0 | 1 | largest compiled artifact: out/calc.dll (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/calc.dll |
| Source size (bytes) | passed | 21.1 KiB | bytes | 21637.0 | 21637.0 | 21637.0 | 1 | sum of 2 source/build file(s) listed in manifest: Program.cs, calc.csproj |
| Source LOC (lines) | passed | 629 | lines | 629.0 | 629.0 | 629.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 663.8783 | 663.8783 | 663.8783 | 663.8783 | 0.0 | 663.8783 | 663.8783 | 663.8783 | 663.8783 |
| cold_startup_ms | passed | 1 | 56.2284 | 56.2284 | 56.2284 | 56.2284 | 0.0 | 56.2284 | 56.2284 | 56.2284 | 56.2284 |
| warm_e2e_ms | passed | 5 | 63.32306 | 61.0359 | 59.2786 | 72.9402 | 5.542679 | 61.0359 | 70.94936 | 72.542032 | 61.0359, 59.2786, 72.9402, 62.986, 60.3746 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 18532.040044 | 18532.040044 | 18532.040044 | 18532.040044 | 0.0 | 18532.040044 | 18532.040044 | 18532.040044 | 18532.040044 |
| peak_memory_mb | passed | 7 | 19.595424 | 20.117188 | 17.144531 | 21.4375 | 1.603319 | 20.117188 | 21.288672 | 21.407734 | 21.4375, 20.941406, 18.089844, 20.117188, 20.625, 17.144531, 18.8125 |
| artifact_size_bytes | passed | 1 | 14848.0 | 14848.0 | 14848.0 | 14848.0 | 0.0 | 14848.0 | 14848.0 | 14848.0 | 14848 |
| source_size_bytes | passed | 1 | 21637.0 | 21637.0 | 21637.0 | 21637.0 | 0.0 | 21637.0 | 21637.0 | 21637.0 | 21637 |
| loc | passed | 1 | 629.0 | 629.0 | 629.0 | 629.0 | 0.0 | 629.0 | 629.0 | 629.0 | 629 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 63.26 | 15.81 | 21.4 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 67.48 | 1,481.9 | 20.9 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 53.96 | 18,532.0 | 18.1 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 50.45 | 1,982.1 | 20.1 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 59.46 | 1,681.7 | 20.6 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 47.05 | 1,062.7 | 17.1 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 46.78 | 1,068.9 | 18.8 |  |

### Workload details

- **single memory:** 21.4 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 20.9 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 18.1 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 20.1 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 20.6 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 17.1 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 18.8 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 21.1 KiB · 629 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| Program.cs | 21224 | 617 |
| calc.csproj | 413 | 12 |


- Artifact: `out/calc.dll` · 14.5 KiB · largest compiled artifact: out/calc.dll (1 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| out/calc.dll | 14848 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
