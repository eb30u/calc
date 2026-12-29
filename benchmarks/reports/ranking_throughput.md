# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch).
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | Workload | Expressions | Batch time (ms) | Verified |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 109,674.4 | mixed_1000 | 1,000 | 9.12 | 1000/1000 |
| 2 | [C++](languages/cpp.md) | 95,051.6 | mixed_1000 | 1,000 | 10.52 | 1000/1000 |
| 3 | [Rust](languages/rust.md) | 42,697.6 | mixed_1000 | 1,000 | 23.42 | 1000/1000 |
| 4 | [Go](languages/go.md) | 39,504.5 | mixed_1000 | 1,000 | 25.31 | 1000/1000 |
| 5 | [Lua](languages/lua.md) | 32,432.6 | mixed_1000 | 1,000 | 30.83 | 1000/1000 |
| 6 | [C#](languages/csharp.md) | 20,049.0 | mixed_1000 | 1,000 | 49.88 | 1000/1000 |
| 7 | [JavaScript](languages/javascript.md) | 16,756.2 | mixed_1000 | 1,000 | 59.68 | 1000/1000 |
| 8 | [PHP](languages/php.md) | 16,246.0 | mixed_1000 | 1,000 | 61.55 | 1000/1000 |
| 9 | [F#](languages/fsharp.md) | 14,802.1 | mixed_1000 | 1,000 | 67.56 | 1000/1000 |
| 10 | [Python](languages/python.md) | 14,449.9 | mixed_1000 | 1,000 | 69.20 | 1000/1000 |
| 11 | [VB.NET](languages/vbnet.md) | 14,008.7 | mixed_1000 | 1,000 | 71.38 | 1000/1000 |
| 12 | [Perl](languages/perl.md) | 11,871.2 | mixed_1000 | 1,000 | 84.24 | 1000/1000 |
| 13 | [TypeScript](languages/typescript.md) | 11,442.9 | mixed_1000 | 1,000 | 87.39 | 1000/1000 |
| 14 | [Java](languages/java.md) | 9,364.7 | mixed_1000 | 1,000 | 106.8 | 1000/1000 |
| 15 | [Ruby](languages/ruby.md) | 5,426.8 | mixed_1000 | 1,000 | 184.3 | 1000/1000 |
| 16 | [PowerShell](languages/powershell.md) | 787.16 | mixed_1000 | 1,000 | 1,270.4 | 1000/1000 |
| 17 | [Groovy](languages/groovy.md) | 415.29 | mixed_1000 | 1,000 | 2,408.0 | 1000/1000 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | Expressions | Verified | Failure reason |
| --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 1,106.3 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | errors_50 | passed | 7,229.4 | 50 | 50/50 |  |
| [C](languages/c.md) | errors_50 | passed | 2,205.9 | 50 | 50/50 |  |
| [F#](languages/fsharp.md) | errors_50 | passed | 796.71 | 50 | 50/50 |  |
| [Go](languages/go.md) | errors_50 | passed | 2,056.5 | 50 | 50/50 |  |
| [Groovy](languages/groovy.md) | errors_50 | passed | 25.77 | 50 | 50/50 |  |
| [Java](languages/java.md) | errors_50 | passed | 831.56 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 893.69 | 50 | 50/50 |  |
| [Lua](languages/lua.md) | errors_50 | passed | 1,738.8 | 50 | 50/50 |  |
| [Perl](languages/perl.md) | errors_50 | passed | 1,126.0 | 50 | 50/50 |  |
| [PHP](languages/php.md) | errors_50 | passed | 845.22 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 115.38 | 50 | 50/50 |  |
| [Python](languages/python.md) | errors_50 | passed | 986.68 | 50 | 50/50 |  |
| [Ruby](languages/ruby.md) | errors_50 | passed | 326.40 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | errors_50 | passed | 1,465.9 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 606.02 | 50 | 50/50 |  |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 758.18 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 2,169.9 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 14,797.7 | 100 | 100/100 |  |
| [C](languages/c.md) | mixed_100 | passed | 15,193.2 | 100 | 100/100 |  |
| [F#](languages/fsharp.md) | mixed_100 | passed | 1,331.6 | 100 | 100/100 |  |
| [Go](languages/go.md) | mixed_100 | passed | 4,254.4 | 100 | 100/100 |  |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 45.76 | 100 | 100/100 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,251.4 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 2,864.1 | 100 | 100/100 |  |
| [Lua](languages/lua.md) | mixed_100 | passed | 3,917.3 | 100 | 100/100 |  |
| [Perl](languages/perl.md) | mixed_100 | passed | 3,140.0 | 100 | 100/100 |  |
| [PHP](languages/php.md) | mixed_100 | passed | 1,834.1 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 215.40 | 100 | 100/100 |  |
| [Python](languages/python.md) | mixed_100 | passed | 2,042.4 | 100 | 100/100 |  |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 553.22 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 3,770.7 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,246.1 | 100 | 100/100 |  |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 1,842.2 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 20,049.0 | 1,000 | 1000/1000 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 95,051.6 | 1,000 | 1000/1000 |  |
| [C](languages/c.md) | mixed_1000 | passed | 109,674.4 | 1,000 | 1000/1000 |  |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 14,802.1 | 1,000 | 1000/1000 |  |
| [Go](languages/go.md) | mixed_1000 | passed | 39,504.5 | 1,000 | 1000/1000 |  |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 415.29 | 1,000 | 1000/1000 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 9,364.7 | 1,000 | 1000/1000 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 16,756.2 | 1,000 | 1000/1000 |  |
| [Lua](languages/lua.md) | mixed_1000 | passed | 32,432.6 | 1,000 | 1000/1000 |  |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11,871.2 | 1,000 | 1000/1000 |  |
| [PHP](languages/php.md) | mixed_1000 | passed | 16,246.0 | 1,000 | 1000/1000 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 787.16 | 1,000 | 1000/1000 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 14,449.9 | 1,000 | 1000/1000 |  |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 5,426.8 | 1,000 | 1000/1000 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 42,697.6 | 1,000 | 1000/1000 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 11,442.9 | 1,000 | 1000/1000 |  |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 14,008.7 | 1,000 | 1000/1000 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 2,243.5 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 14,112.5 | 100 | 100/100 |  |
| [C](languages/c.md) | nested_100 | passed | 12,732.7 | 100 | 100/100 |  |
| [F#](languages/fsharp.md) | nested_100 | passed | 1,802.5 | 100 | 100/100 |  |
| [Go](languages/go.md) | nested_100 | passed | 3,554.0 | 100 | 100/100 |  |
| [Groovy](languages/groovy.md) | nested_100 | passed | 47.71 | 100 | 100/100 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,086.6 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 1,355.3 | 100 | 100/100 |  |
| [Lua](languages/lua.md) | nested_100 | passed | 3,562.0 | 100 | 100/100 |  |
| [Perl](languages/perl.md) | nested_100 | passed | 1,915.9 | 100 | 100/100 |  |
| [PHP](languages/php.md) | nested_100 | passed | 1,719.0 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 181.04 | 100 | 100/100 |  |
| [Python](languages/python.md) | nested_100 | passed | 1,718.0 | 100 | 100/100 |  |
| [Ruby](languages/ruby.md) | nested_100 | passed | 633.55 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 4,839.7 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,330.4 | 100 | 100/100 |  |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 1,743.9 | 100 | 100/100 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 846.55 | 50 | 50/50 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 7,361.2 | 50 | 50/50 |  |
| [C](languages/c.md) | precision_50 | passed | 7,486.7 | 50 | 50/50 |  |
| [F#](languages/fsharp.md) | precision_50 | passed | 818.19 | 50 | 50/50 |  |
| [Go](languages/go.md) | precision_50 | passed | 2,166.6 | 50 | 50/50 |  |
| [Groovy](languages/groovy.md) | precision_50 | passed | 25.24 | 50 | 50/50 |  |
| [Java](languages/java.md) | precision_50 | passed | 844.71 | 50 | 50/50 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 1,155.7 | 50 | 50/50 |  |
| [Lua](languages/lua.md) | precision_50 | passed | 1,765.0 | 50 | 50/50 |  |
| [Perl](languages/perl.md) | precision_50 | passed | 1,514.9 | 50 | 50/50 |  |
| [PHP](languages/php.md) | precision_50 | passed | 1,027.9 | 50 | 50/50 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 129.12 | 50 | 50/50 |  |
| [Python](languages/python.md) | precision_50 | passed | 1,024.4 | 50 | 50/50 |  |
| [Ruby](languages/ruby.md) | precision_50 | passed | 334.20 | 50 | 50/50 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 2,296.1 | 50 | 50/50 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 628.77 | 50 | 50/50 |  |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 751.82 | 50 | 50/50 |  |
| [C#](languages/csharp.md) | single | passed | 22.83 | 1 | 1/1 |  |
| [C++](languages/cpp.md) | single | passed | 97.54 | 1 | 1/1 |  |
| [C](languages/c.md) | single | passed | 96.77 | 1 | 1/1 |  |
| [F#](languages/fsharp.md) | single | passed | 18.14 | 1 | 1/1 |  |
| [Go](languages/go.md) | single | passed | 36.99 | 1 | 1/1 |  |
| [Groovy](languages/groovy.md) | single | passed | 0.51 | 1 | 1/1 |  |
| [Java](languages/java.md) | single | passed | 14.19 | 1 | 1/1 |  |
| [JavaScript](languages/javascript.md) | single | passed | 14.63 | 1 | 1/1 |  |
| [Lua](languages/lua.md) | single | passed | 31.83 | 1 | 1/1 |  |
| [Perl](languages/perl.md) | single | passed | 21.05 | 1 | 1/1 |  |
| [PHP](languages/php.md) | single | passed | 12.34 | 1 | 1/1 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.73 | 1 | 1/1 |  |
| [Python](languages/python.md) | single | passed | 17.88 | 1 | 1/1 |  |
| [Ruby](languages/ruby.md) | single | passed | 6.36 | 1 | 1/1 |  |
| [Rust](languages/rust.md) | single | passed | 35.45 | 1 | 1/1 |  |
| [TypeScript](languages/typescript.md) | single | passed | 11.15 | 1 | 1/1 |  |
| [VB.NET](languages/vbnet.md) | single | passed | 14.61 | 1 | 1/1 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 2,240.9 | 100 | 100/100 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 14,533.2 | 100 | 100/100 |  |
| [C](languages/c.md) | trig_100 | passed | 15,152.9 | 100 | 100/100 |  |
| [F#](languages/fsharp.md) | trig_100 | passed | 1,389.5 | 100 | 100/100 |  |
| [Go](languages/go.md) | trig_100 | passed | 4,568.1 | 100 | 100/100 |  |
| [Groovy](languages/groovy.md) | trig_100 | passed | 49.36 | 100 | 100/100 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,346.4 | 100 | 100/100 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,603.3 | 100 | 100/100 |  |
| [Lua](languages/lua.md) | trig_100 | passed | 4,912.5 | 100 | 100/100 |  |
| [Perl](languages/perl.md) | trig_100 | passed | 2,334.5 | 100 | 100/100 |  |
| [PHP](languages/php.md) | trig_100 | passed | 1,756.5 | 100 | 100/100 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 222.35 | 100 | 100/100 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,782.2 | 100 | 100/100 |  |
| [Ruby](languages/ruby.md) | trig_100 | passed | 633.83 | 100 | 100/100 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 6,399.3 | 100 | 100/100 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,407.7 | 100 | 100/100 |  |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 1,767.2 | 100 | 100/100 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
