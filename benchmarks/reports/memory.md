# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 2.2 | mixed_1000 | 1,000 | 1 |
| 2 | [C++](languages/cpp.md) | 2.2 | mixed_1000 | 1,000 | 1 |
| 3 | [Go](languages/go.md) | 3.3 | mixed_1000 | 1,000 | 1 |
| 4 | [Rust](languages/rust.md) | 3.7 | mixed_1000 | 1,000 | 1 |
| 5 | [Lua](languages/lua.md) | 4.0 | mixed_1000 | 1,000 | 1 |
| 6 | [Perl](languages/perl.md) | 11.1 | mixed_1000 | 1,000 | 4 |
| 7 | [PHP](languages/php.md) | 14.3 | mixed_1000 | 1,000 | 3 |
| 8 | [Ruby](languages/ruby.md) | 18.8 | mixed_1000 | 1,000 | 9 |
| 9 | [C#](languages/csharp.md) | 20.6 | mixed_1000 | 1,000 | 5 |
| 10 | [Python](languages/python.md) | 21.6 | mixed_1000 | 1,000 | 3 |
| 11 | [F#](languages/fsharp.md) | 22.2 | mixed_1000 | 1,000 | 3 |
| 12 | [VB.NET](languages/vbnet.md) | 24.1 | mixed_1000 | 1,000 | 4 |
| 13 | [Java](languages/java.md) | 45.7 | mixed_1000 | 1,000 | 5 |
| 14 | [JavaScript](languages/javascript.md) | 49.4 | mixed_1000 | 1,000 | 3 |
| 15 | [TypeScript](languages/typescript.md) | 64.8 | mixed_1000 | 1,000 | 4 |
| 16 | [PowerShell](languages/powershell.md) | 167.4 | mixed_1000 | 1,000 | 63 |
| 17 | [Groovy](languages/groovy.md) | 387.8 | mixed_1000 | 1,000 | 123 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Polls | Notes |
| --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 20.5 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | errors_50 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | errors_50 | passed | 4.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | errors_50 | passed | 23.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | errors_50 | passed | 5.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | errors_50 | passed | 381.9 | 96 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | errors_50 | passed | 37.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 45.4 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | errors_50 | passed | 3.9 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | errors_50 | passed | 9.3 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | errors_50 | passed | 13.8 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 177.0 | 23 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | errors_50 | passed | 12.9 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | errors_50 | passed | 18.1 | 7 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | errors_50 | passed | 2.8 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 61.1 | 3 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 21.2 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | mixed_100 | passed | 19.7 | 5 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | mixed_100 | passed | 2.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | mixed_100 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | mixed_100 | passed | 24.3 | 4 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | mixed_100 | passed | 4.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 391.4 | 107 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | mixed_100 | passed | 38.0 | 4 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 43.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | mixed_100 | passed | 2.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | mixed_100 | passed | 4.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | mixed_100 | passed | 14.6 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 175.1 | 23 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | mixed_100 | passed | 13.5 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 18.4 | 9 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | mixed_100 | passed | 3.9 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 62.6 | 4 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 21.5 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | mixed_1000 | passed | 20.6 | 5 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | mixed_1000 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | mixed_1000 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 22.2 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | mixed_1000 | passed | 3.3 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 387.8 | 123 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | mixed_1000 | passed | 45.7 | 5 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 49.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | mixed_1000 | passed | 4.0 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11.1 | 4 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | mixed_1000 | passed | 14.3 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 167.4 | 63 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | mixed_1000 | passed | 21.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 18.8 | 9 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | mixed_1000 | passed | 3.7 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 64.8 | 4 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 24.1 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | nested_100 | passed | 21.1 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | nested_100 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | nested_100 | passed | 2.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | nested_100 | passed | 21.0 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | nested_100 | passed | 5.7 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | nested_100 | passed | 363.7 | 106 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | nested_100 | passed | 40.4 | 4 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 38.9 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | nested_100 | passed | 4.3 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | nested_100 | passed | 9.2 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | nested_100 | passed | 15.4 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 167.3 | 27 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | nested_100 | passed | 17.6 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | nested_100 | passed | 18.5 | 8 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | nested_100 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 63.3 | 3 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 19.5 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | precision_50 | passed | 21.6 | 6 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | precision_50 | passed | 2.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | precision_50 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | precision_50 | passed | 21.0 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | precision_50 | passed | 4.0 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | precision_50 | passed | 356.0 | 100 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | precision_50 | passed | 36.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 44.5 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | precision_50 | passed | 3.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | precision_50 | passed | 5.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | precision_50 | passed | 11.9 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 169.1 | 18 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | precision_50 | passed | 13.5 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | precision_50 | passed | 18.3 | 7 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | precision_50 | passed | 3.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 63.5 | 4 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 21.1 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | single | passed | 20.5 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | single | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | single | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | single | passed | 17.4 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | single | passed | 4.6 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | single | passed | 380.6 | 93 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | single | passed | 36.7 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | single | passed | 48.0 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | single | passed | 4.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | single | passed | 9.2 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | single | passed | 14.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | single | passed | 77.5 | 12 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | single | passed | 16.4 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | single | passed | 18.3 | 8 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | single | passed | 3.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | single | passed | 63.4 | 4 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | single | passed | 21.4 | 3 | psutil process-tree RSS (~5 ms polling) |
| [C#](languages/csharp.md) | trig_100 | passed | 20.5 | 4 | psutil process-tree RSS (~5 ms polling) |
| [C++](languages/cpp.md) | trig_100 | passed | 2.1 | 1 | psutil process-tree RSS (~5 ms polling) |
| [C](languages/c.md) | trig_100 | passed | 2.2 | 1 | psutil process-tree RSS (~5 ms polling) |
| [F#](languages/fsharp.md) | trig_100 | passed | 19.3 | 3 | psutil process-tree RSS (~5 ms polling) |
| [Go](languages/go.md) | trig_100 | passed | 4.5 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Groovy](languages/groovy.md) | trig_100 | passed | 391.7 | 105 | psutil process-tree RSS (~5 ms polling) |
| [Java](languages/java.md) | trig_100 | passed | 37.6 | 3 | psutil process-tree RSS (~5 ms polling) |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 38.8 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Lua](languages/lua.md) | trig_100 | passed | 2.3 | 1 | psutil process-tree RSS (~5 ms polling) |
| [Perl](languages/perl.md) | trig_100 | passed | 11.1 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PHP](languages/php.md) | trig_100 | passed | 14.3 | 2 | psutil process-tree RSS (~5 ms polling) |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 187.8 | 22 | psutil process-tree RSS (~5 ms polling) |
| [Python](languages/python.md) | trig_100 | passed | 14.4 | 2 | psutil process-tree RSS (~5 ms polling) |
| [Ruby](languages/ruby.md) | trig_100 | passed | 18.2 | 8 | psutil process-tree RSS (~5 ms polling) |
| [Rust](languages/rust.md) | trig_100 | passed | 2.4 | 1 | psutil process-tree RSS (~5 ms polling) |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 61.3 | 3 | psutil process-tree RSS (~5 ms polling) |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 21.2 | 3 | psutil process-tree RSS (~5 ms polling) |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | 21.1 KiB | 629 | 14.5 KiB | out/calc.dll |
| [C++](languages/cpp.md) | 18.2 KiB | 543 | 143.2 KiB | calc.exe |
| [C](languages/c.md) | 16.8 KiB | 578 | 94.0 KiB | calc.exe |
| [F#](languages/fsharp.md) | 14.9 KiB | 443 | 3.2 MiB | out/FSharp.Core.dll |
| [Go](languages/go.md) | 12.4 KiB | 570 | 2.6 MiB | calc.exe |
| [Groovy](languages/groovy.md) | 21.7 KiB | 616 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Java](languages/java.md) | 18.1 KiB | 511 | 7.1 KiB | Calc.class |
| [JavaScript](languages/javascript.md) | 12.0 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Lua](languages/lua.md) | 19.3 KiB | 729 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Perl](languages/perl.md) | 13.4 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PHP](languages/php.md) | 16.4 KiB | 560 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PowerShell](languages/powershell.md) | 17.3 KiB | 549 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Python](languages/python.md) | 13.1 KiB | 386 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Ruby](languages/ruby.md) | 11.6 KiB | 413 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Rust](languages/rust.md) | 17.4 KiB | 598 | 204.5 KiB | calc.exe |
| [TypeScript](languages/typescript.md) | 13.0 KiB | 518 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [VB.NET](languages/vbnet.md) | 24.0 KiB | 636 | 14.5 KiB | out/calc.dll |

## Excluded from memory ranking

_No rows._

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
