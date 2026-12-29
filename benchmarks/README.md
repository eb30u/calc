# Polycalc Benchmarks

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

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
| Timestamp (UTC) | 2026-12-29T09:16:42Z |
| Mode | dev |
| Engine version | 1.0.0 |
| Schema version | 1.0.0 |
| Workload version | workloads.v1 |
| Git commit | 5a94e303c1327aa8a8462597cf97e2ac4a9584eb |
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
| [C](reports/languages/c.md) | `passed` | 63.02 | 4.20 | 109,674.4 | 2.2 | 578 | 100.0% | 100.0% |
| [C#](reports/languages/csharp.md) | `passed` | 41.88 | 41.64 | 20,049.0 | 20.6 | 629 | 100.0% | 100.0% |
| [C++](reports/languages/cpp.md) | `passed` | 114.5 | 6.25 | 95,051.6 | 2.2 | 543 | 100.0% | 100.0% |
| [F#](reports/languages/fsharp.md) | `passed` | 75.41 | 68.93 | 14,802.1 | 22.2 | 443 | 100.0% | 100.0% |
| [Go](reports/languages/go.md) | `passed` | 22.68 | 7.99 | 39,504.5 | 3.3 | 570 | 100.0% | 100.0% |
| [Groovy](reports/languages/groovy.md) | `passed` | 1,940.8 | 1,886.0 | 415.29 | 387.8 | 616 | 100.0% | 100.0% |
| [Java](reports/languages/java.md) | `passed` | 77.91 | 76.60 | 9,364.7 | 45.7 | 511 | 100.0% | 100.0% |
| [JavaScript](reports/languages/javascript.md) | `passed` | 35.13 | 37.18 | 16,756.2 | 49.4 | 442 | 100.0% | 100.0% |
| [Lua](reports/languages/lua.md) | `passed` | 15.85 | 14.44 | 32,432.6 | 4.0 | 729 | 100.0% | 100.0% |
| [Perl](reports/languages/perl.md) | `passed` | 42.80 | 33.34 | 11,871.2 | 11.1 | 442 | 100.0% | 100.0% |
| [PHP](reports/languages/php.md) | `passed` | 57.60 | 61.15 | 16,246.0 | 14.3 | 560 | 100.0% | 100.0% |
| [PowerShell](reports/languages/powershell.md) | `passed` | 281.8 | 262.8 | 787.16 | 167.4 | 549 | 100.0% | 100.0% |
| [Python](reports/languages/python.md) | `passed` | 54.29 | 51.49 | 14,449.9 | 21.6 | 386 | 100.0% | 100.0% |
| [Ruby](reports/languages/ruby.md) | `passed` | 159.5 | 152.2 | 5,426.8 | 18.8 | 413 | 100.0% | 100.0% |
| [Rust](reports/languages/rust.md) | `passed` | 82.52 | 8.14 | 42,697.6 | 3.7 | 598 | 100.0% | 100.0% |
| [TypeScript](reports/languages/typescript.md) | `passed` | 93.43 | 65.04 | 11,442.9 | 64.8 | 518 | 100.0% | 100.0% |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 61.36 | 57.60 | 14,008.7 | 24.1 | 636 | 100.0% | 100.0% |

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
| [F#](reports/languages/fsharp.md) | `passed` | 1.0.0 |  |
| [Go](reports/languages/go.md) | `passed` | 1.0.0 |  |
| [Groovy](reports/languages/groovy.md) | `passed` | 1.0.0 |  |
| [Java](reports/languages/java.md) | `passed` | 1.0.0 |  |
| [JavaScript](reports/languages/javascript.md) | `passed` | 1.0.0 |  |
| [Lua](reports/languages/lua.md) | `passed` | 1.0.0 |  |
| [Perl](reports/languages/perl.md) | `passed` | 1.0.0 |  |
| [PHP](reports/languages/php.md) | `passed` | 1.0.0 |  |
| [PowerShell](reports/languages/powershell.md) | `passed` | 1.0.0 |  |
| [Python](reports/languages/python.md) | `passed` | 1.0.0 |  |
| [Ruby](reports/languages/ruby.md) | `passed` | 1.0.0 |  |
| [Rust](reports/languages/rust.md) | `passed` | 1.0.0 |  |
| [TypeScript](reports/languages/typescript.md) | `passed` | 1.0.0 |  |
| [VB.NET](reports/languages/vbnet.md) | `passed` | 1.0.0 |  |

## Project progress

Source: [../registry/progress.json](../registry/progress.json).

- `schema_version`: 1.0.0 · `generated_at`: 2026-12-29T09:14:52Z · `git_commit`: 5a94e303c1327aa8a8462597cf97e2ac4a9584eb · tracked languages: 110

| Field | Value |
| --- | --- |
| discovered | 110 |
| implemented | 17 |
| executable | 17 |
| test_verified | 17 |
| benchmarked | 16 |
| failed | 1 |
| awaiting_runtime | 87 |
| not_implemented | 93 |
| planned | 6 |
| target_languages | 1500 |
| coverage_percent | 1.1333 |
| coverage_percent_of_discovered | 15.4545 |

## Results files

- [latest.json](results/latest.json) — latest raw result (full raw samples, aggregates, statuses, hardware/environment metadata)
- [latest.csv](results/latest.csv) — flat rows per language × metric/workload
- Raw result history: `results/raw/` (7 run file(s), timestamped filenames)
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
