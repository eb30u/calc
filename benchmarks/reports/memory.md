# Memory Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Peak memory (MB):** peak resident set size of the process tree (including child processes), sampled with `psutil` every ~5 ms during each batch workload run. Each workload is repeated sequentially; `peak_memory_mb` is the maximum across repeats and the per-workload stats describe repeat-level peaks.
- Values are **lower bounds**: short-lived peaks between polls can be missed, and very short single-shot processes are too fast to sample reliably. The reported representative value is the peak of the representative batch workload (`mixed_1000` when present, else `mixed_100`, else the largest workload); all measured workload peaks are shown below.
- Only languages with overall status `passed` and a `passed` memory metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Peak memory ranking (MB, lower is better)

| Rank | Language | Peak RAM (MB) | Workload | Expressions | RSS polls |
| --- | --- | --- | --- | --- | --- |
| 1 | [Zig](languages/zig.md) | 3.6 | mixed_1000 | 1,000 | 2 |
| 2 | [Odin](languages/odin.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 3 | [FreeBASIC](languages/freebasic.md) | 3.8 | mixed_1000 | 1,000 | 2 |
| 4 | [Rust](languages/rust.md) | 3.9 | mixed_1000 | 1,000 | 2 |
| 5 | [C](languages/c.md) | 4.3 | mixed_1000 | 1,000 | 3 |
| 6 | [Lua](languages/lua.md) | 4.3 | mixed_1000 | 1,000 | 2 |
| 7 | [Ada](languages/ada.md) | 4.3 | mixed_1000 | 1,000 | 3 |
| 8 | [Fennel](languages/fennel.md) | 4.4 | mixed_1000 | 1,000 | 2 |
| 9 | [C++](languages/cpp.md) | 4.9 | mixed_1000 | 1,000 | 3 |
| 10 | [Nim](languages/nim.md) | 5.2 | mixed_1000 | 1,000 | 3 |
| 11 | [V](languages/v.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 12 | [Go](languages/go.md) | 6.1 | mixed_1000 | 1,000 | 2 |
| 13 | [Fortran](languages/fortran.md) | 6.1 | mixed_1000 | 1,000 | 7 |
| 14 | [Neko](languages/neko.md) | 6.4 | mixed_1000 | 1,000 | 2 |
| 15 | [Pascal](languages/pascal.md) | 6.9 | mixed_1000 | 1,000 | 3 |
| 16 | [D](languages/d.md) | 8.3 | mixed_1000 | 1,000 | 2 |
| 17 | [COBOL](languages/cobol.md) | 8.4 | mixed_1000 | 1,000 | 17 |
| 18 | [Janet](languages/janet.md) | 8.7 | mixed_1000 | 1,000 | 2 |
| 19 | [AWK](languages/awk.md) | 9.9 | mixed_1000 | 1,000 | 5 |
| 20 | [Tcl](languages/tcl.md) | 10.3 | mixed_1000 | 1,000 | 5 |
| 21 | [Perl](languages/perl.md) | 11.1 | mixed_1000 | 1,000 | 5 |
| 22 | [Crystal](languages/crystal.md) | 11.9 | mixed_1000 | 1,000 | 3 |
| 23 | [AutoIt](languages/autoit.md) | 12.9 | mixed_1000 | 1,000 | 21 |
| 24 | [VBScript](languages/vbscript.md) | 13.8 | mixed_1000 | 1,000 | 8 |
| 25 | [Haskell](languages/haskell.md) | 14.4 | mixed_1000 | 1,000 | 4 |
| 26 | [Dart](languages/dart.md) | 14.8 | mixed_1000 | 1,000 | 2 |
| 27 | [AutoHotkey](languages/autohotkey.md) | 15.7 | mixed_1000 | 1,000 | 9 |
| 28 | [PHP](languages/php.md) | 16.2 | mixed_1000 | 1,000 | 4 |
| 29 | [Prolog](languages/prolog.md) | 16.9 | mixed_1000 | 1,000 | 10 |
| 30 | [JScript](languages/jscript.md) | 17.6 | mixed_1000 | 1,000 | 6 |
| 31 | [Ruby](languages/ruby.md) | 18.8 | mixed_1000 | 1,000 | 16 |
| 32 | [VB.NET](languages/vbnet.md) | 21.0 | mixed_1000 | 1,000 | 4 |
| 33 | [C#](languages/csharp.md) | 21.7 | mixed_1000 | 1,000 | 5 |
| 34 | [Python](languages/python.md) | 21.8 | mixed_1000 | 1,000 | 6 |
| 35 | [F#](languages/fsharp.md) | 24.0 | mixed_1000 | 1,000 | 6 |
| 36 | [Civet](languages/civet.md) | 30.5 | mixed_1000 | 1,000 | 4 |
| 37 | [Clojure](languages/clojure.md) | 30.6 | mixed_1000 | 1,000 | 4 |
| 38 | [LiveScript](languages/livescript.md) | 32.4 | mixed_1000 | 1,000 | 5 |
| 39 | [CoffeeScript](languages/coffeescript.md) | 32.4 | mixed_1000 | 1,000 | 4 |
| 40 | [JavaScript](languages/javascript.md) | 32.5 | mixed_1000 | 1,000 | 4 |
| 41 | [ReScript](languages/rescript.md) | 34.2 | mixed_1000 | 1,000 | 5 |
| 42 | [Hy](languages/hy.md) | 36.3 | mixed_1000 | 1,000 | 18 |
| 43 | [Haxe](languages/haxe.md) | 37.3 | mixed_1000 | 1,000 | 5 |
| 44 | [Elm](languages/elm.md) | 44.0 | mixed_1000 | 1,000 | 11 |
| 45 | [PureScript](languages/purescript.md) | 46.1 | mixed_1000 | 1,000 | 10 |
| 46 | [Java](languages/java.md) | 47.3 | mixed_1000 | 1,000 | 8 |
| 47 | [Gleam](languages/gleam.md) | 47.5 | mixed_1000 | 1,000 | 10 |
| 48 | [TypeScript](languages/typescript.md) | 50.9 | mixed_1000 | 1,000 | 6 |
| 49 | [Kotlin](languages/kotlin.md) | 54.6 | mixed_1000 | 1,000 | 12 |
| 50 | [J](languages/j.md) | 59.3 | mixed_1000 | 1,000 | 9 |
| 51 | [Scala](languages/scala.md) | 64.9 | mixed_1000 | 1,000 | 19 |
| 52 | [Erlang](languages/erlang.md) | 75.5 | mixed_1000 | 1,000 | 36 |
| 53 | [R](languages/r.md) | 93.1 | mixed_1000 | 1,000 | 36 |
| 54 | [Wren](languages/wren.md) | 96.3 | mixed_1000 | 1,000 | 26 |
| 55 | [Elixir](languages/elixir.md) | 106.9 | mixed_1000 | 1,000 | 52 |
| 56 | [Racket](languages/racket.md) | 120.4 | mixed_1000 | 1,000 | 24 |
| 57 | [PowerShell](languages/powershell.md) | 176.8 | mixed_1000 | 1,000 | 131 |
| 58 | [Julia](languages/julia.md) | 200.1 | mixed_1000 | 1,000 | 67 |
| 59 | [Raku](languages/raku.md) | 217.4 | mixed_1000 | 1,000 | 146 |
| 60 | [Groovy](languages/groovy.md) | 366.6 | mixed_1000 | 1,000 | 192 |

## Memory by workload

| Language | Workload | Status | Peak RAM (MB) | Repeat min (MB) | Repeat max (MB) | Repeat mean (MB) | Repeats | Polls | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | errors_50 | passed | 4.5 | 4.5 | 4.5 | 4.5 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 15.8 | 9.2 | 15.8 | 12.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 13.2 | 9.9 | 13.2 | 11.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | errors_50 | passed | 7.9 | 7.9 | 7.9 | 7.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | errors_50 | passed | 21.6 | 20.5 | 21.6 | 21.0 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | errors_50 | passed | 32.7 | 27.3 | 32.7 | 30.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | errors_50 | passed | 18.8 | 15.9 | 18.8 | 17.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | errors_50 | passed | 7.3 | 7.3 | 7.3 | 7.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 14.0 | 9.4 | 14.0 | 11.7 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | errors_50 | passed | 28.2 | 28.2 | 28.2 | 28.2 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | errors_50 | passed | 8.5 | 7.9 | 8.5 | 8.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | errors_50 | passed | 12.7 | 11.4 | 12.7 | 12.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | errors_50 | passed | 106.6 | 106.2 | 106.6 | 106.4 | 2 | 45 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | errors_50 | passed | 36.4 | 32.8 | 36.4 | 34.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | errors_50 | passed | 75.4 | 75.3 | 75.4 | 75.3 | 2 | 33 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | errors_50 | passed | 22.2 | 21.3 | 22.2 | 21.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | errors_50 | passed | 4.8 | 4.8 | 4.8 | 4.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | errors_50 | passed | 5.5 | 5.5 | 5.5 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | errors_50 | passed | 40.4 | 38.9 | 40.4 | 39.7 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | errors_50 | passed | 419.9 | 410.4 | 419.9 | 415.2 | 2 | 149 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | errors_50 | passed | 11.4 | 11.0 | 11.4 | 11.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | errors_50 | passed | 32.5 | 29.3 | 32.5 | 30.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | errors_50 | passed | 36.2 | 36.1 | 36.2 | 36.2 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | errors_50 | passed | 69.9 | 66.4 | 69.9 | 68.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | errors_50 | passed | 37.7 | 37.1 | 37.7 | 37.4 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 21.4 | 12.7 | 21.4 | 17.1 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | errors_50 | passed | 16.5 | 16.0 | 16.5 | 16.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | errors_50 | passed | 200.4 | 199.8 | 200.4 | 200.1 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 45.5 | 45.4 | 45.5 | 45.5 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | errors_50 | passed | 31.2 | 14.0 | 31.2 | 22.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | errors_50 | passed | 6.9 | 5.8 | 6.9 | 6.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | errors_50 | passed | 6.9 | 4.0 | 6.9 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | errors_50 | passed | 8.3 | 8.3 | 8.3 | 8.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | errors_50 | passed | 9.3 | 9.2 | 9.3 | 9.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 191.7 | 179.8 | 191.7 | 185.7 | 2 | 41 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | errors_50 | passed | 15.2 | 14.5 | 15.2 | 14.8 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | errors_50 | passed | 38.2 | 36.9 | 38.2 | 37.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | errors_50 | passed | 19.5 | 19.3 | 19.5 | 19.4 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | errors_50 | passed | 93.7 | 93.4 | 93.7 | 93.5 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | errors_50 | passed | 120.3 | 120.3 | 120.3 | 120.3 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | errors_50 | passed | 208.3 | 207.8 | 208.3 | 208.1 | 2 | 92 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | errors_50 | passed | 33.5 | 27.3 | 33.5 | 30.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | errors_50 | passed | 18.2 | 18.2 | 18.2 | 18.2 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | errors_50 | passed | 56.9 | 56.7 | 56.9 | 56.8 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | errors_50 | passed | 10.1 | 10.1 | 10.1 | 10.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 47.9 | 47.4 | 47.9 | 47.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 21.6 | 21.5 | 21.6 | 21.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 13.2 | 12.9 | 13.2 | 13.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | errors_50 | passed | 85.9 | 80.9 | 85.9 | 83.4 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | errors_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 14.6 | 14.1 | 14.6 | 14.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | mixed_100 | passed | 8.4 | 8.0 | 8.4 | 8.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_100 | passed | 20.4 | 20.3 | 20.4 | 20.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | mixed_100 | passed | 30.1 | 16.6 | 30.1 | 23.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 15.4 | 14.3 | 15.4 | 14.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | mixed_100 | passed | 8.4 | 7.4 | 8.4 | 7.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 30.9 | 28.1 | 30.9 | 29.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | mixed_100 | passed | 11.3 | 11.3 | 11.3 | 11.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_100 | passed | 8.0 | 4.1 | 8.0 | 6.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_100 | passed | 11.4 | 11.4 | 11.4 | 11.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 107.4 | 107.2 | 107.4 | 107.3 | 2 | 47 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | mixed_100 | passed | 38.1 | 32.9 | 38.1 | 35.5 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 76.1 | 75.5 | 76.1 | 75.8 | 2 | 32 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_100 | passed | 22.2 | 20.9 | 22.2 | 21.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 6.2 | 5.4 | 6.2 | 5.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | 4.0 | 4.0 | 4.0 | 4.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 40.8 | 39.4 | 40.8 | 40.1 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 379.1 | 370.9 | 379.1 | 375.0 | 2 | 161 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | mixed_100 | passed | 12.6 | 11.0 | 12.6 | 11.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 35.5 | 34.2 | 35.5 | 34.8 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | mixed_100 | passed | 36.0 | 36.0 | 36.0 | 36.0 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_100 | passed | 79.0 | 69.0 | 79.0 | 74.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | mixed_100 | passed | 37.9 | 37.7 | 37.9 | 37.8 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 20.9 | 9.5 | 20.9 | 15.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_100 | passed | 16.3 | 16.2 | 16.3 | 16.3 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_100 | passed | 199.9 | 199.8 | 199.9 | 199.8 | 2 | 66 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 47.0 | 46.6 | 47.0 | 46.8 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | mixed_100 | passed | 33.7 | 32.4 | 33.7 | 33.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | mixed_100 | passed | 7.0 | 6.7 | 7.0 | 6.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 6.9 | 4.1 | 6.9 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | mixed_100 | passed | 8.4 | 8.3 | 8.4 | 8.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_100 | passed | 15.2 | 14.6 | 15.2 | 14.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 165.4 | 163.9 | 165.4 | 164.7 | 2 | 46 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 15.4 | 15.1 | 15.4 | 15.2 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | mixed_100 | passed | 37.9 | 37.2 | 37.9 | 37.6 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_100 | passed | 20.9 | 19.6 | 20.9 | 20.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_100 | passed | 93.5 | 92.0 | 93.5 | 92.7 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | mixed_100 | passed | 120.3 | 120.3 | 120.3 | 120.3 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_100 | passed | 210.8 | 209.1 | 210.8 | 209.9 | 2 | 96 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | mixed_100 | passed | 28.1 | 27.4 | 28.1 | 27.7 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 18.3 | 18.3 | 18.3 | 18.3 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | mixed_100 | passed | 58.1 | 56.9 | 58.1 | 57.5 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_100 | passed | 9.4 | 9.4 | 9.4 | 9.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 52.9 | 51.8 | 52.9 | 52.4 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 22.1 | 19.6 | 22.1 | 20.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 13.7 | 12.6 | 13.7 | 13.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_100 | passed | 86.4 | 82.0 | 86.4 | 84.2 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | mixed_1000 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 15.7 | 14.2 | 15.7 | 15.0 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 12.9 | 12.9 | 12.9 | 12.9 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | mixed_1000 | passed | 9.9 | 9.9 | 9.9 | 9.9 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | mixed_1000 | passed | 21.7 | 20.8 | 21.7 | 21.3 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | mixed_1000 | passed | 4.9 | 4.5 | 4.9 | 4.7 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C](languages/c.md) | mixed_1000 | passed | 4.3 | 3.8 | 4.3 | 4.0 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Civet](languages/civet.md) | mixed_1000 | passed | 30.5 | 28.0 | 30.5 | 29.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 30.6 | 28.3 | 30.6 | 29.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | mixed_1000 | passed | 8.4 | 8.4 | 8.4 | 8.4 | 2 | 17 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 32.4 | 28.6 | 32.4 | 30.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | mixed_1000 | passed | 11.9 | 10.7 | 11.9 | 11.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | mixed_1000 | passed | 8.3 | 8.3 | 8.3 | 8.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | mixed_1000 | passed | 14.8 | 14.8 | 14.8 | 14.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 106.9 | 106.5 | 106.9 | 106.7 | 2 | 52 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | mixed_1000 | passed | 44.0 | 40.4 | 44.0 | 42.2 | 2 | 11 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 75.5 | 74.7 | 75.5 | 75.1 | 2 | 36 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 24.0 | 24.0 | 24.0 | 24.0 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 4.4 | 4.3 | 4.4 | 4.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 3.8 | 3.8 | 3.8 | 3.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 47.5 | 45.7 | 47.5 | 46.6 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 366.6 | 352.2 | 366.6 | 359.4 | 2 | 192 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | mixed_1000 | passed | 14.4 | 14.3 | 14.4 | 14.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 37.3 | 27.3 | 37.3 | 32.3 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | mixed_1000 | passed | 36.3 | 35.7 | 36.3 | 36.0 | 2 | 18 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | mixed_1000 | passed | 59.3 | 47.3 | 59.3 | 53.3 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | mixed_1000 | passed | 8.7 | 8.1 | 8.7 | 8.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | mixed_1000 | passed | 47.3 | 43.7 | 47.3 | 45.5 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 32.5 | 32.5 | 32.5 | 32.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 17.6 | 17.5 | 17.6 | 17.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | mixed_1000 | passed | 200.1 | 199.6 | 200.1 | 199.9 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 54.6 | 54.1 | 54.6 | 54.3 | 2 | 12 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | mixed_1000 | passed | 32.4 | 23.8 | 32.4 | 28.1 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | mixed_1000 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Neko](languages/neko.md) | mixed_1000 | passed | 6.4 | 6.4 | 6.4 | 6.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | mixed_1000 | passed | 5.2 | 5.0 | 5.2 | 5.1 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Odin](languages/odin.md) | mixed_1000 | passed | 3.8 | 3.7 | 3.8 | 3.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 6.9 | 6.8 | 6.9 | 6.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11.1 | 11.0 | 11.1 | 11.0 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | mixed_1000 | passed | 16.2 | 16.2 | 16.2 | 16.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 176.8 | 176.6 | 176.8 | 176.7 | 2 | 131 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 16.9 | 16.9 | 16.9 | 16.9 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | mixed_1000 | passed | 46.1 | 46.0 | 46.1 | 46.1 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | mixed_1000 | passed | 21.8 | 21.6 | 21.8 | 21.7 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | mixed_1000 | passed | 93.1 | 93.0 | 93.1 | 93.0 | 2 | 36 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | mixed_1000 | passed | 120.4 | 120.4 | 120.4 | 120.4 | 2 | 24 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | mixed_1000 | passed | 217.4 | 217.1 | 217.4 | 217.2 | 2 | 146 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | mixed_1000 | passed | 34.2 | 34.2 | 34.2 | 34.2 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 18.8 | 18.4 | 18.8 | 18.6 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | mixed_1000 | passed | 3.9 | 3.9 | 3.9 | 3.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | mixed_1000 | passed | 64.9 | 63.6 | 64.9 | 64.2 | 2 | 19 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 10.3 | 10.0 | 10.3 | 10.2 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 50.9 | 50.3 | 50.9 | 50.6 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | mixed_1000 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 21.0 | 20.2 | 21.0 | 20.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 13.8 | 13.7 | 13.8 | 13.8 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | mixed_1000 | passed | 96.3 | 96.1 | 96.3 | 96.2 | 2 | 26 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | mixed_1000 | passed | 3.6 | 3.5 | 3.6 | 3.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ada](languages/ada.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 14.9 | 14.3 | 14.9 | 14.6 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 13.2 | 12.7 | 13.2 | 13.0 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | nested_100 | passed | 9.9 | 7.9 | 9.9 | 8.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | nested_100 | passed | 21.6 | 15.9 | 21.6 | 18.8 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | nested_100 | passed | 31.6 | 10.9 | 31.6 | 21.2 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | nested_100 | passed | 15.8 | 14.4 | 15.8 | 15.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | nested_100 | passed | 8.6 | 8.4 | 8.6 | 8.5 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 34.9 | 32.7 | 34.9 | 33.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | nested_100 | passed | 11.1 | 11.1 | 11.1 | 11.1 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | nested_100 | passed | 8.0 | 7.9 | 8.0 | 8.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | nested_100 | passed | 12.7 | 11.4 | 12.7 | 12.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | nested_100 | passed | 107.1 | 105.7 | 107.1 | 106.4 | 2 | 50 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | nested_100 | passed | 41.1 | 36.6 | 41.1 | 38.9 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | nested_100 | passed | 76.1 | 74.9 | 76.1 | 75.5 | 2 | 33 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | nested_100 | passed | 21.1 | 19.9 | 21.1 | 20.5 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | nested_100 | passed | 5.5 | 5.2 | 5.5 | 5.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | nested_100 | passed | 43.2 | 38.3 | 43.2 | 40.7 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | nested_100 | passed | 6.1 | 6.1 | 6.1 | 6.1 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | nested_100 | passed | 411.1 | 373.7 | 411.1 | 392.4 | 2 | 162 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | nested_100 | passed | 12.3 | 11.6 | 12.3 | 11.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | nested_100 | passed | 36.1 | 35.1 | 36.1 | 35.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | nested_100 | passed | 36.2 | 35.9 | 36.2 | 36.0 | 2 | 14 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | nested_100 | passed | 74.0 | 46.5 | 74.0 | 60.3 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | nested_100 | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Java](languages/java.md) | nested_100 | passed | 39.9 | 39.2 | 39.9 | 39.5 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 35.1 | 21.2 | 35.1 | 28.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | nested_100 | passed | 16.3 | 15.7 | 16.3 | 16.0 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | nested_100 | passed | 201.1 | 200.9 | 201.1 | 201.0 | 2 | 68 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 48.4 | 48.3 | 48.4 | 48.4 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | nested_100 | passed | 28.1 | 27.6 | 28.1 | 27.8 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | nested_100 | passed | 6.5 | 6.5 | 6.5 | 6.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | nested_100 | passed | 6.8 | 6.7 | 6.8 | 6.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | nested_100 | passed | 8.3 | 8.3 | 8.3 | 8.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | nested_100 | passed | 13.6 | 10.9 | 13.6 | 12.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 198.2 | 162.6 | 198.2 | 180.4 | 2 | 58 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | nested_100 | passed | 15.6 | 15.5 | 15.6 | 15.6 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | nested_100 | passed | 39.4 | 36.8 | 39.4 | 38.1 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | nested_100 | passed | 19.3 | 19.2 | 19.3 | 19.2 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | nested_100 | passed | 92.9 | 92.4 | 92.9 | 92.6 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | nested_100 | passed | 121.4 | 120.3 | 121.4 | 120.8 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | nested_100 | passed | 212.4 | 211.9 | 212.4 | 212.2 | 2 | 99 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | nested_100 | passed | 28.0 | 27.7 | 28.0 | 27.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | nested_100 | passed | 18.5 | 18.1 | 18.5 | 18.3 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | nested_100 | passed | 4.0 | 4.0 | 4.0 | 4.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | nested_100 | passed | 61.1 | 58.4 | 61.1 | 59.7 | 2 | 17 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | nested_100 | passed | 9.5 | 8.4 | 9.5 | 9.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 52.0 | 48.8 | 52.0 | 50.4 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 21.3 | 21.2 | 21.3 | 21.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 13.8 | 13.4 | 13.8 | 13.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | nested_100 | passed | 87.6 | 86.3 | 87.6 | 86.9 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | nested_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 9.8 | 8.7 | 9.8 | 9.3 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 12.7 | 12.6 | 12.7 | 12.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | precision_50 | passed | 7.8 | 7.7 | 7.8 | 7.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | precision_50 | passed | 21.6 | 20.6 | 21.6 | 21.1 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | precision_50 | passed | 27.7 | 25.5 | 27.7 | 26.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | precision_50 | passed | 15.1 | 14.9 | 15.1 | 15.0 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | precision_50 | passed | 8.6 | 8.5 | 8.6 | 8.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 34.0 | 30.3 | 34.0 | 32.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | precision_50 | passed | 11.3 | 11.3 | 11.3 | 11.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | precision_50 | passed | 11.4 | 11.4 | 11.4 | 11.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | precision_50 | passed | 106.9 | 106.1 | 106.9 | 106.5 | 2 | 47 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | precision_50 | passed | 33.0 | 32.5 | 33.0 | 32.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | precision_50 | passed | 76.4 | 75.5 | 76.4 | 76.0 | 2 | 32 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | precision_50 | passed | 21.1 | 19.8 | 21.1 | 20.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | precision_50 | passed | 5.5 | 5.5 | 5.5 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | precision_50 | passed | 40.7 | 40.7 | 40.7 | 40.7 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Groovy](languages/groovy.md) | precision_50 | passed | 410.8 | 378.2 | 410.8 | 394.5 | 2 | 149 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | precision_50 | passed | 10.1 | 7.8 | 10.1 | 8.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | precision_50 | passed | 35.0 | 19.9 | 35.0 | 27.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | precision_50 | passed | 36.2 | 36.1 | 36.2 | 36.1 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | precision_50 | passed | 58.4 | 57.3 | 58.4 | 57.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | precision_50 | passed | 37.7 | 37.6 | 37.7 | 37.7 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 34.7 | 34.6 | 34.7 | 34.6 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | precision_50 | passed | 14.9 | 11.7 | 14.9 | 13.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | precision_50 | passed | 200.3 | 199.3 | 200.3 | 199.8 | 2 | 66 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 46.6 | 46.5 | 46.6 | 46.6 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | precision_50 | passed | 33.3 | 31.0 | 33.3 | 32.1 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | precision_50 | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Perl](languages/perl.md) | precision_50 | passed | 9.2 | 8.3 | 9.2 | 8.8 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | precision_50 | passed | 9.2 | 9.2 | 9.2 | 9.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 165.3 | 159.0 | 165.3 | 162.1 | 2 | 35 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | precision_50 | passed | 16.9 | 14.5 | 16.9 | 15.7 | 2 | 9 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | precision_50 | passed | 38.4 | 37.8 | 38.4 | 38.1 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | precision_50 | passed | 19.6 | 18.3 | 19.6 | 18.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | precision_50 | passed | 91.9 | 91.9 | 91.9 | 91.9 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | precision_50 | passed | 121.4 | 120.3 | 121.4 | 120.9 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | precision_50 | passed | 209.2 | 207.6 | 209.2 | 208.4 | 2 | 91 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | precision_50 | passed | 26.6 | 16.6 | 26.6 | 21.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | precision_50 | passed | 18.5 | 18.4 | 18.5 | 18.4 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | precision_50 | passed | 58.2 | 56.8 | 58.2 | 57.5 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | precision_50 | passed | 9.4 | 9.4 | 9.4 | 9.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 52.3 | 51.7 | 52.3 | 52.0 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | precision_50 | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 21.3 | 19.4 | 21.3 | 20.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 12.6 | 8.1 | 12.6 | 10.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | precision_50 | passed | 86.3 | 81.1 | 86.3 | 83.7 | 2 | 23 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | precision_50 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 15.6 | 14.1 | 15.6 | 14.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | single | passed | 13.2 | 9.9 | 13.2 | 11.5 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | single | passed | 8.5 | 7.9 | 8.5 | 8.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | single | passed | 19.1 | 18.5 | 19.1 | 18.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | single | passed | 32.5 | 26.4 | 32.5 | 29.5 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | single | passed | 16.7 | 14.6 | 16.7 | 15.6 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | single | passed | 7.4 | 7.3 | 7.4 | 7.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 15.0 | 9.5 | 15.0 | 12.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | single | passed | 11.3 | 11.2 | 11.3 | 11.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Dart](languages/dart.md) | single | passed | 12.1 | 10.3 | 12.1 | 11.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | single | passed | 108.3 | 108.2 | 108.3 | 108.3 | 2 | 43 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | single | passed | 33.1 | 32.9 | 33.1 | 33.0 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | single | passed | 75.2 | 74.7 | 75.2 | 75.0 | 2 | 33 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | single | passed | 24.1 | 23.4 | 24.1 | 23.8 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | single | passed | 5.5 | 5.5 | 5.5 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | single | passed | 39.1 | 38.9 | 39.1 | 39.0 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | single | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | single | passed | 394.5 | 375.8 | 394.5 | 385.2 | 2 | 148 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | single | passed | 11.1 | 10.0 | 11.1 | 10.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | single | passed | 34.6 | 17.0 | 34.6 | 25.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | single | passed | 36.1 | 35.9 | 36.1 | 36.0 | 2 | 18 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | single | passed | 62.5 | 47.3 | 62.5 | 54.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | single | passed | 35.1 | 34.7 | 35.1 | 34.9 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | single | passed | 19.6 | 12.9 | 19.6 | 16.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | single | passed | 13.8 | 13.0 | 13.8 | 13.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | single | passed | 201.3 | 201.3 | 201.3 | 201.3 | 2 | 67 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | single | passed | 45.3 | 45.3 | 45.3 | 45.3 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | single | passed | 16.5 | 9.2 | 16.5 | 12.9 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Neko](languages/neko.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Nim](languages/nim.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Pascal](languages/pascal.md) | single | passed | 6.9 | 2.0 | 6.9 | 4.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | single | passed | 8.3 | 7.9 | 8.3 | 8.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | single | passed | 9.3 | 9.2 | 9.3 | 9.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | single | passed | 78.5 | 77.6 | 78.5 | 78.0 | 2 | 25 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | single | passed | 15.7 | 15.6 | 15.7 | 15.6 | 2 | 10 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | single | passed | 35.7 | 35.7 | 35.7 | 35.7 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | single | passed | 20.7 | 20.5 | 20.7 | 20.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | single | passed | 91.8 | 91.6 | 91.8 | 91.7 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | single | passed | 121.4 | 120.3 | 121.4 | 120.9 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | single | passed | 205.3 | 204.3 | 205.3 | 204.8 | 2 | 85 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | single | passed | 26.5 | 22.3 | 26.5 | 24.4 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | single | passed | 18.3 | 18.3 | 18.3 | 18.3 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | single | passed | 3.9 | 3.9 | 3.9 | 3.9 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Scala](languages/scala.md) | single | passed | 56.9 | 56.7 | 56.9 | 56.8 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | single | passed | 9.4 | 8.3 | 9.4 | 8.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | single | passed | 50.6 | 41.2 | 50.6 | 45.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | single | passed | 21.4 | 19.5 | 21.4 | 20.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | single | passed | 13.2 | 7.9 | 13.2 | 10.6 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | single | passed | 86.0 | 85.9 | 86.0 | 86.0 | 2 | 21 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | single | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Ada](languages/ada.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 14.6 | 14.1 | 14.6 | 14.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 12.7 | 12.7 | 12.7 | 12.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [AWK](languages/awk.md) | trig_100 | passed | 8.5 | 7.8 | 8.5 | 8.1 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C#](languages/csharp.md) | trig_100 | passed | 20.1 | 19.2 | 20.1 | 19.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [C++](languages/cpp.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [C](languages/c.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Civet](languages/civet.md) | trig_100 | passed | 26.5 | 26.2 | 26.5 | 26.4 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Clojure](languages/clojure.md) | trig_100 | passed | 15.8 | 14.7 | 15.8 | 15.2 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [COBOL](languages/cobol.md) | trig_100 | passed | 8.4 | 8.4 | 8.4 | 8.4 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 35.1 | 28.5 | 35.1 | 31.8 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Crystal](languages/crystal.md) | trig_100 | passed | 11.4 | 11.2 | 11.4 | 11.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [D](languages/d.md) | trig_100 | passed | 5.6 | 5.6 | 5.6 | 5.6 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Dart](languages/dart.md) | trig_100 | passed | 11.4 | 11.4 | 11.4 | 11.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elixir](languages/elixir.md) | trig_100 | passed | 106.8 | 106.4 | 106.8 | 106.6 | 2 | 47 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Elm](languages/elm.md) | trig_100 | passed | 37.9 | 32.9 | 37.9 | 35.4 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Erlang](languages/erlang.md) | trig_100 | passed | 75.7 | 74.9 | 75.7 | 75.3 | 2 | 33 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [F#](languages/fsharp.md) | trig_100 | passed | 24.3 | 21.1 | 24.3 | 22.7 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Fennel](languages/fennel.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Fortran](languages/fortran.md) | trig_100 | passed | 5.5 | 5.5 | 5.5 | 5.5 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Gleam](languages/gleam.md) | trig_100 | passed | 39.0 | 38.6 | 39.0 | 38.8 | 2 | 7 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Go](languages/go.md) | trig_100 | passed | 6.0 | 6.0 | 6.0 | 6.0 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Groovy](languages/groovy.md) | trig_100 | passed | 408.1 | 355.5 | 408.1 | 381.8 | 2 | 153 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haskell](languages/haskell.md) | trig_100 | passed | 10.9 | 10.9 | 10.9 | 10.9 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Haxe](languages/haxe.md) | trig_100 | passed | 34.8 | 34.6 | 34.8 | 34.7 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Hy](languages/hy.md) | trig_100 | passed | 36.2 | 35.7 | 36.2 | 36.0 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [J](languages/j.md) | trig_100 | passed | 69.5 | 44.8 | 69.5 | 57.1 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Janet](languages/janet.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Java](languages/java.md) | trig_100 | passed | 38.1 | 37.7 | 38.1 | 37.9 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 35.2 | 23.0 | 35.2 | 29.1 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [JScript](languages/jscript.md) | trig_100 | passed | 16.4 | 14.8 | 16.4 | 15.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Julia](languages/julia.md) | trig_100 | passed | 201.1 | 201.1 | 201.1 | 201.1 | 2 | 66 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 45.6 | 45.4 | 45.6 | 45.5 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [LiveScript](languages/livescript.md) | trig_100 | passed | 34.1 | 22.5 | 34.1 | 28.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Lua](languages/lua.md) | trig_100 | passed | 4.8 | 4.8 | 4.8 | 4.8 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Neko](languages/neko.md) | trig_100 | passed | 6.8 | 6.7 | 6.8 | 6.8 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Nim](languages/nim.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Odin](languages/odin.md) | trig_100 | passed | 4.3 | 4.3 | 4.3 | 4.3 | 1 | 1 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Pascal](languages/pascal.md) | trig_100 | passed | 6.9 | 2.4 | 6.9 | 4.7 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Perl](languages/perl.md) | trig_100 | passed | 8.3 | 8.2 | 8.3 | 8.3 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PHP](languages/php.md) | trig_100 | passed | 14.6 | 14.6 | 14.6 | 14.6 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 192.5 | 172.7 | 192.5 | 182.6 | 2 | 43 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Prolog](languages/prolog.md) | trig_100 | passed | 16.9 | 14.5 | 16.9 | 15.7 | 2 | 8 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [PureScript](languages/purescript.md) | trig_100 | passed | 38.5 | 37.1 | 38.5 | 37.8 | 2 | 6 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Python](languages/python.md) | trig_100 | passed | 19.3 | 18.7 | 19.3 | 19.0 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [R](languages/r.md) | trig_100 | passed | 93.0 | 92.2 | 93.0 | 92.6 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Racket](languages/racket.md) | trig_100 | passed | 120.3 | 120.3 | 120.3 | 120.3 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Raku](languages/raku.md) | trig_100 | passed | 209.7 | 208.3 | 209.7 | 209.0 | 2 | 95 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [ReScript](languages/rescript.md) | trig_100 | passed | 35.9 | 26.7 | 35.9 | 31.3 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Ruby](languages/ruby.md) | trig_100 | passed | 18.4 | 18.3 | 18.4 | 18.4 | 2 | 16 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Rust](languages/rust.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [Scala](languages/scala.md) | trig_100 | passed | 57.0 | 56.5 | 57.0 | 56.7 | 2 | 15 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Tcl](languages/tcl.md) | trig_100 | passed | 9.4 | 9.4 | 9.4 | 9.4 | 2 | 2 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 52.9 | 47.3 | 52.9 | 50.1 | 2 | 5 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [V](languages/v.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 21.2 | 19.2 | 21.2 | 20.2 | 2 | 4 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 13.7 | 8.7 | 13.7 | 11.2 | 2 | 3 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Wren](languages/wren.md) | trig_100 | passed | 83.6 | 83.6 | 83.6 | 83.6 | 2 | 22 | psutil process-tree RSS (~5 ms polling); peak is max across repeats |
| [Zig](languages/zig.md) | trig_100 | passed | — | — | — | — | 0 | 0 | process exited before RSS could be sampled |

## Source and artifact size

| Language | Source size | Source LOC | Artifact size | Artifact / reason |
| --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | 24.5 KiB | 734 | 2.1 MiB | calc.exe |
| [AutoHotkey](languages/autohotkey.md) | 18.6 KiB | 719 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [AutoIt](languages/autoit.md) | 15.0 KiB | 636 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [AWK](languages/awk.md) | 13.7 KiB | 449 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [C#](languages/csharp.md) | 21.1 KiB | 629 | 14.5 KiB | out/calc.dll |
| [C++](languages/cpp.md) | 18.2 KiB | 543 | 128.5 KiB | calc.exe |
| [C](languages/c.md) | 16.8 KiB | 578 | 78.0 KiB | calc.exe |
| [Civet](languages/civet.md) | 12.4 KiB | 485 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Clojure](languages/clojure.md) | 14.0 KiB | 367 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [COBOL](languages/cobol.md) | 45.6 KiB | 1,221 | 1.8 MiB | libdb-18.1.dll |
| [CoffeeScript](languages/coffeescript.md) | 10.2 KiB | 356 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Crystal](languages/crystal.md) | 11.5 KiB | 448 | 1.1 MiB | calc.exe |
| [D](languages/d.md) | 16.2 KiB | 609 | 548.5 KiB | calc.exe |
| [Dart](languages/dart.md) | 17.0 KiB | 559 | 6.1 MiB | calc.exe |
| [Elixir](languages/elixir.md) | 20.4 KiB | 554 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Elm](languages/elm.md) | 25.8 KiB | 802 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Erlang](languages/erlang.md) | 18.4 KiB | 561 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [F#](languages/fsharp.md) | 14.9 KiB | 443 | 3.2 MiB | out/FSharp.Core.dll |
| [Fennel](languages/fennel.md) | 315.1 KiB | 7,611 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Fortran](languages/fortran.md) | 25.0 KiB | 827 | 89.6 KiB | calc.exe |
| [FreeBASIC](languages/freebasic.md) | 24.5 KiB | 807 | 79.5 KiB | calc.exe |
| [Gleam](languages/gleam.md) | 27.8 KiB | 948 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Go](languages/go.md) | 12.4 KiB | 570 | 2.6 MiB | calc.exe |
| [Groovy](languages/groovy.md) | 21.7 KiB | 616 | — | no compiled artifact found (interpreted implementation or build produced no artifact) |
| [Haskell](languages/haskell.md) | 11.3 KiB | 298 | 11.3 MiB | calc.exe |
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
| [Nim](languages/nim.md) | 12.8 KiB | 431 | 368.7 KiB | calc.exe |
| [Odin](languages/odin.md) | 13.5 KiB | 689 | 413.0 KiB | calc.exe |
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

_No rows._

## Notes

- Memory includes interpreter/runtime overhead and any child process spawned by the run command (for example the `py` launcher's child Python process).
- `memory_limit_mb` is `null` in `runtimes/policy.json`: memory is monitored, not capped.
