# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run. Each workload is repeated sequentially; `peak_memory_mb` is the maximum across repeats and the per-workload stats describe repeat-level peaks.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [Zig](languages/zig.md) | 3.6 | mixed_1000 | 1,000 | 2 |
| 2 | [FreeBASIC](languages/freebasic.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 3 | [C](languages/c.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 4 | [Odin](languages/odin.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 5 | [Rust](languages/rust.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 6 | [Nim](languages/nim.md) | 4.2 | mixed_1000 | 1,000 | 2 |
| 7 | [Fennel](languages/fennel.md) | 4.4 | mixed_1000 | 1,000 | 2 |
| 8 | [Ada](languages/ada.md) | 4.4 | mixed_1000 | 1,000 | 3 |
| 9 | [C++](languages/cpp.md) | 4.7 | mixed_1000 | 1,000 | 2 |
| 10 | [Fortran](languages/fortran.md) | 5.4 | mixed_1000 | 1,000 | 4 |
| 11 | [Go](languages/go.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 12 | [V](languages/v.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 13 | [Neko](languages/neko.md) | 6.5 | mixed_1000 | 1,000 | 2 |
| 14 | [Pascal](languages/pascal.md) | 6.8 | mixed_1000 | 1,000 | 2 |
| 15 | [D](languages/d.md) | 8.5 | mixed_1000 | 1,000 | 2 |
| 16 | [COBOL](languages/cobol.md) | 8.6 | mixed_1000 | 1,000 | 14 |
| 17 | [Janet](languages/janet.md) | 9.3 | mixed_1000 | 1,000 | 2 |
| 18 | [Tcl](languages/tcl.md) | 9.9 | mixed_1000 | 1,000 | 2 |
| 19 | [Crystal](languages/crystal.md) | 11.0 | mixed_1000 | 1,000 | 2 |
| 20 | [Perl](languages/perl.md) | 11.1 | mixed_1000 | 1,000 | 2 |
| 21 | [AutoIt](languages/autoit.md) | 12.9 | mixed_1000 | 1,000 | 20 |
| 22 | [VBScript](languages/vbscript.md) | 13.8 | mixed_1000 | 1,000 | 4 |
| 23 | [AutoHotkey](languages/autohotkey.md) | 14.2 | mixed_1000 | 1,000 | 8 |
| 24 | [Dart](languages/dart.md) | 15.8 | mixed_1000 | 1,000 | 2 |
| 25 | [Prolog](languages/prolog.md) | 15.8 | mixed_1000 | 1,000 | 4 |
| 26 | [PHP](languages/php.md) | 16.2 | mixed_1000 | 1,000 | 2 |
| 27 | [VB.NET](languages/vbnet.md) | 17.9 | mixed_1000 | 1,000 | 2 |
| 28 | [JScript](languages/jscript.md) | 18.3 | mixed_1000 | 1,000 | 4 |
| 29 | [Ruby](languages/ruby.md) | 18.9 | mixed_1000 | 1,000 | 7 |
| 30 | [C#](languages/csharp.md) | 19.2 | mixed_1000 | 1,000 | 2 |
| 31 | [Python](languages/python.md) | 21.6 | mixed_1000 | 1,000 | 2 |
| 32 | [F#](languages/fsharp.md) | 24.4 | mixed_1000 | 1,000 | 4 |
| 33 | [LiveScript](languages/livescript.md) | 25.6 | mixed_1000 | 1,000 | 2 |
| 34 | [Haxe](languages/haxe.md) | 28.8 | mixed_1000 | 1,000 | 2 |
| 35 | [JavaScript](languages/javascript.md) | 31.3 | mixed_1000 | 1,000 | 2 |
| 36 | [Hy](languages/hy.md) | 31.7 | mixed_1000 | 1,000 | 8 |
| 37 | [CoffeeScript](languages/coffeescript.md) | 32.4 | mixed_1000 | 1,000 | 4 |
| 38 | [Clojure](languages/clojure.md) | 32.8 | mixed_1000 | 1,000 | 3 |
| 39 | [ReScript](languages/rescript.md) | 34.2 | mixed_1000 | 1,000 | 2 |
| 40 | [Elm](languages/elm.md) | 40.8 | mixed_1000 | 1,000 | 5 |
| 41 | [PureScript](languages/purescript.md) | 41.3 | mixed_1000 | 1,000 | 5 |
| 42 | [Java](languages/java.md) | 43.1 | mixed_1000 | 1,000 | 4 |
| 43 | [Gleam](languages/gleam.md) | 49.6 | mixed_1000 | 1,000 | 4 |
| 44 | [TypeScript](languages/typescript.md) | 50.8 | mixed_1000 | 1,000 | 4 |
| 45 | [Kotlin](languages/kotlin.md) | 57.9 | mixed_1000 | 1,000 | 5 |
| 46 | [Scala](languages/scala.md) | 64.0 | mixed_1000 | 1,000 | 9 |
| 47 | [J](languages/j.md) | 65.6 | mixed_1000 | 1,000 | 4 |
| 48 | [Erlang](languages/erlang.md) | 76.7 | mixed_1000 | 1,000 | 16 |
| 49 | [Wren](languages/wren.md) | 89.7 | mixed_1000 | 1,000 | 12 |
| 50 | [R](languages/r.md) | 91.5 | mixed_1000 | 1,000 | 15 |
| 51 | [Elixir](languages/elixir.md) | 107.2 | mixed_1000 | 1,000 | 22 |
| 52 | [Racket](languages/racket.md) | 120.5 | mixed_1000 | 1,000 | 11 |
| 53 | [PowerShell](languages/powershell.md) | 186.6 | mixed_1000 | 1,000 | 57 |
| 54 | [Julia](languages/julia.md) | 199.7 | mixed_1000 | 1,000 | 32 |
| 55 | [Raku](languages/raku.md) | 220.7 | mixed_1000 | 1,000 | 98 |
| 56 | [Groovy](languages/groovy.md) | 373.6 | mixed_1000 | 1,000 | 86 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Repeat min (MB) | Repeat max (MB) | Repeat mean (MB) | Repeats | Polls | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 15.6 | 8.6 | 15.6 | 12.1 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 13.1 | 10.0 | 13.1 | 11.6 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | errors_50 | passed | 18.7 | 18.0 | 18.7 | 18.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | errors_50 | passed | 17.4 | 16.5 | 17.4 | 17.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | errors_50 | passed | 7.6 | 7.5 | 7.6 | 7.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 29.0 | 27.8 | 29.0 | 28.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | errors_50 | passed | 28.3 | 23.8 | 28.3 | 26.0 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | errors_50 | passed | 107.3 | 105.4 | 107.3 | 106.3 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | errors_50 | passed | 28.0 | 20.9 | 28.0 | 24.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | errors_50 | passed | 75.8 | 75.1 | 75.8 | 75.4 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | errors_50 | passed | 17.8 | 17.2 | 17.8 | 17.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | errors_50 | passed | 35.0 | 28.4 | 35.0 | 31.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | errors_50 | passed | 374.8 | 359.1 | 374.8 | 367.0 | 2 | 70 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | errors_50 | passed | 32.2 | 27.2 | 32.2 | 29.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | errors_50 | passed | 31.9 | 31.4 | 31.9 | 31.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | errors_50 | passed | 56.4 | 54.6 | 56.4 | 55.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | errors_50 | passed | 37.8 | 37.2 | 37.8 | 37.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 32.4 | 28.1 | 32.4 | 30.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | errors_50 | passed | 16.6 | 12.7 | 16.6 | 14.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | errors_50 | passed | 199.8 | 199.4 | 199.8 | 199.6 | 2 | 29 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 45.5 | 45.5 | 45.5 | 45.5 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | errors_50 | passed | 30.7 | 28.3 | 30.7 | 29.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | errors_50 | passed | 15.9 | 15.9 | 15.9 | 15.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 177.2 | 166.7 | 177.2 | 172.0 | 2 | 18 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | errors_50 | passed | 14.4 | 14.2 | 14.4 | 14.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | errors_50 | passed | 42.1 | 29.1 | 42.1 | 35.6 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | errors_50 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | errors_50 | passed | 90.3 | 89.8 | 90.3 | 90.0 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | errors_50 | passed | 120.5 | 120.4 | 120.5 | 120.4 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | errors_50 | passed | 208.6 | 208.2 | 208.6 | 208.4 | 2 | 40 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | errors_50 | passed | 32.3 | 21.6 | 32.3 | 26.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | errors_50 | passed | 18.2 | 17.1 | 18.2 | 17.7 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | errors_50 | passed | 58.3 | 57.0 | 58.3 | 57.7 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 52.8 | 46.1 | 52.8 | 49.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 18.5 | 17.6 | 18.5 | 18.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 12.6 | 12.6 | 12.6 | 12.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | errors_50 | passed | 77.7 | 77.6 | 77.7 | 77.7 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 14.1 | 14.1 | 14.1 | 14.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_100 | passed | 18.8 | 18.7 | 18.8 | 18.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 16.0 | 13.2 | 16.0 | 14.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | mixed_100 | passed | 7.6 | 7.6 | 7.6 | 7.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 30.2 | 22.3 | 30.2 | 26.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [D](languages/d.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 106.9 | 106.1 | 106.9 | 106.5 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | mixed_100 | passed | 27.8 | 25.9 | 27.8 | 26.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 76.8 | 74.9 | 76.8 | 75.8 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_100 | passed | 17.0 | 16.6 | 17.0 | 16.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 40.3 | 30.4 | 40.3 | 35.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_100 | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 372.9 | 364.0 | 372.9 | 368.4 | 2 | 65 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 34.5 | 32.2 | 34.5 | 33.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | mixed_100 | passed | 32.2 | 32.0 | 32.2 | 32.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_100 | passed | 67.9 | 56.7 | 67.9 | 62.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | mixed_100 | passed | 37.9 | 37.9 | 37.9 | 37.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 29.3 | 28.6 | 29.3 | 28.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_100 | passed | 16.6 | 16.5 | 16.6 | 16.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_100 | passed | 200.9 | 199.5 | 200.9 | 200.2 | 2 | 30 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 47.2 | 43.7 | 47.2 | 45.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | mixed_100 | passed | 27.5 | 26.6 | 27.5 | 27.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | mixed_100 | passed | 15.1 | 12.7 | 15.1 | 13.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 182.3 | 164.5 | 182.3 | 173.4 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 14.2 | 13.7 | 14.2 | 14.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | mixed_100 | passed | 26.0 | 22.4 | 26.0 | 24.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_100 | passed | 90.5 | 89.9 | 90.5 | 90.2 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | mixed_100 | passed | 120.5 | 120.5 | 120.5 | 120.5 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_100 | passed | 210.0 | 208.1 | 210.0 | 209.1 | 2 | 49 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | mixed_100 | passed | 33.6 | 28.5 | 33.6 | 31.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 18.8 | 17.6 | 18.8 | 18.2 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | mixed_100 | passed | 57.3 | 57.1 | 57.3 | 57.2 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 53.3 | 28.5 | 53.3 | 40.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 19.0 | 17.5 | 19.0 | 18.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 11.4 | 10.9 | 11.4 | 11.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_100 | passed | 86.0 | 82.4 | 86.0 | 84.2 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | mixed_1000 | passed | 4.4 | 4.3 | 4.4 | 4.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 14.2 | 14.2 | 14.2 | 14.2 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 12.9 | 12.8 | 12.9 | 12.9 | 2 | 20 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_1000 | passed | 19.2 | 18.8 | 19.2 | 19.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_1000 | passed | 4.7 | 4.7 | 4.7 | 4.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C](languages/c.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 32.8 | 18.6 | 32.8 | 25.7 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | mixed_1000 | passed | 8.6 | 8.4 | 8.6 | 8.5 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 32.4 | 25.9 | 32.4 | 29.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | mixed_1000 | passed | 11.0 | 10.8 | 11.0 | 10.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_1000 | passed | 8.5 | 8.4 | 8.5 | 8.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_1000 | passed | 15.8 | 14.8 | 15.8 | 15.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 107.2 | 107.2 | 107.2 | 107.2 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | mixed_1000 | passed | 40.8 | 40.4 | 40.8 | 40.6 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 76.7 | 76.5 | 76.7 | 76.6 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 24.4 | 24.0 | 24.4 | 24.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 4.4 | 4.4 | 4.4 | 4.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 5.4 | 5.4 | 5.4 | 5.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 49.6 | 46.7 | 49.6 | 48.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 373.6 | 363.6 | 373.6 | 368.6 | 2 | 86 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 28.8 | 28.2 | 28.8 | 28.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | mixed_1000 | passed | 31.7 | 31.6 | 31.7 | 31.7 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_1000 | passed | 65.6 | 57.8 | 65.6 | 61.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_1000 | passed | 9.3 | 9.3 | 9.3 | 9.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | mixed_1000 | passed | 43.1 | 43.0 | 43.1 | 43.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 31.3 | 20.6 | 31.3 | 25.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 18.3 | 17.7 | 18.3 | 18.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_1000 | passed | 199.7 | 199.4 | 199.7 | 199.6 | 2 | 32 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 57.9 | 47.2 | 57.9 | 52.6 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | mixed_1000 | passed | 25.6 | 24.8 | 25.6 | 25.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_1000 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | mixed_1000 | passed | 6.5 | 6.5 | 6.5 | 6.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | mixed_1000 | passed | 4.2 | 4.2 | 4.2 | 4.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Odin](languages/odin.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 6.8 | 6.8 | 6.8 | 6.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11.1 | 11.0 | 11.1 | 11.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_1000 | passed | 16.2 | 16.2 | 16.2 | 16.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 186.6 | 151.3 | 186.6 | 169.0 | 2 | 57 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 15.8 | 15.8 | 15.8 | 15.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | mixed_1000 | passed | 41.3 | 41.3 | 41.3 | 41.3 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_1000 | passed | 21.6 | 21.5 | 21.6 | 21.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_1000 | passed | 91.5 | 91.5 | 91.5 | 91.5 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | mixed_1000 | passed | 120.5 | 120.4 | 120.5 | 120.4 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_1000 | passed | 220.7 | 216.7 | 220.7 | 218.7 | 2 | 98 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | mixed_1000 | passed | 34.2 | 32.1 | 34.2 | 33.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 18.9 | 18.1 | 18.9 | 18.5 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | mixed_1000 | passed | 64.0 | 63.7 | 64.0 | 63.8 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 9.9 | 9.9 | 9.9 | 9.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 50.8 | 50.6 | 50.8 | 50.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 17.9 | 15.8 | 17.9 | 16.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 13.8 | 13.8 | 13.8 | 13.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_1000 | passed | 89.7 | 88.4 | 89.7 | 89.0 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_1000 | passed | 3.6 | 3.6 | 3.6 | 3.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ada](languages/ada.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 14.5 | 14.3 | 14.5 | 14.4 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 13.2 | 12.7 | 13.2 | 12.9 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | nested_100 | passed | 19.2 | 18.8 | 19.2 | 19.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | nested_100 | passed | 4.2 | 4.2 | 4.2 | 4.2 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | nested_100 | passed | 14.5 | 14.2 | 14.5 | 14.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | nested_100 | passed | 8.6 | 8.4 | 8.6 | 8.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 28.5 | 28.4 | 28.5 | 28.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [D](languages/d.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | nested_100 | passed | 106.5 | 106.1 | 106.5 | 106.3 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | nested_100 | passed | 28.7 | 23.0 | 28.7 | 25.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | nested_100 | passed | 75.1 | 75.1 | 75.1 | 75.1 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | nested_100 | passed | 23.7 | 17.5 | 23.7 | 20.6 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | nested_100 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | nested_100 | passed | 32.4 | 29.2 | 32.4 | 30.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | nested_100 | passed | 452.5 | 383.0 | 452.5 | 417.7 | 2 | 74 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | nested_100 | passed | 29.9 | 27.4 | 29.9 | 28.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | nested_100 | passed | 32.1 | 31.8 | 32.1 | 32.0 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | nested_100 | passed | 57.3 | 33.8 | 57.3 | 45.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | nested_100 | passed | 39.1 | 37.8 | 39.1 | 38.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 30.5 | 21.1 | 30.5 | 25.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | nested_100 | passed | 16.7 | 11.7 | 16.7 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | nested_100 | passed | 201.2 | 199.4 | 201.2 | 200.3 | 2 | 30 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 50.1 | 46.9 | 50.1 | 48.5 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | nested_100 | passed | 28.8 | 25.7 | 28.8 | 27.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | nested_100 | passed | 10.5 | 5.6 | 10.5 | 8.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | nested_100 | passed | 15.3 | 14.6 | 15.3 | 15.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 170.4 | 161.1 | 170.4 | 165.8 | 2 | 24 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | nested_100 | passed | 14.2 | 14.2 | 14.2 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | nested_100 | passed | 27.7 | 26.6 | 27.7 | 27.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | nested_100 | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | nested_100 | passed | 92.5 | 90.2 | 92.5 | 91.4 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | nested_100 | passed | 120.5 | 120.4 | 120.5 | 120.5 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | nested_100 | passed | 212.7 | 209.9 | 212.7 | 211.3 | 2 | 48 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | nested_100 | passed | 28.2 | 28.1 | 28.2 | 28.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | nested_100 | passed | 17.3 | 17.1 | 17.3 | 17.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | nested_100 | passed | 60.1 | 59.5 | 60.1 | 59.8 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 53.5 | 53.0 | 53.5 | 53.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 18.5 | 16.4 | 18.5 | 17.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 13.8 | 10.9 | 13.8 | 12.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | nested_100 | passed | 79.4 | 77.7 | 79.4 | 78.6 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 14.4 | 11.7 | 14.4 | 13.1 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 13.2 | 12.7 | 13.2 | 13.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | precision_50 | passed | 18.1 | 17.8 | 18.1 | 18.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | precision_50 | passed | 14.3 | 13.3 | 14.3 | 13.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | precision_50 | passed | 8.6 | 8.4 | 8.6 | 8.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 29.4 | 22.4 | 29.4 | 25.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [D](languages/d.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | precision_50 | passed | 106.3 | 106.2 | 106.3 | 106.2 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | precision_50 | passed | 28.6 | 28.2 | 28.6 | 28.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | precision_50 | passed | 75.6 | 74.7 | 75.6 | 75.2 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | precision_50 | passed | 18.3 | 17.8 | 18.3 | 18.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | precision_50 | passed | 36.1 | 32.6 | 36.1 | 34.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | precision_50 | passed | 377.3 | 373.6 | 377.3 | 375.5 | 2 | 73 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | precision_50 | passed | 32.2 | 28.6 | 32.2 | 30.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | precision_50 | passed | 32.3 | 31.9 | 32.3 | 32.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | precision_50 | passed | 57.4 | 32.2 | 57.4 | 44.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | precision_50 | passed | 37.6 | 37.5 | 37.6 | 37.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 25.9 | 21.9 | 25.9 | 23.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | precision_50 | passed | 11.7 | 11.7 | 11.7 | 11.7 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | precision_50 | passed | 200.2 | 199.9 | 200.2 | 200.1 | 2 | 31 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 46.8 | 45.7 | 46.8 | 46.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | precision_50 | passed | 29.3 | 28.2 | 29.3 | 28.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | precision_50 | passed | 16.1 | 14.6 | 16.1 | 15.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 162.3 | 161.2 | 162.3 | 161.8 | 2 | 17 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | precision_50 | passed | 16.9 | 14.3 | 16.9 | 15.6 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | precision_50 | passed | 27.4 | 22.8 | 27.4 | 25.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | precision_50 | passed | 9.4 | 8.8 | 9.4 | 9.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | precision_50 | passed | 90.1 | 89.7 | 90.1 | 89.9 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | precision_50 | passed | 120.5 | 120.4 | 120.5 | 120.4 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | precision_50 | passed | 215.3 | 210.3 | 215.3 | 212.8 | 2 | 40 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | precision_50 | passed | 33.5 | 32.1 | 33.5 | 32.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | precision_50 | passed | 18.2 | 17.2 | 18.2 | 17.7 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | precision_50 | passed | 58.0 | 55.9 | 58.0 | 57.0 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 52.0 | 26.8 | 52.0 | 39.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 16.9 | 16.8 | 16.9 | 16.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 13.0 | 12.1 | 13.0 | 12.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | precision_50 | passed | 84.9 | 78.2 | 84.9 | 81.6 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 15.7 | 9.0 | 15.7 | 12.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | single | passed | 10.8 | 10.7 | 10.8 | 10.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | single | passed | 17.9 | 17.1 | 17.9 | 17.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | single | passed | 16.7 | 14.4 | 16.7 | 15.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | single | passed | 7.6 | 7.6 | 7.6 | 7.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 32.2 | 21.6 | 32.2 | 26.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [D](languages/d.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | single | passed | 106.7 | 106.4 | 106.7 | 106.6 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | single | passed | 35.4 | 27.0 | 35.4 | 31.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | single | passed | 74.9 | 74.7 | 74.9 | 74.8 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | single | passed | 18.3 | 13.4 | 18.3 | 15.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | single | passed | 33.4 | 31.6 | 33.4 | 32.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | single | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | single | passed | 356.2 | 355.1 | 356.2 | 355.7 | 2 | 56 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | single | passed | 32.6 | 30.5 | 32.6 | 31.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | single | passed | 32.2 | 31.6 | 32.2 | 31.9 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | single | passed | 59.8 | 31.9 | 59.8 | 45.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | single | passed | 5.8 | 5.8 | 5.8 | 5.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | single | passed | 37.4 | 37.3 | 37.4 | 37.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | single | passed | 31.6 | 27.7 | 31.6 | 29.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | single | passed | 11.8 | 11.8 | 11.8 | 11.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | single | passed | 200.0 | 199.5 | 200.0 | 199.7 | 2 | 30 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | single | passed | 46.8 | 44.8 | 46.8 | 45.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | single | passed | 32.4 | 25.0 | 32.4 | 28.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PowerShell](languages/powershell.md) | single | passed | 77.6 | 77.6 | 77.6 | 77.6 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | single | passed | 15.1 | 14.2 | 15.1 | 14.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | single | passed | 28.0 | 27.3 | 28.0 | 27.7 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | single | passed | 8.8 | 8.8 | 8.8 | 8.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | single | passed | 90.0 | 89.7 | 90.0 | 89.9 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | single | passed | 120.5 | 117.7 | 120.5 | 119.1 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | single | passed | 207.6 | 205.1 | 207.6 | 206.4 | 2 | 43 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | single | passed | 29.3 | 28.4 | 29.3 | 28.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | single | passed | 18.5 | 17.2 | 18.5 | 17.8 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | single | passed | 58.0 | 57.1 | 58.0 | 57.6 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | single | passed | 32.1 | 29.8 | 32.1 | 31.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | single | passed | 18.3 | 18.1 | 18.3 | 18.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | single | passed | 12.5 | 11.1 | 12.5 | 11.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | single | passed | 84.4 | 77.8 | 84.4 | 81.1 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 14.1 | 14.1 | 14.1 | 14.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | trig_100 | passed | 18.7 | 18.5 | 18.7 | 18.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Clojure](languages/clojure.md) | trig_100 | passed | 17.2 | 14.3 | 17.2 | 15.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | trig_100 | passed | 8.4 | 8.4 | 8.4 | 8.4 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 34.6 | 19.3 | 34.6 | 26.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [D](languages/d.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Elixir](languages/elixir.md) | trig_100 | passed | 105.8 | 105.2 | 105.8 | 105.5 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | trig_100 | passed | 26.7 | 25.8 | 26.7 | 26.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | trig_100 | passed | 74.5 | 74.1 | 74.5 | 74.3 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | trig_100 | passed | 21.0 | 19.5 | 21.0 | 20.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | trig_100 | passed | 42.4 | 41.5 | 42.4 | 42.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | trig_100 | passed | 369.4 | 340.0 | 369.4 | 354.7 | 2 | 63 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | trig_100 | passed | 31.6 | 28.6 | 31.6 | 30.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | trig_100 | passed | 32.1 | 31.9 | 32.1 | 32.0 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | trig_100 | passed | 77.7 | 51.6 | 77.7 | 64.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | trig_100 | passed | 37.8 | 37.8 | 37.8 | 37.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 28.4 | 23.0 | 28.4 | 25.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | trig_100 | passed | 11.7 | 11.5 | 11.7 | 11.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | trig_100 | passed | 199.5 | 199.5 | 199.5 | 199.5 | 2 | 32 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 46.8 | 43.7 | 46.8 | 45.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | trig_100 | passed | 27.9 | 25.7 | 27.9 | 26.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [PHP](languages/php.md) | trig_100 | passed | 15.7 | 14.6 | 15.7 | 15.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 160.2 | 152.3 | 160.2 | 156.3 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | trig_100 | passed | 14.4 | 14.2 | 14.4 | 14.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | trig_100 | passed | 28.5 | 27.7 | 28.5 | 28.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | trig_100 | passed | 19.6 | 8.8 | 19.6 | 14.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | trig_100 | passed | 90.5 | 90.3 | 90.5 | 90.4 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | trig_100 | passed | 120.5 | 120.4 | 120.5 | 120.5 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | trig_100 | passed | 209.2 | 208.7 | 209.2 | 209.0 | 2 | 45 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | trig_100 | passed | 30.9 | 28.2 | 30.9 | 29.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | trig_100 | passed | 18.5 | 17.6 | 18.5 | 18.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | trig_100 | passed | 56.5 | 55.5 | 56.5 | 56.0 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 27.8 | 26.0 | 27.8 | 26.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 18.7 | 18.4 | 18.7 | 18.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 12.1 | 11.8 | 12.1 | 12.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | trig_100 | passed | 83.8 | 78.3 | 83.8 | 81.1 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | 24.5 KiB | 734 | 2.1 MiB | calc.exe |
| [AutoHotkey](languages/autohotkey.md) | 18.6 KiB | 719 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [AutoIt](languages/autoit.md) | 15.0 KiB | 636 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [C#](languages/csharp.md) | 21.1 KiB | 629 | 14.5 KiB | out/calc.dll |
| [C++](languages/cpp.md) | 18.2 KiB | 543 | 143.2 KiB | calc.exe |
| [C](languages/c.md) | 16.8 KiB | 578 | 94.0 KiB | calc.exe |
| [Clojure](languages/clojure.md) | 14.0 KiB | 367 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [COBOL](languages/cobol.md) | 45.6 KiB | 1,221 | 1.8 MiB | libdb-18.1.dll |
| [CoffeeScript](languages/coffeescript.md) | 10.2 KiB | 356 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Crystal](languages/crystal.md) | 11.5 KiB | 448 | 1.1 MiB | calc.exe |
| [D](languages/d.md) | 16.2 KiB | 609 | 549.5 KiB | calc.exe |
| [Dart](languages/dart.md) | 17.0 KiB | 559 | 6.1 MiB | calc.exe |
| [Elixir](languages/elixir.md) | 20.4 KiB | 554 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Elm](languages/elm.md) | 25.8 KiB | 802 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Erlang](languages/erlang.md) | 18.4 KiB | 561 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [F#](languages/fsharp.md) | 14.9 KiB | 443 | 3.2 MiB | out/FSharp.Core.dll |
| [Fennel](languages/fennel.md) | 315.1 KiB | 7,611 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Fortran](languages/fortran.md) | 25.0 KiB | 827 | 100.3 KiB | calc.exe |
| [FreeBASIC](languages/freebasic.md) | 24.5 KiB | 807 | 79.5 KiB | calc.exe |
| [Gleam](languages/gleam.md) | 27.8 KiB | 948 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Go](languages/go.md) | 12.4 KiB | 570 | 2.6 MiB | calc.exe |
| [Groovy](languages/groovy.md) | 21.7 KiB | 616 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Haxe](languages/haxe.md) | 19.5 KiB | 586 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Hy](languages/hy.md) | 11.7 KiB | 376 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [J](languages/j.md) | 12.9 KiB | 657 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Janet](languages/janet.md) | 13.9 KiB | 411 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Java](languages/java.md) | 18.1 KiB | 511 | 7.1 KiB | Calc.class |
| [JavaScript](languages/javascript.md) | 12.0 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [JScript](languages/jscript.md) | 17.2 KiB | 641 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Julia](languages/julia.md) | 14.8 KiB | 456 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Kotlin](languages/kotlin.md) | 14.4 KiB | 393 | 5.6 MiB | calc.jar |
| [LiveScript](languages/livescript.md) | 10.1 KiB | 352 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Lua](languages/lua.md) | 19.3 KiB | 729 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Neko](languages/neko.md) | 18.2 KiB | 790 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Nim](languages/nim.md) | 12.8 KiB | 431 | 364.3 KiB | calc.exe |
| [Odin](languages/odin.md) | 13.5 KiB | 689 | 415.5 KiB | calc.exe |
| [Pascal](languages/pascal.md) | 20.2 KiB | 820 | 109.5 KiB | calc.exe |
| [Perl](languages/perl.md) | 13.4 KiB | 442 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PHP](languages/php.md) | 16.4 KiB | 560 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PowerShell](languages/powershell.md) | 17.3 KiB | 549 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Prolog](languages/prolog.md) | 16.6 KiB | 478 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [PureScript](languages/purescript.md) | 44.9 KiB | 1,374 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Python](languages/python.md) | 13.1 KiB | 386 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [R](languages/r.md) | 11.0 KiB | 383 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Racket](languages/racket.md) | 12.8 KiB | 290 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Raku](languages/raku.md) | 16.0 KiB | 510 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [ReScript](languages/rescript.md) | 19.4 KiB | 584 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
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

| Language | Status | Reason |
| --- | --- | --- |
| [Lua](languages/lua.md) | passed | process exited before RSS could be sampled |

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
