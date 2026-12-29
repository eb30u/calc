# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e single (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`. Headline aggregate is p50; p95/p99 come from the raw samples (linear interpolation).
- Neither metric is pure computation: both include process spawn, runtime startup, and I/O.
- Only languages with overall status `passed` and a `passed` metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Warm single-expression end-to-end latency (p50, lower is better)

| Rank | Language | Warm p50 (ms) | p95 (ms) | p99 (ms) | Cold startup (ms) | Samples (warm) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 4.49 | 4.64 | 4.66 | 101.4 | 5 |
| 2 | [Rust](languages/rust.md) | 8.27 | 19.92 | 22.04 | 74.42 | 5 |
| 3 | [C++](languages/cpp.md) | 10.06 | 18.44 | 19.42 | 117.6 | 5 |
| 4 | [JavaScript](languages/javascript.md) | 54.60 | 64.90 | 66.26 | 69.47 | 5 |
| 5 | [Python](languages/python.md) | 55.61 | 67.13 | 68.88 | 50.24 | 5 |
| 6 | [C#](languages/csharp.md) | 61.04 | 70.95 | 72.54 | 56.23 | 5 |
| 7 | [Java](languages/java.md) | 70.13 | 71.99 | 72.16 | 85.94 | 5 |
| 8 | [TypeScript](languages/typescript.md) | 100.2 | 104.3 | 104.9 | 108.9 | 5 |
| 9 | [PowerShell](languages/powershell.md) | 266.0 | 279.6 | 281.2 | 309.5 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) |
| --- | --- | --- | --- |
| 1 | [Python](languages/python.md) | 50.24 | 55.61 |
| 2 | [C#](languages/csharp.md) | 56.23 | 61.04 |
| 3 | [JavaScript](languages/javascript.md) | 69.47 | 54.60 |
| 4 | [Rust](languages/rust.md) | 74.42 | 8.27 |
| 5 | [Java](languages/java.md) | 85.94 | 70.13 |
| 6 | [C](languages/c.md) | 101.4 | 4.49 |
| 7 | [TypeScript](languages/typescript.md) | 108.9 | 100.2 |
| 8 | [C++](languages/cpp.md) | 117.6 | 10.06 |
| 9 | [PowerShell](languages/powershell.md) | 309.5 | 266.0 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles are coarse and indicative only.
