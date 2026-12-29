# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch).
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | Workload | Expressions | Batch time (ms) | Verified |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 111,871.8 | mixed_1000 | 1,000 | 8.94 | 1000/1000 |
| 2 | [Rust](languages/rust.md) | 27,654.5 | mixed_1000 | 1,000 | 36.16 | 1000/1000 |
| 3 | [C++](languages/cpp.md) | 21,845.8 | mixed_1000 | 1,000 | 45.78 | 1000/1000 |
| 4 | [C#](languages/csharp.md) | 18,532.0 | mixed_1000 | 1,000 | 53.96 | 1000/1000 |
| 5 | [JavaScript](languages/javascript.md) | 16,270.5 | mixed_1000 | 1,000 | 61.46 | 1000/1000 |
| 6 | [Python](languages/python.md) | 15,522.7 | mixed_1000 | 1,000 | 64.42 | 1000/1000 |
| 7 | [TypeScript](languages/typescript.md) | 12,501.1 | mixed_1000 | 1,000 | 79.99 | 1000/1000 |
| 8 | [Java](languages/java.md) | 10,285.1 | mixed_1000 | 1,000 | 97.23 | 1000/1000 |
| 9 | [PowerShell](languages/powershell.md) | 793.62 | mixed_1000 | 1,000 | 1,260.1 | 1000/1000 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | Expressions | Verified | Failure reason |
| --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 1,068.9 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | errors_50 | passed | 2,269.5 | 50 | 50/50 |  |
| [C](languages/c.md) | errors_50 | passed | 6,242.4 | 50 | 50/50 |  |
| [Java](languages/java.md) | errors_50 | passed | 727.76 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 743.58 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 118.54 | 50 | 50/50 |  |
| [Python](languages/python.md) | errors_50 | passed | 997.51 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | errors_50 | passed | 2,206.3 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 564.01 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 1,481.9 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 6,231.1 | 100 | 100/100 |  |
| [C](languages/c.md) | mixed_100 | passed | 12,920.7 | 100 | 100/100 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,346.2 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 1,830.6 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 211.06 | 100 | 100/100 |  |
| [Python](languages/python.md) | mixed_100 | passed | 1,966.0 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 4,068.5 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,118.0 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 18,532.0 | 1,000 | 1000/1000 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 21,845.8 | 1,000 | 1000/1000 |  |
| [C](languages/c.md) | mixed_1000 | passed | 111,871.8 | 1,000 | 1000/1000 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 10,285.1 | 1,000 | 1000/1000 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 16,270.5 | 1,000 | 1000/1000 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 793.62 | 1,000 | 1000/1000 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 15,522.7 | 1,000 | 1000/1000 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 27,654.5 | 1,000 | 1000/1000 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 12,501.1 | 1,000 | 1000/1000 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,681.7 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 3,502.2 | 100 | 100/100 |  |
| [C](languages/c.md) | nested_100 | passed | 10,959.1 | 100 | 100/100 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,112.8 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 2,209.7 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 175.76 | 100 | 100/100 |  |
| [Python](languages/python.md) | nested_100 | passed | 2,008.0 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 4,307.1 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,224.6 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 1,062.7 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 1,990.2 | 50 | 50/50 |  |
| [C](languages/c.md) | precision_50 | passed | 6,580.1 | 50 | 50/50 |  |
| [Java](languages/java.md) | precision_50 | passed | 785.02 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 732.94 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 123.51 | 50 | 50/50 |  |
| [Python](languages/python.md) | precision_50 | passed | 974.00 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 1,965.7 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 784.98 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | single | passed | 15.81 | 1 | 1/1 |  |
| [C++](languages/cpp.md) | single | passed | 35.05 | 1 | 1/1 |  |
| [C](languages/c.md) | single | passed | 95.20 | 1 | 1/1 |  |
| [Java](languages/java.md) | single | passed | 17.68 | 1 | 1/1 |  |
| [JavaScript](languages/javascript.md) | single | passed | 17.42 | 1 | 1/1 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.56 | 1 | 1/1 |  |
| [Python](languages/python.md) | single | passed | 18.27 | 1 | 1/1 |  |
| [Rust](languages/rust.md) | single | passed | 32.50 | 1 | 1/1 |  |
| [TypeScript](languages/typescript.md) | single | passed | 9.83 | 1 | 1/1 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 1,982.1 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 4,797.0 | 100 | 100/100 |  |
| [C](languages/c.md) | trig_100 | passed | 14,420.7 | 100 | 100/100 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,266.0 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,403.2 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 233.36 | 100 | 100/100 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,712.3 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 4,700.8 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,584.8 | 100 | 100/100 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
