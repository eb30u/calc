# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run. Each workload is repeated sequentially; `peak_memory_mb` is the maximum across repeats and the per-workload stats describe repeat-level peaks.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [Zig](languages/zig.md) | 3.5 | mixed_1000 | 1,000 | 2 |
| 2 | [C](languages/c.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 3 | [Odin](languages/odin.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 4 | [Rust](languages/rust.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 5 | [Nim](languages/nim.md) | 4.2 | mixed_1000 | 1,000 | 2 |
| 6 | [Lua](languages/lua.md) | 4.4 | mixed_1000 | 1,000 | 1 |
| 7 | [C++](languages/cpp.md) | 4.7 | mixed_1000 | 1,000 | 2 |
| 8 | [Fortran](languages/fortran.md) | 5.4 | mixed_1000 | 1,000 | 4 |
| 9 | [V](languages/v.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 10 | [Go](languages/go.md) | 6.3 | mixed_1000 | 1,000 | 2 |
| 11 | [Pascal](languages/pascal.md) | 6.8 | mixed_1000 | 1,000 | 2 |
| 12 | [D](languages/d.md) | 8.5 | mixed_1000 | 1,000 | 2 |
| 13 | [Perl](languages/perl.md) | 11.1 | mixed_1000 | 1,000 | 2 |
| 14 | [VBScript](languages/vbscript.md) | 13.8 | mixed_1000 | 1,000 | 4 |
| 15 | [Dart](languages/dart.md) | 15.8 | mixed_1000 | 1,000 | 2 |
| 16 | [Prolog](languages/prolog.md) | 15.8 | mixed_1000 | 1,000 | 4 |
| 17 | [PHP](languages/php.md) | 16.2 | mixed_1000 | 1,000 | 2 |
| 18 | [C#](languages/csharp.md) | 18.7 | mixed_1000 | 1,000 | 2 |
| 19 | [Ruby](languages/ruby.md) | 18.8 | mixed_1000 | 1,000 | 7 |
| 20 | [F#](languages/fsharp.md) | 20.1 | mixed_1000 | 1,000 | 2 |
| 21 | [VB.NET](languages/vbnet.md) | 21.1 | mixed_1000 | 1,000 | 2 |
| 22 | [Python](languages/python.md) | 21.7 | mixed_1000 | 1,000 | 2 |
| 23 | [Clojure](languages/clojure.md) | 33.6 | mixed_1000 | 1,000 | 3 |
| 24 | [Java](languages/java.md) | 45.7 | mixed_1000 | 1,000 | 4 |
| 25 | [CoffeeScript](languages/coffeescript.md) | 46.7 | mixed_1000 | 1,000 | 2 |
| 26 | [JavaScript](languages/javascript.md) | 46.9 | mixed_1000 | 1,000 | 2 |
| 27 | [Kotlin](languages/kotlin.md) | 56.6 | mixed_1000 | 1,000 | 5 |
| 28 | [Gleam](languages/gleam.md) | 60.8 | mixed_1000 | 1,000 | 4 |
| 29 | [Scala](languages/scala.md) | 62.8 | mixed_1000 | 1,000 | 7 |
| 30 | [TypeScript](languages/typescript.md) | 64.3 | mixed_1000 | 1,000 | 4 |
| 31 | [Erlang](languages/erlang.md) | 76.2 | mixed_1000 | 1,000 | 13 |
| 32 | [R](languages/r.md) | 94.3 | mixed_1000 | 1,000 | 14 |
| 33 | [Elixir](languages/elixir.md) | 107.4 | mixed_1000 | 1,000 | 21 |
| 34 | [PowerShell](languages/powershell.md) | 152.7 | mixed_1000 | 1,000 | 48 |
| 35 | [Julia](languages/julia.md) | 200.6 | mixed_1000 | 1,000 | 28 |
| 36 | [Raku](languages/raku.md) | 217.3 | mixed_1000 | 1,000 | 100 |
| 37 | [Groovy](languages/groovy.md) | 399.5 | mixed_1000 | 1,000 | 80 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Repeat min (MB) | Repeat max (MB) | Repeat mean (MB) | Repeats | Polls | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 18.2 | 18.1 | 18.2 | 18.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | errors_50 | passed | 24.6 | 22.6 | 24.6 | 23.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 45.8 | 42.3 | 45.8 | 44.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | errors_50 | passed | 105.9 | 104.1 | 105.9 | 105.0 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | errors_50 | passed | 74.6 | 74.5 | 74.6 | 74.5 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | errors_50 | passed | 19.3 | 19.1 | 19.3 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | errors_50 | passed | 47.5 | 47.2 | 47.5 | 47.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | errors_50 | passed | 393.0 | 355.5 | 393.0 | 374.3 | 2 | 72 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | errors_50 | passed | 37.8 | 37.5 | 37.8 | 37.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 46.8 | 46.1 | 46.8 | 46.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | errors_50 | passed | 199.5 | 199.3 | 199.5 | 199.4 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 45.6 | 38.9 | 45.6 | 42.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | errors_50 | passed | 13.7 | 13.7 | 13.7 | 13.7 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 170.4 | 166.9 | 170.4 | 168.7 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | errors_50 | passed | 14.3 | 14.3 | 14.3 | 14.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | errors_50 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | errors_50 | passed | 91.9 | 91.4 | 91.9 | 91.6 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | errors_50 | passed | 208.4 | 207.0 | 208.4 | 207.7 | 2 | 36 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | errors_50 | passed | 18.2 | 17.8 | 18.2 | 18.0 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | errors_50 | passed | 56.6 | 49.6 | 56.6 | 53.1 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 49.7 | 45.5 | 49.7 | 47.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 21.1 | 21.0 | 21.1 | 21.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 12.6 | 12.6 | 12.6 | 12.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C#](languages/csharp.md) | mixed_100 | passed | 19.2 | 18.7 | 19.2 | 18.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 24.2 | 21.9 | 24.2 | 23.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 46.7 | 46.4 | 46.7 | 46.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_100 | passed | 8.1 | 8.1 | 8.1 | 8.1 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_100 | passed | 11.4 | 11.4 | 11.4 | 11.4 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 107.5 | 107.3 | 107.5 | 107.4 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 76.2 | 74.7 | 76.2 | 75.4 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_100 | passed | 20.2 | 18.3 | 20.2 | 19.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 47.3 | 46.9 | 47.3 | 47.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 380.8 | 359.4 | 380.8 | 370.1 | 2 | 70 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | mixed_100 | passed | 37.9 | 37.6 | 37.9 | 37.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 43.7 | 42.9 | 43.7 | 43.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_100 | passed | 201.1 | 200.4 | 201.1 | 200.8 | 2 | 27 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 43.9 | 38.7 | 43.9 | 41.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | mixed_100 | passed | 10.6 | 10.6 | 10.6 | 10.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_100 | passed | 15.6 | 13.9 | 15.6 | 14.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 171.5 | 163.3 | 171.5 | 167.4 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 14.2 | 14.2 | 14.2 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_100 | passed | 13.4 | 8.8 | 13.4 | 11.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_100 | passed | 92.3 | 92.2 | 92.3 | 92.3 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_100 | passed | 209.6 | 208.9 | 209.6 | 209.2 | 2 | 47 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 18.2 | 18.2 | 18.2 | 18.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | mixed_100 | passed | 57.6 | 50.0 | 57.6 | 53.8 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 47.6 | 46.2 | 47.6 | 46.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 21.2 | 18.5 | 21.2 | 19.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 13.3 | 13.3 | 13.3 | 13.3 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C#](languages/csharp.md) | mixed_1000 | passed | 18.7 | 18.3 | 18.7 | 18.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_1000 | passed | 4.7 | 4.7 | 4.7 | 4.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C](languages/c.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 33.6 | 24.8 | 33.6 | 29.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 46.7 | 41.7 | 46.7 | 44.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_1000 | passed | 8.5 | 8.4 | 8.5 | 8.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_1000 | passed | 15.8 | 15.8 | 15.8 | 15.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 107.4 | 106.7 | 107.4 | 107.1 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 76.2 | 75.9 | 76.2 | 76.0 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 20.1 | 19.5 | 20.1 | 19.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 5.4 | 5.3 | 5.4 | 5.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 60.8 | 58.9 | 60.8 | 59.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_1000 | passed | 6.3 | 6.3 | 6.3 | 6.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 399.5 | 375.4 | 399.5 | 387.4 | 2 | 80 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | mixed_1000 | passed | 45.7 | 40.5 | 45.7 | 43.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 46.9 | 46.8 | 46.9 | 46.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_1000 | passed | 200.6 | 199.7 | 200.6 | 200.1 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 56.6 | 55.9 | 56.6 | 56.3 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_1000 | passed | 4.4 | 4.4 | 4.4 | 4.4 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | mixed_1000 | passed | 4.2 | 4.2 | 4.2 | 4.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Odin](languages/odin.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 6.8 | 6.8 | 6.8 | 6.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11.1 | 11.0 | 11.1 | 11.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_1000 | passed | 16.2 | 16.2 | 16.2 | 16.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 152.7 | 147.2 | 152.7 | 149.9 | 2 | 48 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 15.8 | 15.8 | 15.8 | 15.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_1000 | passed | 21.7 | 21.6 | 21.7 | 21.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_1000 | passed | 94.3 | 93.1 | 94.3 | 93.7 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_1000 | passed | 217.3 | 216.3 | 217.3 | 216.8 | 2 | 100 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 18.8 | 18.3 | 18.8 | 18.6 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | mixed_1000 | passed | 62.8 | 62.3 | 62.8 | 62.5 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 64.3 | 63.3 | 64.3 | 63.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 21.1 | 18.8 | 21.1 | 19.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 13.8 | 13.7 | 13.8 | 13.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_1000 | passed | 3.5 | 3.5 | 3.5 | 3.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | nested_100 | passed | 18.3 | 18.0 | 18.3 | 18.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | nested_100 | passed | 24.1 | 23.9 | 24.1 | 24.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 46.2 | 45.8 | 46.2 | 46.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | nested_100 | passed | 107.1 | 106.5 | 107.1 | 106.8 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | nested_100 | passed | 75.3 | 75.0 | 75.3 | 75.2 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | nested_100 | passed | 17.8 | 17.7 | 17.8 | 17.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | nested_100 | passed | 47.4 | 47.2 | 47.4 | 47.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | nested_100 | passed | 469.5 | 356.7 | 469.5 | 413.1 | 2 | 78 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | nested_100 | passed | 40.8 | 38.0 | 40.8 | 39.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 46.4 | 45.8 | 46.4 | 46.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | nested_100 | passed | 199.6 | 199.4 | 199.6 | 199.5 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 49.9 | 45.0 | 49.9 | 47.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | nested_100 | passed | 6.9 | 6.9 | 6.9 | 6.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | nested_100 | passed | 9.2 | 9.2 | 9.2 | 9.2 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | nested_100 | passed | 16.2 | 14.0 | 16.2 | 15.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 161.9 | 161.5 | 161.9 | 161.7 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | nested_100 | passed | 14.4 | 14.3 | 14.4 | 14.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | nested_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | nested_100 | passed | 92.9 | 92.1 | 92.9 | 92.5 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | nested_100 | passed | 210.0 | 209.2 | 210.0 | 209.6 | 2 | 42 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | nested_100 | passed | 18.1 | 17.2 | 18.1 | 17.6 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | nested_100 | passed | 59.1 | 57.9 | 59.1 | 58.5 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 51.5 | 46.4 | 51.5 | 49.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 19.3 | 18.5 | 19.3 | 18.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 13.8 | 12.7 | 13.8 | 13.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C#](languages/csharp.md) | precision_50 | passed | 19.4 | 19.2 | 19.4 | 19.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 47.2 | 46.9 | 47.2 | 47.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | precision_50 | passed | 107.2 | 106.6 | 107.2 | 106.9 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | precision_50 | passed | 75.5 | 75.4 | 75.5 | 75.4 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | precision_50 | passed | 18.9 | 18.4 | 18.9 | 18.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | precision_50 | passed | 47.4 | 47.3 | 47.4 | 47.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | precision_50 | passed | 376.7 | 354.9 | 376.7 | 365.8 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | precision_50 | passed | 37.8 | 37.8 | 37.8 | 37.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 45.8 | 44.1 | 45.8 | 44.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | precision_50 | passed | 199.5 | 199.3 | 199.5 | 199.4 | 2 | 25 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 40.5 | 38.1 | 40.5 | 39.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | precision_50 | passed | 14.4 | 14.0 | 14.4 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 159.5 | 154.9 | 159.5 | 157.2 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | precision_50 | passed | 14.3 | 14.2 | 14.3 | 14.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | precision_50 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | precision_50 | passed | 91.5 | 91.5 | 91.5 | 91.5 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | precision_50 | passed | 212.6 | 207.7 | 212.6 | 210.2 | 2 | 39 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | precision_50 | passed | 18.2 | 17.3 | 18.2 | 17.8 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | precision_50 | passed | 57.3 | 53.8 | 57.3 | 55.5 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 45.7 | 44.4 | 45.7 | 45.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 19.2 | 18.4 | 19.2 | 18.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 12.6 | 12.6 | 12.6 | 12.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C#](languages/csharp.md) | single | passed | 18.3 | 18.3 | 18.3 | 18.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | single | passed | 15.7 | 15.7 | 15.7 | 15.7 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 45.8 | 44.2 | 45.8 | 45.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | single | passed | 107.4 | 106.1 | 107.4 | 106.7 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | single | passed | 75.6 | 75.1 | 75.6 | 75.4 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | single | passed | 19.1 | 18.2 | 19.1 | 18.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | single | passed | 47.5 | 47.2 | 47.5 | 47.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | single | passed | 369.5 | 360.4 | 369.5 | 365.0 | 2 | 66 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | single | passed | 37.3 | 36.9 | 37.3 | 37.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | single | passed | 47.6 | 46.7 | 47.6 | 47.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | single | passed | 201.3 | 199.4 | 201.3 | 200.4 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | single | passed | 38.5 | 38.5 | 38.5 | 38.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | single | passed | 15.3 | 13.6 | 15.3 | 14.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | single | passed | 78.8 | 77.4 | 78.8 | 78.1 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | single | passed | 15.6 | 14.3 | 15.6 | 15.0 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | single | passed | 19.7 | 8.8 | 19.7 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | single | passed | 91.2 | 91.1 | 91.2 | 91.1 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | single | passed | 203.1 | 200.8 | 203.1 | 202.0 | 2 | 34 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | single | passed | 18.4 | 18.2 | 18.4 | 18.3 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | single | passed | 57.3 | 54.6 | 57.3 | 55.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | single | passed | 48.1 | 46.0 | 48.1 | 47.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | single | passed | 18.7 | 18.1 | 18.7 | 18.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | single | passed | 11.8 | 11.8 | 11.8 | 11.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C#](languages/csharp.md) | trig_100 | passed | 19.4 | 18.7 | 19.4 | 19.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | trig_100 | passed | 23.5 | 21.7 | 23.5 | 22.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 46.0 | 43.4 | 46.0 | 44.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | trig_100 | passed | 8.1 | 8.1 | 8.1 | 8.1 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | trig_100 | passed | 108.3 | 106.0 | 108.3 | 107.2 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | trig_100 | passed | 75.0 | 74.9 | 75.0 | 75.0 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | trig_100 | passed | 20.7 | 19.2 | 20.7 | 20.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | trig_100 | passed | 47.2 | 45.5 | 47.2 | 46.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | trig_100 | passed | 454.6 | 385.8 | 454.6 | 420.2 | 2 | 71 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | trig_100 | passed | 37.3 | 36.8 | 37.3 | 37.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 46.3 | 46.1 | 46.3 | 46.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | trig_100 | passed | 200.3 | 199.7 | 200.3 | 200.0 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 40.2 | 39.2 | 40.2 | 39.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | trig_100 | passed | 9.2 | 9.2 | 9.2 | 9.2 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | trig_100 | passed | 14.6 | 13.6 | 14.6 | 14.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 192.0 | 191.3 | 192.0 | 191.7 | 2 | 18 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | trig_100 | passed | 14.3 | 14.2 | 14.3 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | trig_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | trig_100 | passed | 92.4 | 92.4 | 92.4 | 92.4 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | trig_100 | passed | 213.5 | 209.1 | 213.5 | 211.3 | 2 | 44 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | trig_100 | passed | 18.3 | 18.1 | 18.3 | 18.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | trig_100 | passed | 49.7 | 49.4 | 49.7 | 49.6 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 64.8 | 46.0 | 64.8 | 55.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 19.5 | 19.4 | 19.5 | 19.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 13.0 | 13.0 | 13.0 | 13.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | 21.1 KiB | 629 | 14.5 KiB | out/calc.dll |
| [C++](languages/cpp.md) | 18.2 KiB | 543 | 143.2 KiB | calc.exe |
| [C](languages/c.md) | 16.8 KiB | 578 | 94.0 KiB | calc.exe |
| [Clojure](languages/clojure.md) | 14.0 KiB | 367 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [CoffeeScript](languages/coffeescript.md) | 10.2 KiB | 356 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [D](languages/d.md) | 16.2 KiB | 609 | 549.5 KiB | calc.exe |
| [Dart](languages/dart.md) | 17.0 KiB | 559 | 6.1 MiB | calc.exe |
| [Elixir](languages/elixir.md) | 20.4 KiB | 554 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Erlang](languages/erlang.md) | 18.4 KiB | 561 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [F#](languages/fsharp.md) | 14.9 KiB | 443 | 3.2 MiB | out/FSharp.Core.dll |
| [Fortran](languages/fortran.md) | 25.0 KiB | 827 | 100.3 KiB | calc.exe |
| [Gleam](languages/gleam.md) | 27.8 KiB | 948 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Go](languages/go.md) | 12.4 KiB | 570 | 2.6 MiB | calc.exe |
| [Groovy](languages/groovy.md) | 21.7 KiB | 616 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Java](languages/java.md) | 18.1 KiB | 511 | 7.1 KiB | Calc.class |
| [JavaScript](languages/javascript.md) | 12.0 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Julia](languages/julia.md) | 14.8 KiB | 456 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Kotlin](languages/kotlin.md) | 14.4 KiB | 393 | 5.6 MiB | calc.jar |
| [Lua](languages/lua.md) | 19.3 KiB | 729 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Nim](languages/nim.md) | 12.8 KiB | 431 | 364.3 KiB | calc.exe |
| [Odin](languages/odin.md) | 13.5 KiB | 689 | 415.5 KiB | calc.exe |
| [Pascal](languages/pascal.md) | 20.2 KiB | 820 | 109.5 KiB | calc.exe |
| [Perl](languages/perl.md) | 13.4 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PHP](languages/php.md) | 16.4 KiB | 560 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PowerShell](languages/powershell.md) | 17.3 KiB | 549 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Prolog](languages/prolog.md) | 16.6 KiB | 478 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Python](languages/python.md) | 13.1 KiB | 386 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [R](languages/r.md) | 11.0 KiB | 383 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Raku](languages/raku.md) | 16.0 KiB | 510 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Ruby](languages/ruby.md) | 11.6 KiB | 413 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Rust](languages/rust.md) | 17.4 KiB | 598 | 204.5 KiB | calc.exe |
| [Scala](languages/scala.md) | 13.8 KiB | 357 | 6.9 MiB | calc.jar |
| [TypeScript](languages/typescript.md) | 13.0 KiB | 518 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [V](languages/v.md) | 10.0 KiB | 565 | 608.0 KiB | calc.exe |
| [VB.NET](languages/vbnet.md) | 24.0 KiB | 636 | 14.5 KiB | out/calc.dll |
| [VBScript](languages/vbscript.md) | 26.2 KiB | 969 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Zig](languages/zig.md) | 18.1 KiB | 515 | 1.0 MiB | calc.exe |

## Excluded from memory ranking

_No rows._

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
