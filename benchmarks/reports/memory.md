# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run. Each workload is repeated sequentially; `peak_memory_mb` is the maximum across repeats and the per-workload stats describe repeat-level peaks.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [Zig](languages/zig.md) | 3.5 | mixed_1000 | 1,000 | 2 |
| 2 | [FreeBASIC](languages/freebasic.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 3 | [C](languages/c.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 4 | [Odin](languages/odin.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 5 | [Rust](languages/rust.md) | 4.0 | mixed_1000 | 1,000 | 2 |
| 6 | [Nim](languages/nim.md) | 4.2 | mixed_1000 | 1,000 | 2 |
| 7 | [Lua](languages/lua.md) | 4.3 | mixed_1000 | 1,000 | 2 |
| 8 | [Fennel](languages/fennel.md) | 4.3 | mixed_1000 | 1,000 | 2 |
| 9 | [C++](languages/cpp.md) | 4.7 | mixed_1000 | 1,000 | 2 |
| 10 | [Fortran](languages/fortran.md) | 5.9 | mixed_1000 | 1,000 | 4 |
| 11 | [V](languages/v.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 12 | [Go](languages/go.md) | 6.3 | mixed_1000 | 1,000 | 2 |
| 13 | [Pascal](languages/pascal.md) | 6.8 | mixed_1000 | 1,000 | 2 |
| 14 | [D](languages/d.md) | 8.5 | mixed_1000 | 1,000 | 2 |
| 15 | [Janet](languages/janet.md) | 9.4 | mixed_1000 | 1,000 | 1 |
| 16 | [Tcl](languages/tcl.md) | 10.0 | mixed_1000 | 1,000 | 2 |
| 17 | [Perl](languages/perl.md) | 11.0 | mixed_1000 | 1,000 | 2 |
| 18 | [AutoIt](languages/autoit.md) | 12.9 | mixed_1000 | 1,000 | 8 |
| 19 | [VBScript](languages/vbscript.md) | 13.8 | mixed_1000 | 1,000 | 3 |
| 20 | [AutoHotkey](languages/autohotkey.md) | 14.4 | mixed_1000 | 1,000 | 9 |
| 21 | [Dart](languages/dart.md) | 14.9 | mixed_1000 | 1,000 | 2 |
| 22 | [PHP](languages/php.md) | 16.2 | mixed_1000 | 1,000 | 2 |
| 23 | [Prolog](languages/prolog.md) | 16.9 | mixed_1000 | 1,000 | 5 |
| 24 | [JScript](languages/jscript.md) | 17.0 | mixed_1000 | 1,000 | 3 |
| 25 | [Ruby](languages/ruby.md) | 18.7 | mixed_1000 | 1,000 | 7 |
| 26 | [F#](languages/fsharp.md) | 18.8 | mixed_1000 | 1,000 | 2 |
| 27 | [C#](languages/csharp.md) | 19.4 | mixed_1000 | 1,000 | 2 |
| 28 | [Python](languages/python.md) | 21.7 | mixed_1000 | 1,000 | 2 |
| 29 | [VB.NET](languages/vbnet.md) | 22.3 | mixed_1000 | 1,000 | 4 |
| 30 | [Clojure](languages/clojure.md) | 29.2 | mixed_1000 | 1,000 | 2 |
| 31 | [Java](languages/java.md) | 42.1 | mixed_1000 | 1,000 | 4 |
| 32 | [JavaScript](languages/javascript.md) | 44.7 | mixed_1000 | 1,000 | 2 |
| 33 | [CoffeeScript](languages/coffeescript.md) | 44.8 | mixed_1000 | 1,000 | 2 |
| 34 | [Haxe](languages/haxe.md) | 45.0 | mixed_1000 | 1,000 | 2 |
| 35 | [Scala](languages/scala.md) | 57.5 | mixed_1000 | 1,000 | 8 |
| 36 | [Kotlin](languages/kotlin.md) | 57.7 | mixed_1000 | 1,000 | 5 |
| 37 | [Gleam](languages/gleam.md) | 60.5 | mixed_1000 | 1,000 | 4 |
| 38 | [TypeScript](languages/typescript.md) | 62.2 | mixed_1000 | 1,000 | 4 |
| 39 | [Erlang](languages/erlang.md) | 76.2 | mixed_1000 | 1,000 | 13 |
| 40 | [J](languages/j.md) | 76.4 | mixed_1000 | 1,000 | 4 |
| 41 | [R](languages/r.md) | 93.4 | mixed_1000 | 1,000 | 14 |
| 42 | [Wren](languages/wren.md) | 98.4 | mixed_1000 | 1,000 | 24 |
| 43 | [Elixir](languages/elixir.md) | 107.5 | mixed_1000 | 1,000 | 21 |
| 44 | [PowerShell](languages/powershell.md) | 174.3 | mixed_1000 | 1,000 | 48 |
| 45 | [Julia](languages/julia.md) | 201.1 | mixed_1000 | 1,000 | 27 |
| 46 | [Raku](languages/raku.md) | 217.1 | mixed_1000 | 1,000 | 83 |
| 47 | [Groovy](languages/groovy.md) | 458.0 | mixed_1000 | 1,000 | 84 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Repeat min (MB) | Repeat max (MB) | Repeat mean (MB) | Repeats | Polls | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 11.7 | 11.7 | 11.7 | 11.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 12.6 | 12.5 | 12.6 | 12.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | errors_50 | passed | 19.5 | 18.4 | 19.5 | 18.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 46.6 | 44.3 | 46.6 | 45.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | errors_50 | passed | 105.5 | 105.2 | 105.5 | 105.4 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | errors_50 | passed | 76.3 | 75.7 | 76.3 | 76.0 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | errors_50 | passed | 19.3 | 18.0 | 19.3 | 18.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | errors_50 | passed | 45.7 | 45.6 | 45.7 | 45.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | errors_50 | passed | 414.5 | 392.8 | 414.5 | 403.7 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | errors_50 | passed | 46.1 | 45.8 | 46.1 | 46.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | errors_50 | passed | 66.7 | 64.2 | 66.7 | 65.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | errors_50 | passed | 37.8 | 37.5 | 37.8 | 37.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 46.4 | 46.2 | 46.4 | 46.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Julia](languages/julia.md) | errors_50 | passed | 201.3 | 199.3 | 201.3 | 200.3 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 45.4 | 45.3 | 45.4 | 45.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | errors_50 | passed | 9.2 | 9.2 | 9.2 | 9.2 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | errors_50 | passed | 14.5 | 14.2 | 14.5 | 14.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 176.7 | 149.8 | 176.7 | 163.2 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | errors_50 | passed | 14.1 | 14.1 | 14.1 | 14.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | errors_50 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | errors_50 | passed | 92.3 | 92.1 | 92.3 | 92.2 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | errors_50 | passed | 207.6 | 207.3 | 207.6 | 207.5 | 2 | 38 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | errors_50 | passed | 18.1 | 17.2 | 18.1 | 17.7 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | errors_50 | passed | 56.3 | 51.9 | 56.3 | 54.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 47.7 | 45.7 | 47.7 | 46.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 19.2 | 17.5 | 19.2 | 18.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 12.5 | 12.5 | 12.5 | 12.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | errors_50 | passed | 86.3 | 83.1 | 86.3 | 84.7 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 15.7 | 14.1 | 15.7 | 14.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_100 | passed | 19.4 | 19.0 | 19.4 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 24.2 | 24.2 | 24.2 | 24.2 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 46.4 | 44.6 | 46.4 | 45.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 106.9 | 106.1 | 106.9 | 106.5 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 75.3 | 74.9 | 75.3 | 75.1 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_100 | passed | 19.2 | 19.1 | 19.2 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 45.8 | 45.8 | 45.8 | 45.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 379.9 | 353.7 | 379.9 | 366.8 | 2 | 70 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 45.0 | 41.4 | 45.0 | 43.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_100 | passed | 70.8 | 60.1 | 70.8 | 65.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | mixed_100 | passed | 39.2 | 37.8 | 39.2 | 38.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 46.9 | 45.3 | 46.9 | 46.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Julia](languages/julia.md) | mixed_100 | passed | 199.9 | 199.6 | 199.9 | 199.8 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 46.9 | 42.4 | 46.9 | 44.7 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | mixed_100 | passed | 11.0 | 11.0 | 11.0 | 11.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_100 | passed | 14.6 | 14.6 | 14.6 | 14.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 176.0 | 163.1 | 176.0 | 169.6 | 2 | 18 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 14.2 | 13.9 | 14.2 | 14.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_100 | passed | 9.4 | 8.8 | 9.4 | 9.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_100 | passed | 92.9 | 91.9 | 92.9 | 92.4 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_100 | passed | 214.6 | 213.4 | 214.6 | 214.0 | 2 | 41 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 18.3 | 18.2 | 18.3 | 18.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | mixed_100 | passed | 56.9 | 49.6 | 56.9 | 53.3 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 62.7 | 50.3 | 62.7 | 56.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 20.1 | 19.3 | 20.1 | 19.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 13.8 | 13.3 | 13.8 | 13.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_100 | passed | 85.7 | 82.4 | 85.7 | 84.1 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 14.4 | 14.2 | 14.4 | 14.3 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 12.9 | 12.9 | 12.9 | 12.9 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_1000 | passed | 19.4 | 18.8 | 19.4 | 19.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_1000 | passed | 4.7 | 4.7 | 4.7 | 4.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C](languages/c.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 29.2 | 26.1 | 29.2 | 27.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 44.8 | 44.8 | 44.8 | 44.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_1000 | passed | 8.5 | 8.4 | 8.5 | 8.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_1000 | passed | 14.9 | 14.8 | 14.9 | 14.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 107.5 | 106.9 | 107.5 | 107.2 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 76.2 | 75.4 | 76.2 | 75.8 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 18.8 | 18.7 | 18.8 | 18.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 5.9 | 5.4 | 5.9 | 5.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 60.5 | 52.0 | 60.5 | 56.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_1000 | passed | 6.3 | 6.3 | 6.3 | 6.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 458.0 | 378.5 | 458.0 | 418.3 | 2 | 84 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 45.0 | 44.9 | 45.0 | 44.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_1000 | passed | 76.4 | 71.0 | 76.4 | 73.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_1000 | passed | 9.4 | 9.4 | 9.4 | 9.4 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | mixed_1000 | passed | 42.1 | 39.0 | 42.1 | 40.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 44.7 | 43.9 | 44.7 | 44.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 17.0 | 16.9 | 17.0 | 16.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_1000 | passed | 201.1 | 199.5 | 201.1 | 200.3 | 2 | 27 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 57.7 | 53.9 | 57.7 | 55.8 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_1000 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | mixed_1000 | passed | 4.2 | 4.2 | 4.2 | 4.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Odin](languages/odin.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 6.8 | 6.8 | 6.8 | 6.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11.0 | 11.0 | 11.0 | 11.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_1000 | passed | 16.2 | 16.2 | 16.2 | 16.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 174.3 | 162.9 | 174.3 | 168.6 | 2 | 48 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 16.9 | 15.8 | 16.9 | 16.4 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_1000 | passed | 21.7 | 21.6 | 21.7 | 21.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_1000 | passed | 93.4 | 93.3 | 93.4 | 93.4 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_1000 | passed | 217.1 | 214.9 | 217.1 | 216.0 | 2 | 83 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 18.7 | 18.4 | 18.7 | 18.6 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_1000 | passed | 4.0 | 4.0 | 4.0 | 4.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | mixed_1000 | passed | 57.5 | 56.4 | 57.5 | 56.9 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 10.0 | 10.0 | 10.0 | 10.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 62.2 | 53.0 | 62.2 | 57.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 22.3 | 20.5 | 22.3 | 21.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 13.8 | 13.8 | 13.8 | 13.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_1000 | passed | 98.4 | 92.8 | 98.4 | 95.6 | 2 | 24 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_1000 | passed | 3.5 | 3.5 | 3.5 | 3.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 14.3 | 14.2 | 14.3 | 14.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | nested_100 | passed | 19.4 | 19.0 | 19.4 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 47.2 | 44.8 | 47.2 | 46.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | nested_100 | passed | 11.4 | 11.4 | 11.4 | 11.4 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | nested_100 | passed | 106.6 | 106.0 | 106.6 | 106.3 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | nested_100 | passed | 75.4 | 74.7 | 75.4 | 75.1 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | nested_100 | passed | 19.3 | 19.2 | 19.3 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | nested_100 | passed | 45.9 | 45.5 | 45.9 | 45.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | nested_100 | passed | 420.7 | 378.0 | 420.7 | 399.4 | 2 | 68 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | nested_100 | passed | 47.0 | 46.7 | 47.0 | 46.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | nested_100 | passed | 67.1 | 60.7 | 67.1 | 63.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | nested_100 | passed | 38.2 | 37.9 | 38.2 | 38.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 47.3 | 46.4 | 47.3 | 46.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | nested_100 | passed | 14.8 | 12.7 | 14.8 | 13.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | nested_100 | passed | 199.4 | 199.3 | 199.4 | 199.3 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 49.8 | 48.4 | 49.8 | 49.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | nested_100 | passed | 7.9 | 7.9 | 7.9 | 7.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 166.7 | 161.4 | 166.7 | 164.1 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | nested_100 | passed | 14.2 | 14.1 | 14.2 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | nested_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | nested_100 | passed | 92.8 | 92.4 | 92.8 | 92.6 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | nested_100 | passed | 210.6 | 207.6 | 210.6 | 209.1 | 2 | 44 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | nested_100 | passed | 18.3 | 17.5 | 18.3 | 17.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | nested_100 | passed | 58.9 | 58.7 | 58.9 | 58.8 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 49.7 | 45.2 | 49.7 | 47.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 23.4 | 17.2 | 23.4 | 20.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 13.8 | 12.6 | 13.8 | 13.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | nested_100 | passed | 87.4 | 86.0 | 87.4 | 86.7 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 11.7 | 11.6 | 11.7 | 11.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 12.7 | 12.4 | 12.7 | 12.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | precision_50 | passed | 19.5 | 18.7 | 19.5 | 19.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | precision_50 | passed | 23.4 | 23.4 | 23.4 | 23.4 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 46.6 | 44.7 | 46.6 | 45.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | precision_50 | passed | 107.9 | 105.4 | 107.9 | 106.6 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | precision_50 | passed | 75.8 | 75.2 | 75.8 | 75.5 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | precision_50 | passed | 19.3 | 18.9 | 19.3 | 19.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | precision_50 | passed | 45.9 | 45.9 | 45.9 | 45.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | precision_50 | passed | 352.8 | 344.0 | 352.8 | 348.4 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | precision_50 | passed | 46.7 | 44.8 | 46.7 | 45.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | precision_50 | passed | 77.7 | 69.0 | 77.7 | 73.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | precision_50 | passed | 38.9 | 38.1 | 38.9 | 38.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 45.8 | 45.4 | 45.8 | 45.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | precision_50 | passed | 14.1 | 11.7 | 14.1 | 12.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | precision_50 | passed | 199.9 | 199.5 | 199.9 | 199.7 | 2 | 27 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 39.2 | 39.1 | 39.2 | 39.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | precision_50 | passed | 16.2 | 12.9 | 16.2 | 14.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 161.8 | 160.2 | 161.8 | 161.0 | 2 | 13 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | precision_50 | passed | 14.1 | 14.1 | 14.1 | 14.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | precision_50 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | precision_50 | passed | 92.4 | 91.7 | 92.4 | 92.0 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | precision_50 | passed | 208.4 | 208.2 | 208.4 | 208.3 | 2 | 37 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | precision_50 | passed | 18.1 | 17.1 | 18.1 | 17.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | precision_50 | passed | 57.1 | 50.0 | 57.1 | 53.5 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 50.7 | 48.4 | 50.7 | 49.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 23.3 | 17.0 | 23.3 | 20.1 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 3.0 | 3.0 | 3.0 | 3.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | precision_50 | passed | 84.5 | 83.2 | 84.5 | 83.8 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 12.0 | 10.8 | 12.0 | 11.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | single | passed | 13.2 | 13.2 | 13.2 | 13.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | single | passed | 19.8 | 19.5 | 19.8 | 19.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 45.2 | 45.2 | 45.2 | 45.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | single | passed | 106.1 | 105.7 | 106.1 | 105.9 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | single | passed | 75.8 | 74.7 | 75.8 | 75.2 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | single | passed | 19.2 | 18.9 | 19.2 | 19.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | single | passed | 46.0 | 45.5 | 46.0 | 45.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | single | passed | 409.8 | 391.6 | 409.8 | 400.7 | 2 | 63 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | single | passed | 45.8 | 45.1 | 45.8 | 45.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | single | passed | 66.3 | 65.9 | 66.3 | 66.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | single | passed | 37.3 | 21.1 | 37.3 | 29.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | single | passed | 46.1 | 46.1 | 46.1 | 46.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | single | passed | 14.8 | 14.8 | 14.8 | 14.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | single | passed | 199.6 | 199.5 | 199.6 | 199.6 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | single | passed | 43.4 | 40.4 | 43.4 | 41.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PowerShell](languages/powershell.md) | single | passed | 77.9 | 77.4 | 77.9 | 77.7 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | single | passed | 15.6 | 14.1 | 15.6 | 14.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | single | passed | 9.2 | 8.8 | 9.2 | 9.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | single | passed | 93.1 | 91.9 | 93.1 | 92.5 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | single | passed | 212.3 | 205.2 | 212.3 | 208.7 | 2 | 40 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | single | passed | 18.3 | 18.1 | 18.3 | 18.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | single | passed | 55.0 | 48.2 | 55.0 | 51.6 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | single | passed | 51.4 | 48.9 | 51.4 | 50.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | single | passed | 19.4 | 18.5 | 19.4 | 18.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | single | passed | 12.5 | 12.5 | 12.5 | 12.5 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | single | passed | 84.6 | 82.4 | 84.6 | 83.5 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 14.7 | 14.6 | 14.7 | 14.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | trig_100 | passed | 20.0 | 18.2 | 20.0 | 19.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 46.9 | 46.5 | 46.9 | 46.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | trig_100 | passed | 107.1 | 107.0 | 107.1 | 107.0 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | trig_100 | passed | 75.1 | 74.7 | 75.1 | 74.9 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | trig_100 | passed | 19.3 | 19.2 | 19.3 | 19.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | trig_100 | passed | 45.8 | 45.8 | 45.8 | 45.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | trig_100 | passed | 428.6 | 382.2 | 428.6 | 405.4 | 2 | 71 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | trig_100 | passed | 46.7 | 44.7 | 46.7 | 45.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | trig_100 | passed | 77.5 | 74.3 | 77.5 | 75.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | trig_100 | passed | 37.8 | 37.7 | 37.8 | 37.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 46.5 | 46.4 | 46.5 | 46.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | trig_100 | passed | 12.6 | 3.6 | 12.6 | 8.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | trig_100 | passed | 199.5 | 199.2 | 199.5 | 199.4 | 2 | 28 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 40.7 | 38.6 | 40.7 | 39.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | trig_100 | passed | 10.3 | 10.3 | 10.3 | 10.3 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 191.3 | 182.4 | 191.3 | 186.9 | 2 | 17 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | trig_100 | passed | 14.1 | 14.1 | 14.1 | 14.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | trig_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | trig_100 | passed | 92.6 | 92.5 | 92.6 | 92.6 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | trig_100 | passed | 216.3 | 210.5 | 216.3 | 213.4 | 2 | 41 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | trig_100 | passed | 18.4 | 17.9 | 18.4 | 18.1 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | trig_100 | passed | 57.4 | 55.1 | 57.4 | 56.3 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 54.7 | 46.1 | 54.7 | 50.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 20.5 | 18.5 | 20.5 | 19.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Wren](languages/wren.md) | trig_100 | passed | 84.5 | 82.6 | 84.5 | 83.5 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [AutoHotkey](languages/autohotkey.md) | 18.6 KiB | 719 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [AutoIt](languages/autoit.md) | 15.0 KiB | 636 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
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
| [Fennel](languages/fennel.md) | 315.1 KiB | 7,611 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Fortran](languages/fortran.md) | 25.0 KiB | 827 | 100.3 KiB | calc.exe |
| [FreeBASIC](languages/freebasic.md) | 24.5 KiB | 807 | 79.5 KiB | calc.exe |
| [Gleam](languages/gleam.md) | 27.8 KiB | 948 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Go](languages/go.md) | 12.4 KiB | 570 | 2.6 MiB | calc.exe |
| [Groovy](languages/groovy.md) | 21.7 KiB | 616 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Haxe](languages/haxe.md) | 19.5 KiB | 586 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [J](languages/j.md) | 12.9 KiB | 657 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Janet](languages/janet.md) | 13.9 KiB | 411 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Java](languages/java.md) | 18.1 KiB | 511 | 7.1 KiB | Calc.class |
| [JavaScript](languages/javascript.md) | 12.0 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [JScript](languages/jscript.md) | 17.2 KiB | 641 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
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
| [Tcl](languages/tcl.md) | 14.7 KiB | 497 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [TypeScript](languages/typescript.md) | 13.0 KiB | 518 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [V](languages/v.md) | 10.0 KiB | 565 | 608.0 KiB | calc.exe |
| [VB.NET](languages/vbnet.md) | 24.0 KiB | 636 | 14.5 KiB | out/calc.dll |
| [VBScript](languages/vbscript.md) | 26.2 KiB | 969 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Wren](languages/wren.md) | 20.4 KiB | 686 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Zig](languages/zig.md) | 18.1 KiB | 515 | 1.0 MiB | calc.exe |

## Excluded from memory ranking

_No rows._

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
