# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:55:18Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5732837eae12`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 2.7 | mixed_1000 | 1,000 | 1 |
| 2 | [C++](languages/cpp.md) | 3.6 | mixed_1000 | 1,000 | 3 |
| 3 | [Rust](languages/rust.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 4 | [C#](languages/csharp.md) | 18.1 | mixed_1000 | 1,000 | 2 |
| 5 | [Python](languages/python.md) | 21.4 | mixed_1000 | 1,000 | 3 |
| 6 | [Java](languages/java.md) | 45.8 | mixed_1000 | 1,000 | 5 |
| 7 | [JavaScript](languages/javascript.md) | 49.0 | mixed_1000 | 1,000 | 3 |
| 8 | [TypeScript](languages/typescript.md) | 62.3 | mixed_1000 | 1,000 | 4 |
| 9 | [PowerShell](languages/powershell.md) | 176.3 | mixed_1000 | 1,000 | 66 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Polls | Notes |
| --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 18.8 | 2 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | errors_50 | passed | 2.9 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | errors_50 | passed | 3.4 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | errors_50 | passed | 37.7 | 4 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 47.5 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 176.8 | 21 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | errors_50 | passed | 12.9 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | errors_50 | passed | 3.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 61.3 | 5 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | mixed_100 | passed | 20.9 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | mixed_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | mixed_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | mixed_100 | passed | 37.3 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 38.8 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 176.2 | 25 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | mixed_100 | passed | 12.7 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | mixed_100 | passed | 3.9 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 64.1 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | mixed_1000 | passed | 18.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | mixed_1000 | passed | 3.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | mixed_1000 | passed | 2.7 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | mixed_1000 | passed | 45.8 | 5 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 49.0 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 176.3 | 66 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | mixed_1000 | passed | 21.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | mixed_1000 | passed | 3.9 | 2 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 62.3 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | nested_100 | passed | 20.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | nested_100 | passed | 2.9 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | nested_100 | passed | 3.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | nested_100 | passed | 39.6 | 5 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 39.0 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 161.6 | 30 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | nested_100 | passed | 10.9 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | nested_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 64.0 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | precision_50 | passed | 17.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | precision_50 | passed | 2.8 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | precision_50 | passed | 3.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | precision_50 | passed | 36.5 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 48.1 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 157.7 | 19 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | precision_50 | passed | 13.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | precision_50 | passed | 3.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 61.1 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | single | passed | 21.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | single | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | single | passed | 2.7 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | single | passed | 37.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | single | passed | 47.5 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | single | passed | 78.6 | 14 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | single | passed | 19.2 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | single | passed | 3.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | single | passed | 61.3 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | trig_100 | passed | 20.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | trig_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | trig_100 | passed | 2.7 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | trig_100 | passed | 38.5 | 4 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 48.1 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 191.5 | 24 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | trig_100 | passed | 20.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | trig_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 60.6 | 3 | psutil process-tree RSS (~5 ms polling) |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | 21.1 KiB | 629 | 14.5 KiB | out/calc.dll |
| [C++](languages/cpp.md) | 18.2 KiB | 543 | 350.0 KiB | calc.exe |
| [C](languages/c.md) | 16.8 KiB | 578 | 217.5 KiB | calc.exe |
| [Java](languages/java.md) | 18.1 KiB | 511 | 7.1 KiB | Calc.class |
| [JavaScript](languages/javascript.md) | 12.0 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PowerShell](languages/powershell.md) | 17.3 KiB | 549 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Python](languages/python.md) | 13.1 KiB | 386 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Rust](languages/rust.md) | 17.4 KiB | 598 | 204.5 KiB | calc.exe |
| [TypeScript](languages/typescript.md) | 13.0 KiB | 518 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |

## Excluded from memory ranking

_No rows._

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
