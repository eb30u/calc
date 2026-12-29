# Accuracy Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Benchmark verification:** every benchmark workload output is compared to the high-precision reference with tolerance `1e-9` (`abs(actual - expected) <= 1e-9 * max(1, abs(expected))`); error cases must print exactly `Error: <kind>`. Stdin mode must exit 0 and print one line per expression. Every sequential repeat is verified; per-workload details come from the best repeat and aggregate counts sum all repeats.
- **Numeric error statistics:** for each finite parsed numeric output, `abs_error = |actual - expected|`, `rel_error = abs_error / |expected|` when `|expected| >= 1e-12` (otherwise `abs_error`, a near-zero guard), and `rmse = sqrt(mean(abs_error^2))`. The language summary shows the maximum across workloads.
- A language with wrong benchmark outputs gets overall status `failed` and is excluded from latency/throughput rankings.
- **Shared tests pass rate** comes from `benchmarks/results/correctness.json` (the shared test vectors + optional randomized tests).

## Verified benchmark accuracy ranking

| Rank | Language | Status | Workload outputs verified | Pass rate | Cold single | Warm single | Shared tests pass rate | Max abs error | Max rel error | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Ada](languages/ada.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 2 | [AutoHotkey](languages/autohotkey.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 3 | [AutoIt](languages/autoit.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 4 | [AWK](languages/awk.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 5 | [C](languages/c.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 6 | [C#](languages/csharp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 7 | [C++](languages/cpp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 8 | [Civet](languages/civet.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 9 | [Clojure](languages/clojure.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 10 | [COBOL](languages/cobol.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.70530256582e-13 | 5.98943079061e-15 |  |
| 11 | [CoffeeScript](languages/coffeescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 12 | [Crystal](languages/crystal.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 13 | [D](languages/d.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 14 | [Dart](languages/dart.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 15 | [Elixir](languages/elixir.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 16 | [Elm](languages/elm.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.98951966013e-13 | 9.02071241352e-15 |  |
| 17 | [Erlang](languages/erlang.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 18 | [F#](languages/fsharp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 19 | [Fennel](languages/fennel.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 20 | [Fortran](languages/fortran.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 21 | [FreeBASIC](languages/freebasic.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.13686837722e-13 | 9.02071241352e-15 |  |
| 22 | [Gleam](languages/gleam.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 23 | [Go](languages/go.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 24 | [Groovy](languages/groovy.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 25 | [Haskell](languages/haskell.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 26 | [Haxe](languages/haxe.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 27 | [Hy](languages/hy.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 28 | [J](languages/j.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 1.09289400395e-14 |  |
| 29 | [Janet](languages/janet.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 30 | [Java](languages/java.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 31 | [JavaScript](languages/javascript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 32 | [JScript](languages/jscript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 33 | [Julia](languages/julia.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 34 | [Kotlin](languages/kotlin.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 35 | [LiveScript](languages/livescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 36 | [Lua](languages/lua.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 37 | [Neko](languages/neko.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 38 | [Nim](languages/nim.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 39 | [Odin](languages/odin.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 40 | [Pascal](languages/pascal.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 41 | [Perl](languages/perl.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 42 | [PHP](languages/php.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 43 | [PowerShell](languages/powershell.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 44 | [Prolog](languages/prolog.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 45 | [PureScript](languages/purescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 46 | [Python](languages/python.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 47 | [R](languages/r.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 48 | [Racket](languages/racket.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 49 | [Raku](languages/raku.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.70530256582e-13 | 9.02071241352e-15 |  |
| 50 | [ReScript](languages/rescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 51 | [Ruby](languages/ruby.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 52 | [Rust](languages/rust.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 53 | [Scala](languages/scala.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 54 | [Tcl](languages/tcl.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 55 | [TypeScript](languages/typescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 56 | [V](languages/v.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 57 | [VB.NET](languages/vbnet.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 58 | [VBScript](languages/vbscript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 59 | [Wren](languages/wren.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 3.72324393538e-12 | 4.51833692412e-14 |  |
| 60 | [Zig](languages/zig.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |

## Languages not ranked (failed or unverified)

_No rows._

## Workload numeric error statistics

| Language | Workload | Status | Verified | Total | Numeric cases | Error cases | Numeric compared | Max abs error | Max rel error | Mean abs error | Mean rel error | RMSE | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Ada](languages/ada.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.84217094304e-13 | 3.71068841692e-15 | 7.2136741025e-15 | 5.17925680886e-16 | 3.08294965881e-14 | 2/2 |
| [Ada](languages/ada.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 3.12638803734e-13 | 8.67376193608e-15 | 3.99005200349e-15 | 4.05469325778e-16 | 1.42439416502e-14 | 2/2 |
| [Ada](languages/ada.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.54747350886e-13 | 4.44870120262e-15 | 9.25960697007e-15 | 7.16472614649e-16 | 4.72079341098e-14 | 2/2 |
| [Ada](languages/ada.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 5.10702591328e-15 | 3.61121265497e-15 | 8.34675752993e-16 | 4.9975784839e-16 | 1.75050053493e-15 | 2/2 |
| [Ada](languages/ada.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Ada](languages/ada.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.26325641456e-14 | 2.41194357536e-15 | 2.29021554325e-15 | 6.33603474066e-16 | 6.68248909662e-15 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.05386876582e-16 | 3.600359728e-17 | 5.82065325547e-15 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.46331269784e-16 | 3.4563723678e-17 | 1.82917778399e-15 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.17221393913e-16 | 2.01601559957e-16 | 7.68977776784e-16 | 2/2 |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.15378883803e-16 | 3.8978741518e-17 | 5.8213414424e-15 | 2/2 |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.44999002155e-16 | 3.91174571599e-17 | 1.65814868282e-15 | 2/2 |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [AutoIt](languages/autoit.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.92716559587e-16 | 2.08207352577e-16 | 8.53602906803e-16 | 2/2 |
| [AWK](languages/awk.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [AWK](languages/awk.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 1.19959597811e-15 | 4.10037448622e-17 | 6.47811329466e-15 | 2/2 |
| [AWK](languages/awk.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.4522104676e-16 | 3.9365752579e-17 | 1.65817284172e-15 | 2/2 |
| [AWK](languages/awk.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [AWK](languages/awk.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.01201618557e-17 | 1.12659833553e-15 | 2/2 |
| [AWK](languages/awk.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [AWK](languages/awk.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.7763568394e-15 | 2.11877655631e-15 | 2.30544070208e-16 | 2.16008137742e-16 | 4.73300604472e-16 | 2/2 |
| [C#](languages/csharp.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C#](languages/csharp.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [C#](languages/csharp.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.59149141548e-16 | 2.50796703777e-17 | 1.88380298839e-15 | 2/2 |
| [C#](languages/csharp.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [C#](languages/csharp.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [C#](languages/csharp.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C#](languages/csharp.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8244699661e-16 | 1.82268748042e-16 | 8.4658423123e-16 | 2/2 |
| [C++](languages/cpp.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C++](languages/cpp.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [C++](languages/cpp.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [C++](languages/cpp.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [C++](languages/cpp.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [C++](languages/cpp.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C++](languages/cpp.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [C](languages/c.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C](languages/c.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [C](languages/c.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [C](languages/c.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [C](languages/c.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [C](languages/c.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C](languages/c.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [Civet](languages/civet.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Civet](languages/civet.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Civet](languages/civet.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [Civet](languages/civet.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Civet](languages/civet.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Civet](languages/civet.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Civet](languages/civet.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [Clojure](languages/clojure.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.0552565446e-16 | 2.9458963303e-17 | 5.82065342091e-15 | 2/2 |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.41302306427e-16 | 2.40254560897e-17 | 1.82808106456e-15 | 2/2 |
| [Clojure](languages/clojure.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Clojure](languages/clojure.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Clojure](languages/clojure.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Clojure](languages/clojure.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.18331616938e-16 | 1.88484134841e-16 | 7.71957406969e-16 | 2/2 |
| [COBOL](languages/cobol.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [COBOL](languages/cobol.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.70530256582e-13 | 1.44328993201e-15 | 3.01064728703e-15 | 1.13204429898e-16 | 1.75273074591e-14 | 2/2 |
| [COBOL](languages/cobol.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 1.70530256582e-13 | 1.44328993201e-15 | 2.03289535262e-15 | 9.65665642738e-17 | 1.08739403582e-14 | 2/2 |
| [COBOL](languages/cobol.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.13686837722e-13 | 9.96379606644e-16 | 9.58065224377e-15 | 2.32270481998e-16 | 2.86423963984e-14 | 2/2 |
| [COBOL](languages/cobol.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 1.11022280258e-15 | 2.66796797234e-16 | 1.24320579868e-16 | 1.03385204851e-15 | 2/2 |
| [COBOL](languages/cobol.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [COBOL](languages/cobol.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 5.98943079061e-15 | 6.18011905803e-16 | 4.22563993746e-16 | 1.39312422933e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [Crystal](languages/crystal.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Crystal](languages/crystal.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Crystal](languages/crystal.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [Crystal](languages/crystal.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Crystal](languages/crystal.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Crystal](languages/crystal.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Crystal](languages/crystal.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [D](languages/d.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [D](languages/d.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [D](languages/d.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.25093042179e-16 | 2.59491596474e-17 | 1.63414702056e-15 | 2/2 |
| [D](languages/d.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.16907827705e-15 | 5.67758339134e-17 | 1.83387975535e-14 | 2/2 |
| [D](languages/d.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.4408920985e-16 | 2.22044604925e-16 | 4.41969594603e-17 | 5.33487194409e-17 | 9.75270569464e-17 | 2/2 |
| [D](languages/d.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [D](languages/d.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.32764111804e-16 | 1.88567739952e-16 | 7.89247663382e-16 | 2/2 |
| [Dart](languages/dart.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Dart](languages/dart.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.0982776868e-16 | 3.75491582229e-17 | 5.82082266288e-15 | 2/2 |
| [Dart](languages/dart.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.51438295698e-16 | 3.65380715184e-17 | 1.82978415032e-15 | 2/2 |
| [Dart](languages/dart.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Dart](languages/dart.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Dart](languages/dart.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Dart](languages/dart.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.16111170888e-16 | 2.00292915854e-16 | 7.68897627562e-16 | 2/2 |
| [Elixir](languages/elixir.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.0982776868e-16 | 3.58630881164e-17 | 5.8211614629e-15 | 2/2 |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.51216251093e-16 | 3.50316933077e-17 | 1.8303835817e-15 | 2/2 |
| [Elixir](languages/elixir.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Elixir](languages/elixir.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Elixir](languages/elixir.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Elixir](languages/elixir.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13890724839e-16 | 1.96218836013e-16 | 7.6873730405e-16 | 2/2 |
| [Elm](languages/elm.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Elm](languages/elm.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 8.97615315409e-16 | 4.056896717e-17 | 5.81320504372e-15 | 2/2 |
| [Elm](languages/elm.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 4.18745566565e-16 | 4.10913790224e-17 | 2.05993204333e-15 | 2/2 |
| [Elm](languages/elm.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.98951966013e-13 | 8.72596342162e-16 | 5.97430091509e-15 | 7.91467664126e-17 | 2.48113683906e-14 | 2/2 |
| [Elm](languages/elm.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Elm](languages/elm.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Elm](languages/elm.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 3.03818789834e-16 | 2.0733635224e-16 | 8.65362631039e-16 | 2/2 |
| [Erlang](languages/erlang.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.46270554463e-16 | 2.49958450163e-17 | 1.82936275574e-15 | 2/2 |
| [Erlang](languages/erlang.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Erlang](languages/erlang.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Erlang](languages/erlang.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Erlang](languages/erlang.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [F#](languages/fsharp.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [F#](languages/fsharp.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.59149141548e-16 | 2.50796703777e-17 | 1.88380298839e-15 | 2/2 |
| [F#](languages/fsharp.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [F#](languages/fsharp.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [F#](languages/fsharp.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [F#](languages/fsharp.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8244699661e-16 | 1.82268748042e-16 | 8.4658423123e-16 | 2/2 |
| [Fennel](languages/fennel.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Fennel](languages/fennel.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.00945984483e-16 | 3.41951706075e-17 | 5.82048384313e-15 | 2/2 |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.42223444593e-16 | 3.32761177513e-17 | 1.82829819561e-15 | 2/2 |
| [Fennel](languages/fennel.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Fennel](languages/fennel.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Fennel](languages/fennel.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Fennel](languages/fennel.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.1167027879e-16 | 1.971191946e-16 | 7.6825613277e-16 | 2/2 |
| [Fortran](languages/fortran.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.46270554463e-16 | 2.49958450163e-17 | 1.82936275574e-15 | 2/2 |
| [Fortran](languages/fortran.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Fortran](languages/fortran.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Fortran](languages/fortran.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Fortran](languages/fortran.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 6.955479802e-16 | 5.38180611187e-16 | 5.98654003165e-17 | 1.59116931883e-15 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 1.42108547152e-14 | 9.02071241352e-15 | 4.85164650925e-16 | 6.10206477034e-17 | 1.58839155077e-15 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.13686837722e-13 | 8.28966525053e-16 | 4.89547638538e-15 | 1.11237592176e-16 | 2.01971967413e-14 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 3.88578058619e-16 | 2.09065078617e-16 | 6.85979449328e-17 | 1.01289472391e-15 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 4.30314421249e-16 | 2.27178293534e-16 | 1.22818076074e-15 | 2/2 |
| [Gleam](languages/gleam.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [Gleam](languages/gleam.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Gleam](languages/gleam.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Gleam](languages/gleam.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Gleam](languages/gleam.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [Go](languages/go.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Go](languages/go.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 1.18530185667e-15 | 2.87370690498e-17 | 6.47736183045e-15 | 2/2 |
| [Go](languages/go.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.64866790125e-16 | 2.66125116869e-17 | 1.9311167374e-15 | 2/2 |
| [Go](languages/go.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.16687517824e-15 | 5.93497863786e-17 | 1.85576858949e-14 | 2/2 |
| [Go](languages/go.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.56792697572e-17 | 1.12637949713e-15 | 2/2 |
| [Go](languages/go.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Go](languages/go.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.7763568394e-15 | 2.11877655631e-15 | 1.42281339751e-16 | 1.72932142213e-16 | 3.29048288638e-16 | 2/2 |
| [Groovy](languages/groovy.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.02056207508e-16 | 3.57652630662e-17 | 5.82049443155e-15 | 2/2 |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.42001399988e-16 | 3.37492013853e-17 | 1.82813638616e-15 | 2/2 |
| [Groovy](languages/groovy.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Groovy](languages/groovy.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Groovy](languages/groovy.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Groovy](languages/groovy.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13890724839e-16 | 2.01080295345e-16 | 7.7129848124e-16 | 2/2 |
| [Haskell](languages/haskell.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Haskell](languages/haskell.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.14407438657e-16 | 3.08640150823e-17 | 5.82133102094e-15 | 2/2 |
| [Haskell](languages/haskell.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.60065067455e-16 | 2.89454573711e-17 | 1.89521459155e-15 | 2/2 |
| [Haskell](languages/haskell.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 8.28966525053e-16 | 4.3067459321e-15 | 5.6585987577e-17 | 1.92520323642e-14 | 2/2 |
| [Haskell](languages/haskell.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [Haskell](languages/haskell.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Haskell](languages/haskell.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.84111926693e-16 | 1.87790865063e-16 | 8.46820675157e-16 | 2/2 |
| [Haxe](languages/haxe.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [Haxe](languages/haxe.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Haxe](languages/haxe.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Haxe](languages/haxe.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Haxe](languages/haxe.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [Hy](languages/hy.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Hy](languages/hy.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Hy](languages/hy.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [Hy](languages/hy.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Hy](languages/hy.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Hy](languages/hy.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Hy](languages/hy.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [J](languages/j.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [J](languages/j.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 3.84592537277e-16 | 1.77372005972e-15 | 4.19144804024e-17 | 7.6240662199e-15 | 2/2 |
| [J](languages/j.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 5.68434188608e-14 | 1.09289400395e-14 | 1.45540764219e-15 | 4.56500777589e-17 | 7.64804632999e-15 | 2/2 |
| [J](languages/j.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02587685411e-15 | 5.92743300925e-17 | 1.82836104052e-14 | 2/2 |
| [J](languages/j.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.52919009426e-16 | 4.86398644895e-17 | 1.12812901571e-15 | 2/2 |
| [J](languages/j.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [J](languages/j.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.63850760947e-16 | 1.95602210281e-16 | 8.68490588275e-16 | 2/2 |
| [Janet](languages/janet.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Janet](languages/janet.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Janet](languages/janet.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [Janet](languages/janet.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Janet](languages/janet.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Janet](languages/janet.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Janet](languages/janet.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [Java](languages/java.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Java](languages/java.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.02056207508e-16 | 3.57652630662e-17 | 5.82049443155e-15 | 2/2 |
| [Java](languages/java.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.42001399988e-16 | 3.37492013853e-17 | 1.82813638616e-15 | 2/2 |
| [Java](languages/java.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Java](languages/java.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Java](languages/java.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Java](languages/java.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13890724839e-16 | 2.01080295345e-16 | 7.7129848124e-16 | 2/2 |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [JavaScript](languages/javascript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [JScript](languages/jscript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [JScript](languages/jscript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.06497099606e-16 | 3.73108240091e-17 | 5.82066384358e-15 | 2/2 |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.68813286033e-16 | 3.86483610564e-17 | 1.88508287042e-15 | 2/2 |
| [JScript](languages/jscript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [JScript](languages/jscript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [JScript](languages/jscript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [JScript](languages/jscript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.93132893222e-16 | 1.94367359444e-16 | 8.5132218927e-16 | 2/2 |
| [Julia](languages/julia.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Julia](languages/julia.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Julia](languages/julia.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.37527548144e-16 | 2.48677964544e-17 | 1.82704072821e-15 | 2/2 |
| [Julia](languages/julia.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Julia](languages/julia.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.01201618557e-17 | 1.12659833553e-15 | 2/2 |
| [Julia](languages/julia.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Julia](languages/julia.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.18331616938e-16 | 1.92333475171e-16 | 7.70838896881e-16 | 2/2 |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.02056207508e-16 | 3.57652630662e-17 | 5.82049443155e-15 | 2/2 |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.42001399988e-16 | 3.37492013853e-17 | 1.82813638616e-15 | 2/2 |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Kotlin](languages/kotlin.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13890724839e-16 | 2.01080295345e-16 | 7.7129848124e-16 | 2/2 |
| [LiveScript](languages/livescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [LiveScript](languages/livescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [LiveScript](languages/livescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [LiveScript](languages/livescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [LiveScript](languages/livescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [LiveScript](languages/livescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [LiveScript](languages/livescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [Lua](languages/lua.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Lua](languages/lua.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.84217094304e-13 | 3.71068841692e-15 | 7.21256387948e-15 | 5.16355588428e-16 | 3.08294785966e-14 | 2/2 |
| [Lua](languages/lua.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 3.12638803734e-13 | 8.67376193608e-15 | 3.98949690007e-15 | 4.04684287638e-16 | 1.424392218e-14 | 2/2 |
| [Lua](languages/lua.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.54747350886e-13 | 4.44870120262e-15 | 9.25960697007e-15 | 7.16472614649e-16 | 4.72079341098e-14 | 2/2 |
| [Lua](languages/lua.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.88498130835e-15 | 3.4542034091e-15 | 8.30234982231e-16 | 4.96617784809e-16 | 1.73777982542e-15 | 2/2 |
| [Lua](languages/lua.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Lua](languages/lua.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.26325641456e-14 | 2.41194357536e-15 | 2.28188927502e-15 | 6.40636245093e-16 | 6.67599730011e-15 | 2/2 |
| [Neko](languages/neko.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Neko](languages/neko.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.84217094304e-13 | 3.71068841692e-15 | 7.21256387948e-15 | 5.16355588428e-16 | 3.08294785966e-14 | 2/2 |
| [Neko](languages/neko.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 3.12638803734e-13 | 8.67376193608e-15 | 3.98949690007e-15 | 4.04684287638e-16 | 1.424392218e-14 | 2/2 |
| [Neko](languages/neko.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.54747350886e-13 | 4.44870120262e-15 | 9.25960697007e-15 | 7.16472614649e-16 | 4.72079341098e-14 | 2/2 |
| [Neko](languages/neko.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.88498130835e-15 | 3.4542034091e-15 | 8.30234982231e-16 | 4.96617784809e-16 | 1.73777982542e-15 | 2/2 |
| [Neko](languages/neko.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Neko](languages/neko.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.26325641456e-14 | 2.41194357536e-15 | 2.28188927502e-15 | 6.40636245093e-16 | 6.67599730011e-15 | 2/2 |
| [Nim](languages/nim.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Nim](languages/nim.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.00945984483e-16 | 3.41951706075e-17 | 5.82048384313e-15 | 2/2 |
| [Nim](languages/nim.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.5920985687e-16 | 3.39886400018e-17 | 1.88380003551e-15 | 2/2 |
| [Nim](languages/nim.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Nim](languages/nim.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Nim](languages/nim.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Nim](languages/nim.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.82724552366e-16 | 2.00008149912e-16 | 8.46570581468e-16 | 2/2 |
| [Odin](languages/odin.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Odin](languages/odin.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Odin](languages/odin.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.53875582181e-16 | 2.42421512043e-17 | 1.88243743475e-15 | 2/2 |
| [Odin](languages/odin.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Odin](languages/odin.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.56792697572e-17 | 1.12637949713e-15 | 2/2 |
| [Odin](languages/odin.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Odin](languages/odin.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.84944998415e-16 | 1.91796012646e-16 | 8.48479411485e-16 | 2/2 |
| [Pascal](languages/pascal.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.00945984483e-16 | 2.64912899969e-17 | 5.82048384313e-15 | 2/2 |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 7.77156117238e-16 | 3.30475881036e-16 | 2.29304992837e-17 | 1.66887717591e-15 | 2/2 |
| [Pascal](languages/pascal.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02249414333e-15 | 5.33437908393e-17 | 1.82836002916e-14 | 2/2 |
| [Pascal](languages/pascal.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.42926880868e-16 | 4.50481304458e-17 | 1.1261332421e-15 | 2/2 |
| [Pascal](languages/pascal.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Pascal](languages/pascal.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.94936601183e-16 | 1.79246369212e-16 | 9.00558657857e-16 | 2/2 |
| [Perl](languages/perl.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Perl](languages/perl.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.0552565446e-16 | 2.91960975734e-17 | 5.82065342091e-15 | 2/2 |
| [Perl](languages/perl.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.65838227183e-16 | 2.78516350263e-17 | 1.88472758975e-15 | 2/2 |
| [Perl](languages/perl.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Perl](languages/perl.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [Perl](languages/perl.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Perl](languages/perl.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.84111926693e-16 | 1.87790865063e-16 | 8.46820675157e-16 | 2/2 |
| [PHP](languages/php.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [PHP](languages/php.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [PHP](languages/php.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.69363193375e-16 | 2.54368182716e-17 | 1.89793546397e-15 | 2/2 |
| [PHP](languages/php.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02476663108e-15 | 5.83831243156e-17 | 1.82836070344e-14 | 2/2 |
| [PHP](languages/php.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [PHP](languages/php.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [PHP](languages/php.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 3.00210565004e-16 | 1.82340561771e-16 | 9.00759773299e-16 | 2/2 |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.10937991705e-16 | 3.74331805751e-17 | 5.82117205009e-15 | 2/2 |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.68202647191e-16 | 3.61446513927e-17 | 1.88575214676e-15 | 2/2 |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [PowerShell](languages/powershell.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.83834370937e-16 | 2.03941044605e-16 | 8.49114617917e-16 | 2/2 |
| [Prolog](languages/prolog.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.14407438657e-16 | 3.08640150823e-17 | 5.82133102094e-15 | 2/2 |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.7249956533e-16 | 2.92718244167e-17 | 1.88613968164e-15 | 2/2 |
| [Prolog](languages/prolog.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Prolog](languages/prolog.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [Prolog](languages/prolog.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Prolog](languages/prolog.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.84111926693e-16 | 1.87790865063e-16 | 8.46820675157e-16 | 2/2 |
| [PureScript](languages/purescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [PureScript](languages/purescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [PureScript](languages/purescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.38665526744e-16 | 2.45921412687e-17 | 1.83407905904e-15 | 2/2 |
| [PureScript](languages/purescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [PureScript](languages/purescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [PureScript](languages/purescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [PureScript](languages/purescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.12780501814e-16 | 1.8137711444e-16 | 7.6851680461e-16 | 2/2 |
| [Python](languages/python.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Python](languages/python.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Python](languages/python.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [Python](languages/python.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Python](languages/python.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Python](languages/python.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Python](languages/python.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [R](languages/r.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [R](languages/r.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.09966546558e-16 | 2.93184541395e-17 | 5.82116162833e-15 | 2/2 |
| [R](languages/r.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.62507558109e-16 | 2.66868172872e-17 | 1.8843482367e-15 | 2/2 |
| [R](languages/r.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [R](languages/r.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [R](languages/r.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [R](languages/r.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.84111926693e-16 | 1.87790865063e-16 | 8.46820675157e-16 | 2/2 |
| [Racket](languages/racket.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Racket](languages/racket.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.15378883803e-16 | 3.8978741518e-17 | 5.8213414424e-15 | 2/2 |
| [Racket](languages/racket.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.58210656148e-16 | 3.88348698674e-17 | 1.83109388944e-15 | 2/2 |
| [Racket](languages/racket.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Racket](languages/racket.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Racket](languages/racket.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Racket](languages/racket.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.20552062987e-16 | 1.99327573656e-16 | 7.73373192315e-16 | 2/2 |
| [Raku](languages/raku.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Raku](languages/raku.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 8.11472643567e-16 | 3.63459262687e-16 | 3.67074847161e-17 | 1.26794155972e-15 | 2/2 |
| [Raku](languages/raku.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.65121794476e-16 | 3.99682783436e-17 | 1.82554569538e-15 | 2/2 |
| [Raku](languages/raku.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.70530256582e-13 | 7.47939721853e-16 | 4.36898781042e-15 | 7.06570702695e-17 | 2.05744517004e-14 | 2/2 |
| [Raku](languages/raku.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.41261667667e-16 | 4.17175827079e-17 | 1.12604431841e-15 | 2/2 |
| [Raku](languages/raku.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Raku](languages/raku.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.52748530701e-16 | 2.02189454799e-16 | 8.47225521957e-16 | 2/2 |
| [ReScript](languages/rescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [ReScript](languages/rescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [ReScript](languages/rescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.38665526744e-16 | 2.45921412687e-17 | 1.83407905904e-15 | 2/2 |
| [ReScript](languages/rescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [ReScript](languages/rescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [ReScript](languages/rescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [ReScript](languages/rescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.12780501814e-16 | 1.8137711444e-16 | 7.6851680461e-16 | 2/2 |
| [Ruby](languages/ruby.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43161929994e-16 | 2.47798069258e-17 | 1.82855403631e-15 | 2/2 |
| [Ruby](languages/ruby.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Ruby](languages/ruby.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Ruby](languages/ruby.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Ruby](languages/ruby.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [Rust](languages/rust.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Rust](languages/rust.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Rust](languages/rust.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.43272952296e-16 | 2.50030520144e-17 | 1.82855740672e-15 | 2/2 |
| [Rust](languages/rust.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Rust](languages/rust.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Rust](languages/rust.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Rust](languages/rust.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.11392723034e-16 | 1.77322268268e-16 | 7.68431594699e-16 | 2/2 |
| [Scala](languages/scala.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Scala](languages/scala.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.02056207508e-16 | 3.57652630662e-17 | 5.82049443155e-15 | 2/2 |
| [Scala](languages/scala.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.42001399988e-16 | 3.37492013853e-17 | 1.82813638616e-15 | 2/2 |
| [Scala](languages/scala.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Scala](languages/scala.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Scala](languages/scala.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Scala](languages/scala.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.16111170888e-16 | 2.02237461222e-16 | 7.71618030653e-16 | 2/2 |
| [Tcl](languages/tcl.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Tcl](languages/tcl.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.59149141548e-16 | 2.50796703777e-17 | 1.88380298839e-15 | 2/2 |
| [Tcl](languages/tcl.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Tcl](languages/tcl.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [Tcl](languages/tcl.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Tcl](languages/tcl.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8244699661e-16 | 1.82268748042e-16 | 8.4658423123e-16 | 2/2 |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [TypeScript](languages/typescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
| [V](languages/v.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [V](languages/v.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 1.19404486298e-15 | 2.98810850544e-17 | 6.47795156254e-15 | 2/2 |
| [V](languages/v.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.63451255769e-16 | 2.61206385919e-17 | 1.89125700958e-15 | 2/2 |
| [V](languages/v.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [V](languages/v.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.56792697572e-17 | 1.12637949713e-15 | 2/2 |
| [V](languages/v.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [V](languages/v.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.79116327536e-16 | 1.80564407384e-16 | 8.46074490782e-16 | 2/2 |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.59149141548e-16 | 2.50796703777e-17 | 1.88380298839e-15 | 2/2 |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [VB.NET](languages/vbnet.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8244699661e-16 | 1.82268748042e-16 | 8.4658423123e-16 | 2/2 |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.84217094304e-13 | 3.71068841692e-15 | 7.2136741025e-15 | 5.17925680886e-16 | 3.08294965881e-14 | 2/2 |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 3.12638803734e-13 | 8.67376193608e-15 | 3.99005201158e-15 | 4.05469333868e-16 | 1.42439416503e-14 | 2/2 |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.54747350886e-13 | 4.44870120262e-15 | 9.25960697007e-15 | 7.16472614649e-16 | 4.72079341098e-14 | 2/2 |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.88498130835e-15 | 3.4542034091e-15 | 8.30234982231e-16 | 4.96617784809e-16 | 1.73777982542e-15 | 2/2 |
| [VBScript](languages/vbscript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.26325641456e-14 | 2.41194357536e-15 | 2.32074708088e-15 | 6.94764616682e-16 | 6.68572948457e-15 | 2/2 |
| [Wren](languages/wren.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Wren](languages/wren.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 3.72324393538e-12 | 4.23272269133e-14 | 7.50895179369e-14 | 3.76305366286e-15 | 3.88671018391e-13 | 2/2 |
| [Wren](languages/wren.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.70006239589e-12 | 4.51833692412e-14 | 3.63743972171e-14 | 3.64345046273e-15 | 1.26743735562e-13 | 2/2 |
| [Wren](languages/wren.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.45847786573e-12 | 3.28480412269e-14 | 6.01273544842e-14 | 5.55049167116e-15 | 2.65595741973e-13 | 2/2 |
| [Wren](languages/wren.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.52970994047e-14 | 2.13246672862e-14 | 4.47287672603e-15 | 2.92473453873e-15 | 1.04889883446e-14 | 2/2 |
| [Wren](languages/wren.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Wren](languages/wren.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.77839989799e-13 | 3.89541340588e-14 | 1.4381516131e-14 | 5.09034289944e-15 | 5.28611303653e-14 | 2/2 |
| [Zig](languages/zig.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Zig](languages/zig.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Zig](languages/zig.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.37055703358e-16 | 2.40854675936e-17 | 1.83390179695e-15 | 2/2 |
| [Zig](languages/zig.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [Zig](languages/zig.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Zig](languages/zig.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Zig](languages/zig.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.12780501814e-16 | 1.8137711444e-16 | 7.6851680461e-16 | 2/2 |

## Shared correctness tests

| Language | Status | Passed / total | Pass rate | Failed | Skipped | Timeouts |
| --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [AutoHotkey](languages/autohotkey.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [AutoIt](languages/autoit.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [AWK](languages/awk.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C](languages/c.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C#](languages/csharp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C++](languages/cpp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Civet](languages/civet.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Clojure](languages/clojure.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [COBOL](languages/cobol.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [CoffeeScript](languages/coffeescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Crystal](languages/crystal.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [D](languages/d.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Dart](languages/dart.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Elixir](languages/elixir.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Elm](languages/elm.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Erlang](languages/erlang.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [F#](languages/fsharp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Fennel](languages/fennel.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Fortran](languages/fortran.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [FreeBASIC](languages/freebasic.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Gleam](languages/gleam.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Go](languages/go.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Groovy](languages/groovy.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Haskell](languages/haskell.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Haxe](languages/haxe.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Hy](languages/hy.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [J](languages/j.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Janet](languages/janet.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Java](languages/java.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [JavaScript](languages/javascript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [JScript](languages/jscript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Julia](languages/julia.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Kotlin](languages/kotlin.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [LiveScript](languages/livescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Lua](languages/lua.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Neko](languages/neko.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Nim](languages/nim.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Odin](languages/odin.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Pascal](languages/pascal.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Perl](languages/perl.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PHP](languages/php.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PowerShell](languages/powershell.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Prolog](languages/prolog.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PureScript](languages/purescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Python](languages/python.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [R](languages/r.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Racket](languages/racket.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Raku](languages/raku.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [ReScript](languages/rescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Ruby](languages/ruby.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Rust](languages/rust.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Scala](languages/scala.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Tcl](languages/tcl.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [TypeScript](languages/typescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [V](languages/v.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [VB.NET](languages/vbnet.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [VBScript](languages/vbscript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Wren](languages/wren.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Zig](languages/zig.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |

## Notes

- Workload correctness in this report is computed by the benchmark engine at run time; shared-test results are refreshed independently by `tests/engine.py`.
- If the two sources disagree, the raw correctness report is the authority for shared test vectors.
