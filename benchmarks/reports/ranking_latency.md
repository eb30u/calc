# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e single (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`. Headline aggregate is p50; p95/p99 come from the raw samples (linear interpolation).
- Neither metric is pure computation: both include process spawn, runtime startup, and I/O.
- Only languages with overall status `passed` and a `passed` metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Warm single-expression end-to-end latency (p50, lower is better)

| Rank | Language | Warm p50 (ms) | p95 (ms) | p99 (ms) | Cold startup (ms) | Samples (warm) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 3.97 | 4.95 | 5.05 | 83.39 | 5 |
| 2 | [Rust](languages/rust.md) | 8.07 | 8.31 | 8.32 | 79.83 | 5 |
| 3 | [C++](languages/cpp.md) | 9.75 | 17.99 | 19.31 | 107.3 | 5 |
| 4 | [Python](languages/python.md) | 49.08 | 50.09 | 50.14 | 47.80 | 5 |
| 5 | [JavaScript](languages/javascript.md) | 50.00 | 81.68 | 83.72 | 67.15 | 5 |
| 6 | [C#](languages/csharp.md) | 56.27 | 92.41 | 95.59 | 49.11 | 5 |
| 7 | [Java](languages/java.md) | 69.51 | 79.01 | 80.26 | 67.86 | 5 |
| 8 | [TypeScript](languages/typescript.md) | 72.43 | 74.15 | 74.27 | 78.40 | 5 |
| 9 | [PowerShell](languages/powershell.md) | 255.8 | 287.9 | 292.3 | 274.4 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) |
| --- | --- | --- | --- |
| 1 | [Python](languages/python.md) | 47.80 | 49.08 |
| 2 | [C#](languages/csharp.md) | 49.11 | 56.27 |
| 3 | [JavaScript](languages/javascript.md) | 67.15 | 50.00 |
| 4 | [Java](languages/java.md) | 67.86 | 69.51 |
| 5 | [TypeScript](languages/typescript.md) | 78.40 | 72.43 |
| 6 | [Rust](languages/rust.md) | 79.83 | 8.07 |
| 7 | [C](languages/c.md) | 83.39 | 3.97 |
| 8 | [C++](languages/cpp.md) | 107.3 | 9.75 |
| 9 | [PowerShell](languages/powershell.md) | 274.4 | 255.8 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles are coarse and indicative only.
