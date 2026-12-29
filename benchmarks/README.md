# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

## Overview

This directory is the generated home of the Polycalc benchmark platform. Deterministic workloads (`workloads.v1`) are evaluated by the centralized engine (`benchmarks/runner/bench.py`) against the independent high-precision reference (`benchmarks/runner/reference.py`), with reporting in `benchmarks/runner/report.py`.

Every timing is an end-to-end subprocess measurement. Unavailable metrics are shown as `—` here and carry an explicit status and reason in the per-language reports; values are never fabricated. Only verified results (overall status `passed` and metric status `passed`) are ranked.

## Methodology

- [Benchmark methodology](../docs/BENCHMARK_METHODOLOGY.md)
- [Known limitations](../docs/LIMITATIONS.md)
- [Security model](../docs/SECURITY.md)
- [Workload manifest](workloads/v1/manifest.json) — version `workloads.v1`, deterministic seed and sizes
- [Benchmark engine source](runner/bench.py) · [workload generator](workloads/generate.py) · [report generator](runner/report.py)
- [Correctness test report](reports/tests.md) and [correctness.json](results/correctness.json)

### Metric definitions (short)

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e p50 (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`; the headline aggregate is the p50 of the warm samples.
- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; includes process startup and I/O. The representative workload is `mixed_1000` when present, else `mixed_100`, else the largest verified workload.
- **Peak RAM (MB):** peak process-tree RSS sampled with `psutil` every ~5 ms during batch runs; a lower bound, not an exact peak. The representative value is the peak of the representative batch workload (`mixed_1000`, else `mixed_100`, else the largest workload).
- **Source LOC:** non-empty, non-comment-ish lines of manifest source files (heuristic). **Coverage:** fraction of the 9 spec categories declared supported.
- **In-process computation / parsing latency:** not separately measurable across the CLI process boundary; reported as `unavailable` in per-language reports.

## Hardware and environment

| Field | Value |
| --- | --- |
| Platform | Windows-11-10.0.26300-SP0 |
| OS version | 10.0.26300 |
| Machine | AMD64 |
| Processor | Intel64 Family 6 Model 183 Stepping 1, GenuineIntel |
| CPU count (logical) | 24 |
| CPU count (physical) | 16 |
| CPU max frequency (MHz) | 2200.0 |
| Total RAM (GB) | 15.8 |
| Python | 3.14.2 |
| psutil | 7.2.2 |

### Run environment

| Field | Value |
| --- | --- |
| Timestamp (UTC) | 2026-12-29T07:52:32Z |
| Mode | dev |
| Engine version | 1.0.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Git commit | e89f3fe44fe4465227b412833070bceb7c8fc65d |
| Quick mode | False |
| Warm samples requested | 5 |
| Per-process timeout (s) | 20.0 |
| Build timeout (s) | 120.0 |
| Output cap (bytes) | 1048576 |
| Workloads | single, mixed_100, mixed_1000, trig_100, nested_100, precision_50, errors_50 |

### Environment policy

- Run commands: policy allowlist; denylist stripped.
- Build commands: policy allowlist + essential non-secret Windows toolchain variables; denylist stripped.
- Denied environment variables present and stripped: APIFY_TOKEN, GAPGPT_API_KEY, GIMI_API_KEY, GITHUB_PERSONAL_ACCESS_TOKEN, OPENAI_API_KEY, XINGCHI_API_KEY.
- Working directory: subprocesses run in each implementation directory with a sanitized environment; no temp copy and no OS-level filesystem/network sandbox.
- Network isolation: `False` (policy intent only; see docs/SECURITY.md).

## Summary

> **Indicative/development numbers.** This summary is from a dev-mode run; do not cite it as an official ranking. See the mode warning at the top.

| Language | Status | Cold startup (ms) | Warm e2e p50 (ms) | Batch throughput (expr/s) | Peak RAM (MB) | Source LOC | Tests pass rate | Coverage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C](reports/languages/c.md) | `passed` | 83.39 | 3.97 | 120,108.6 | 2.2 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 49.11 | 56.27 | 15,414.5 | 20.9 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 107.3 | 9.75 | 34,167.6 | 2.7 | 543 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 67.86 | 69.51 | 8,397.1 | 46.5 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 67.15 | 50.00 | 14,388.8 | 48.2 | 442 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 274.4 | 255.8 | 792.35 | 176.2 | 549 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 47.80 | 49.08 | 12,321.2 | 21.6 | 386 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 79.83 | 8.07 | 40,665.8 | 3.1 | 598 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 78.40 | 72.43 | 10,835.0 | 62.7 | 518 | 100.0% | 100.0% |

`—` means unavailable or not passed; check the per-language report for the status and reason. Tests pass rate prefers `benchmarks/results/correctness.json` and falls back to the benchmark run snapshot. Coverage comes from the manifest `supported` categories (or correctness data as fallback).

## Rankings and detailed reports

- [Latency ranking](reports/ranking_latency.md) — cold startup and warm single-expression end-to-end latency (p50/p95/p99).
- [Throughput ranking](reports/ranking_throughput.md) — batch throughput per representative workload and per workload id.
- [Memory report](reports/memory.md) — peak RSS (lower bound), source and artifact sizes.
- [Accuracy report](reports/accuracy.md) — benchmark output verification and shared-test pass rates.
- [Coverage report](reports/coverage.md) — feature/category coverage ranking and matrix.
- [Tests report](reports/tests.md) — shared correctness test results and category breakdown.

### Language reports

| Language | Status | Implementation version | Error |
| --- | --- | --- | --- |
| [C](reports/languages/c.md) | `passed` | 1.0.0 |  |
| [C#](reports/languages/csharp.md) | `passed` | 1.0.0 |  |
| [C++](reports/languages/cpp.md) | `passed` | 1.0.0 |  |
| [Java](reports/languages/java.md) | `passed` | 1.0.0 |  |
| [JavaScript](reports/languages/javascript.md) | `passed` | 1.0.0 |  |
| [PowerShell](reports/languages/powershell.md) | `passed` | 1.0.0 |  |
| [Python](reports/languages/python.md) | `passed` | 1.0.0 |  |
| [Rust](reports/languages/rust.md) | `passed` | 1.0.0 |  |
| [TypeScript](reports/languages/typescript.md) | `passed` | 1.0.0 |  |

## Project progress

Source: [../registry/progress.json](../registry/progress.json).

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T07:40:13Z · `git_commit`: e89f3fe44fe4465227b412833070bceb7c8fc65d · tracked languages: 110

| Field | Value |
| --- | --- |
| discovered | 110 |
| implemented | 9 |
| executable | 9 |
| test_verified | 9 |
| benchmarked | 0 |
| failed | 0 |
| awaiting_runtime | 93 |
| not_implemented | 101 |
| planned | 8 |
| target_languages | 1500 |
| coverage_percent | 0.6 |
| coverage_percent_of_discovered | 8.1818 |

## Results files

- [latest.json](results/latest.json) — latest raw result (full raw samples, aggregates, statuses, hardware/environment metadata)
- [latest.csv](results/latest.csv) — flat rows per language × metric/workload
- Raw result history: `results/raw/` (3 run file(s), timestamped filenames)
- [correctness.json](results/correctness.json) — shared correctness test results
- [registry/progress.json](../registry/progress.json) — project progress tracker output

## Limitations

- Single-expression numbers include process spawn/runtime startup and are dominated by interpreter startup for several languages; use batch throughput to compare amortized evaluation speed.
- Peak memory is a sampled lower bound; short-lived peaks may be missed.
- Dev-mode sample counts are small; percentiles are coarse and indicative only. CI runners are shared and noisy and never produce official records.
- Subprocesses run with a sanitized environment and timeouts/output caps, but no OS-level filesystem or network sandbox on Windows.
- Full list: [docs/LIMITATIONS.md](../docs/LIMITATIONS.md).

## Regenerating

```powershell
py benchmarks/workloads/generate.py --write-defaults
py tests/engine.py --all
py benchmarks/runner/bench.py --all --mode dev
py benchmarks/runner/report.py
```
