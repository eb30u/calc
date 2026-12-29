# F# (`fsharp`) — Benchmark Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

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
| Build time (ms) | passed | 648.0 | ms | 647.9644 | 647.9644 | 647.9644 | 1 | wall time around manifest build command (depends on toolchain/OS caches) |
| Cold startup (ms) | passed | 75.41 | ms | 75.4087 | 75.4087 | 75.4087 | 1 | first process launch + eval of '2 + 3 * 4' after build; includes runtime startup; OS caches not forcibly flushed; not pure computation |
| Warm e2e single (ms) | passed | 68.93 | ms | 68.9263 | 71.15768 | 71.171616 | 5 | 5 subsequent separate process launches + eval of '2 + 3 * 4'; includes process spawn and I/O; not pure computation; headline aggregate is p50 |
| In-process computation (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Parsing (ms) | unavailable | — | ms | — | — | — | — | CLI process boundary; not separately measurable |
| Batch throughput (expr/s) | passed | 14,802.1 | expr/s | 14802.052156 | 14802.052156 | 14802.052156 | 1 | representative workload 'mixed_1000' (1000 expressions in one process via stdin; includes process startup and I/O); workload: mixed_1000 |
| Peak memory (MB) | passed | 22.2 | MB | 20.996094 | 24.041797 | 24.248984 | 7 | representative batch workload 'mixed_1000': peak RSS of process tree sampled via psutil every ~5 ms; lower bound (short-lived peaks may be missed); max across measured workloads 24.300781 MB (mixed_100); single-shot processes are too short to sample reliably; workload: mixed_1000 |
| Artifact size (bytes) | passed | 3.2 MiB | bytes | 3312416.0 | 3312416.0 | 3312416.0 | 1 | largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols); artifact: out/FSharp.Core.dll |
| Source size (bytes) | passed | 14.9 KiB | bytes | 15240.0 | 15240.0 | 15240.0 | 1 | sum of 2 source/build file(s) listed in manifest: Calc.fs, calc.fsproj |
| Source LOC (lines) | passed | 443 | lines | 443.0 | 443.0 | 443.0 | 1 | non-empty, non-comment-ish lines across source files (heuristic) |
| Accuracy (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | accuracy from correctness report pass rate (186/186 tests passed); source: benchmarks/results/correctness.json |
| Shared tests pass rate (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 186/186 shared tests passed (correctness report); skipped=0, timeouts=0; source: benchmarks/results/correctness.json |
| Feature coverage (ratio) | passed | 1.0000 (100.0%) | ratio | 1.0 | 1.0 | 1.0 | 1 | 9/9 spec categories supported; missing: none |

## Raw samples and aggregates

| Metric | Status | n | mean | median | min | max | stdev | p50 | p95 | p99 | Samples |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| build_time_ms | passed | 1 | 647.9644 | 647.9644 | 647.9644 | 647.9644 | 0.0 | 647.9644 | 647.9644 | 647.9644 | 647.9644 |
| cold_startup_ms | passed | 1 | 75.4087 | 75.4087 | 75.4087 | 75.4087 | 0.0 | 75.4087 | 75.4087 | 75.4087 | 75.4087 |
| warm_e2e_ms | passed | 5 | 69.31158 | 68.9263 | 67.4507 | 71.1751 | 1.745158 | 68.9263 | 71.15768 | 71.171616 | 71.1751, 68.9263, 67.4507, 71.088, 67.9178 |
| in_process_computation_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| parsing_ms | unavailable | — | — | — | — | — | — | — | — | — | — |
| batch_throughput_expr_per_sec | passed | 1 | 14802.052156 | 14802.052156 | 14802.052156 | 14802.052156 | 0.0 | 14802.052156 | 14802.052156 | 14802.052156 | 14802.052156 |
| peak_memory_mb | passed | 7 | 21.219866 | 20.996094 | 17.355469 | 24.300781 | 2.387433 | 20.996094 | 24.041797 | 24.248984 | 17.355469, 24.300781, 22.1875, 19.265625, 20.996094, 20.996094, 23.4375 |
| artifact_size_bytes | passed | 1 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416.0 | 0.0 | 3312416.0 | 3312416.0 | 3312416.0 | 3312416 |
| source_size_bytes | passed | 1 | 15240.0 | 15240.0 | 15240.0 | 15240.0 | 0.0 | 15240.0 | 15240.0 | 15240.0 | 15240 |
| loc | passed | 1 | 443.0 | 443.0 | 443.0 | 443.0 | 0.0 | 443.0 | 443.0 | 443.0 | 443 |
| accuracy | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| test_pass_rate | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| feature_coverage | passed | 1 | 1.0 | 1.0 | 1.0 | 1.0 | 0.0 | 1.0 | 1.0 | 1.0 | 1.0 |

## Workloads

| Workload | Kind | Count | Status | Verified | Pass rate | Batch time (ms) | Throughput (expr/s) | Peak RAM (MB) | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| single | single | 1 | passed | 1/1 | 100.0% | 55.13 | 18.14 | 17.4 |  |
| mixed_100 | mixed | 100 | passed | 100/100 | 100.0% | 75.10 | 1,331.6 | 24.3 |  |
| mixed_1000 | mixed | 1000 | passed | 1000/1000 | 100.0% | 67.56 | 14,802.1 | 22.2 |  |
| trig_100 | trig | 100 | passed | 100/100 | 100.0% | 71.97 | 1,389.5 | 19.3 |  |
| nested_100 | nested | 100 | passed | 100/100 | 100.0% | 55.48 | 1,802.5 | 21.0 |  |
| precision_50 | precision | 50 | passed | 50/50 | 100.0% | 61.11 | 818.19 | 21.0 |  |
| errors_50 | errors | 50 | passed | 50/50 | 100.0% | 62.76 | 796.71 | 23.4 |  |

### Workload details

- **single memory:** 17.4 MB · status `passed` · polls 2 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_100 memory:** 24.3 MB · status `passed` · polls 4 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **mixed_1000 memory:** 22.2 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **trig_100 memory:** 19.3 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **nested_100 memory:** 21.0 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **precision_50 memory:** 21.0 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread
- **errors_50 memory:** 23.4 MB · status `passed` · polls 3 · psutil process-tree RSS sampled every ~5 ms in a monitor thread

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

- Source total: 14.9 KiB · 443 non-empty/non-comment-ish lines

| Source file | Bytes | LOC |
| --- | --- | --- |
| Calc.fs | 14885 | 431 |
| calc.fsproj | 355 | 12 |


- Artifact: `out/FSharp.Core.dll` · 3.2 MiB · largest compiled artifact: out/FSharp.Core.dll (15 candidate artifact file(s); excludes obj/ intermediates and debug symbols)

| Candidate artifact | Bytes |
| --- | --- |
| out/FSharp.Core.dll | 3312416 |
| out/calc.dll | 48128 |
| out/ru/FSharp.Core.resources.dll | 41736 |
| out/ja/FSharp.Core.resources.dll | 37144 |
| out/ko/FSharp.Core.resources.dll | 36120 |
| out/pl/FSharp.Core.resources.dll | 35616 |
| out/de/FSharp.Core.resources.dll | 35608 |
| out/fr/FSharp.Core.resources.dll | 35080 |
| out/it/FSharp.Core.resources.dll | 35080 |
| out/es/FSharp.Core.resources.dll | 34576 |
| out/cs/FSharp.Core.resources.dll | 34568 |
| out/pt-BR/FSharp.Core.resources.dll | 34080 |
| out/tr/FSharp.Core.resources.dll | 34064 |
| out/zh-Hans/FSharp.Core.resources.dll | 32520 |
| out/zh-Hant/FSharp.Core.resources.dll | 32024 |


## Limitations

- Timings are end-to-end process wall times (spawn + runtime startup + I/O + evaluation); they are not pure computation latency.
- In-process parsing and computation latency is not separately measurable across the CLI process boundary (`unavailable`).
- Peak memory is a lower bound from ~5 ms psutil polling of the process tree.
- Dev-mode results are indicative only and are not official records.
- See [docs/LIMITATIONS.md](../../../docs/LIMITATIONS.md) and [docs/BENCHMARK_METHODOLOGY.md](../../../docs/BENCHMARK_METHODOLOGY.md).
