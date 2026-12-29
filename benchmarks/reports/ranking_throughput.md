# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch).
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | Workload | Expressions | Batch time (ms) | Verified |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 120,108.6 | mixed_1000 | 1,000 | 8.33 | 1000/1000 |
| 2 | [Rust](languages/rust.md) | 40,665.8 | mixed_1000 | 1,000 | 24.59 | 1000/1000 |
| 3 | [C++](languages/cpp.md) | 34,167.6 | mixed_1000 | 1,000 | 29.27 | 1000/1000 |
| 4 | [C#](languages/csharp.md) | 15,414.5 | mixed_1000 | 1,000 | 64.87 | 1000/1000 |
| 5 | [JavaScript](languages/javascript.md) | 14,388.8 | mixed_1000 | 1,000 | 69.50 | 1000/1000 |
| 6 | [Python](languages/python.md) | 12,321.2 | mixed_1000 | 1,000 | 81.16 | 1000/1000 |
| 7 | [TypeScript](languages/typescript.md) | 10,835.0 | mixed_1000 | 1,000 | 92.29 | 1000/1000 |
| 8 | [Java](languages/java.md) | 8,397.1 | mixed_1000 | 1,000 | 119.1 | 1000/1000 |
| 9 | [PowerShell](languages/powershell.md) | 792.35 | mixed_1000 | 1,000 | 1,262.1 | 1000/1000 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | Expressions | Verified | Failure reason |
| --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 817.53 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | errors_50 | passed | 2,995.2 | 50 | 50/50 |  |
| [C](languages/c.md) | errors_50 | passed | 8,433.8 | 50 | 50/50 |  |
| [Java](languages/java.md) | errors_50 | passed | 764.14 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 902.72 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 123.83 | 50 | 50/50 |  |
| [Python](languages/python.md) | errors_50 | passed | 1,045.1 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | errors_50 | passed | 2,120.0 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 673.65 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 1,648.8 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 6,123.1 | 100 | 100/100 |  |
| [C](languages/c.md) | mixed_100 | passed | 15,516.1 | 100 | 100/100 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,169.5 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 1,673.4 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 211.00 | 100 | 100/100 |  |
| [Python](languages/python.md) | mixed_100 | passed | 2,009.6 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 4,628.3 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,299.6 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 15,414.5 | 1,000 | 1000/1000 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 34,167.6 | 1,000 | 1000/1000 |  |
| [C](languages/c.md) | mixed_1000 | passed | 120,108.6 | 1,000 | 1000/1000 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 8,397.1 | 1,000 | 1000/1000 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 14,388.8 | 1,000 | 1000/1000 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 792.35 | 1,000 | 1000/1000 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 12,321.2 | 1,000 | 1000/1000 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 40,665.8 | 1,000 | 1000/1000 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 10,835.0 | 1,000 | 1000/1000 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,679.9 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 4,324.3 | 100 | 100/100 |  |
| [C](languages/c.md) | nested_100 | passed | 5,515.4 | 100 | 100/100 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,209.6 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 2,369.7 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 169.03 | 100 | 100/100 |  |
| [Python](languages/python.md) | nested_100 | passed | 2,157.1 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 5,884.7 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,156.1 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 1,013.3 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 2,177.3 | 50 | 50/50 |  |
| [C](languages/c.md) | precision_50 | passed | 8,131.8 | 50 | 50/50 |  |
| [Java](languages/java.md) | precision_50 | passed | 751.13 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 1,287.7 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 131.98 | 50 | 50/50 |  |
| [Python](languages/python.md) | precision_50 | passed | 1,003.4 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 2,772.7 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 649.58 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | single | passed | 14.61 | 1 | 1/1 |  |
| [C++](languages/cpp.md) | single | passed | 33.01 | 1 | 1/1 |  |
| [C](languages/c.md) | single | passed | 117.30 | 1 | 1/1 |  |
| [Java](languages/java.md) | single | passed | 12.86 | 1 | 1/1 |  |
| [JavaScript](languages/javascript.md) | single | passed | 17.15 | 1 | 1/1 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.72 | 1 | 1/1 |  |
| [Python](languages/python.md) | single | passed | 15.80 | 1 | 1/1 |  |
| [Rust](languages/rust.md) | single | passed | 39.79 | 1 | 1/1 |  |
| [TypeScript](languages/typescript.md) | single | passed | 13.45 | 1 | 1/1 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 1,885.7 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 5,859.2 | 100 | 100/100 |  |
| [C](languages/c.md) | trig_100 | passed | 15,668.1 | 100 | 100/100 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,299.7 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,701.0 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 215.34 | 100 | 100/100 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,943.3 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 4,507.2 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,230.5 | 100 | 100/100 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
