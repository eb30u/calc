# Accuracy Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Benchmark verification:** every benchmark workload output is compared to the high-precision reference with tolerance `1e-9` (`abs(actual - expected) <= 1e-9 * max(1, abs(expected))`); error cases must print exactly `Error: <kind>`. Stdin mode must exit 0 and print one line per expression. Every sequential repeat is verified; per-workload details come from the best repeat and aggregate counts sum all repeats.
- **Numeric error statistics:** for each finite parsed numeric output, `abs_error = |actual - expected|`, `rel_error = abs_error / |expected|` when `|expected| >= 1e-12` (otherwise `abs_error`, a near-zero guard), and `rmse = sqrt(mean(abs_error^2))`. The language summary shows the maximum across workloads.
- A language with wrong benchmark outputs gets overall status `failed` and is excluded from latency/throughput rankings.
- **Shared tests pass rate** comes from `benchmarks/results/correctness.json` (the shared test vectors + optional randomized tests).

## Verified benchmark accuracy ranking

| Rank | Language | Status | Workload outputs verified | Pass rate | Cold single | Warm single | Shared tests pass rate | Max abs error | Max rel error | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 2 | [C#](languages/csharp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 3 | [C++](languages/cpp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 4 | [Clojure](languages/clojure.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 5 | [CoffeeScript](languages/coffeescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 6 | [D](languages/d.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 7 | [Dart](languages/dart.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 8 | [Elixir](languages/elixir.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 9 | [Erlang](languages/erlang.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 10 | [F#](languages/fsharp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 11 | [Fortran](languages/fortran.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 12 | [Gleam](languages/gleam.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 13 | [Go](languages/go.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 14 | [Groovy](languages/groovy.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 15 | [Java](languages/java.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 16 | [JavaScript](languages/javascript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 17 | [Julia](languages/julia.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 18 | [Kotlin](languages/kotlin.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 19 | [Lua](languages/lua.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 20 | [Nim](languages/nim.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 21 | [Odin](languages/odin.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 22 | [Pascal](languages/pascal.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 23 | [Perl](languages/perl.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 24 | [PHP](languages/php.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 25 | [PowerShell](languages/powershell.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 26 | [Prolog](languages/prolog.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 27 | [Python](languages/python.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 28 | [R](languages/r.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 29 | [Raku](languages/raku.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.70530256582e-13 | 9.02071241352e-15 |  |
| 30 | [Ruby](languages/ruby.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 31 | [Rust](languages/rust.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 32 | [Scala](languages/scala.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 9.02071241352e-15 |  |
| 33 | [TypeScript](languages/typescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 34 | [V](languages/v.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 35 | [VB.NET](languages/vbnet.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |
| 36 | [VBScript](languages/vbscript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 4.54747350886e-13 | 8.67376193608e-15 |  |
| 37 | [Zig](languages/zig.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% | 1.42108547152e-13 | 2.11877655631e-15 |  |

## Languages not ranked (failed or unverified)

_No rows._

## Workload numeric error statistics

| Language | Workload | Status | Verified | Total | Numeric cases | Error cases | Numeric compared | Max abs error | Max rel error | Mean abs error | Mean rel error | RMSE | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C#](languages/csharp.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 8.99974539337e-16 | 2.60804441718e-17 | 5.82047342014e-15 | 2/2 |
| [C#](languages/csharp.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.59149141548e-16 | 2.50796703777e-17 | 1.88380298839e-15 | 2/2 |
| [C#](languages/csharp.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [C#](languages/csharp.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.48478117327e-16 | 5.07934362255e-17 | 1.12659833553e-15 | 2/2 |
| [C#](languages/csharp.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C#](languages/csharp.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8244699661e-16 | 1.82268748042e-16 | 8.4658423123e-16 | 2/2 |
| [C++](languages/cpp.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C++](languages/cpp.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [C++](languages/cpp.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.39414919197e-16 | 2.48265379438e-17 | 1.82760565097e-15 | 2/2 |
| [C++](languages/cpp.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [C++](languages/cpp.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [C++](languages/cpp.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C++](languages/cpp.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13057653117e-16 | 1.82844385289e-16 | 7.68692078168e-16 | 2/2 |
| [C](languages/c.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [C](languages/c.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [C](languages/c.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.39414919197e-16 | 2.48265379438e-17 | 1.82760565097e-15 | 2/2 |
| [C](languages/c.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [C](languages/c.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [C](languages/c.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [C](languages/c.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13057653117e-16 | 1.82844385289e-16 | 7.68692078168e-16 | 2/2 |
| [Clojure](languages/clojure.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.0552565446e-16 | 2.9458963303e-17 | 5.82065342091e-15 | 2/2 |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.41302306427e-16 | 2.40254560897e-17 | 1.82808106456e-15 | 2/2 |
| [Clojure](languages/clojure.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Clojure](languages/clojure.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [Clojure](languages/clojure.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Clojure](languages/clojure.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.18331616938e-16 | 1.88484134841e-16 | 7.71957406969e-16 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.54652738299e-16 | 2.48920047206e-17 | 1.88916643792e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.02474928385e-15 | 5.72353968004e-17 | 1.82836070336e-14 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037225229e-16 | 4.72686978311e-17 | 1.12616061621e-15 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.8383477539e-16 | 1.86323594215e-16 | 8.46661575721e-16 | 2/2 |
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
| [Fortran](languages/fortran.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 2.56395024851e-16 | 9.01084762361e-16 | 2.76505366305e-17 | 5.82048400857e-15 | 2/2 |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 8.881784197e-16 | 3.46964435764e-16 | 2.60109609582e-17 | 1.82938528417e-15 | 2/2 |
| [Fortran](languages/fortran.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Fortran](languages/fortran.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [Fortran](languages/fortran.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Fortran](languages/fortran.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.13057653117e-16 | 1.82844385289e-16 | 7.68692078168e-16 | 2/2 |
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
| [Lua](languages/lua.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Lua](languages/lua.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 2.84217094304e-13 | 3.71068841692e-15 | 7.21256387948e-15 | 5.16355588428e-16 | 3.08294785966e-14 | 2/2 |
| [Lua](languages/lua.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 3.12638803734e-13 | 8.67376193608e-15 | 3.98949690007e-15 | 4.04684287638e-16 | 1.424392218e-14 | 2/2 |
| [Lua](languages/lua.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.54747350886e-13 | 4.44870120262e-15 | 9.25960697007e-15 | 7.16472614649e-16 | 4.72079341098e-14 | 2/2 |
| [Lua](languages/lua.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 4.88498130835e-15 | 3.4542034091e-15 | 8.30234982231e-16 | 4.96617784809e-16 | 1.73777982542e-15 | 2/2 |
| [Lua](languages/lua.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Lua](languages/lua.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 4.26325641456e-14 | 2.41194357536e-15 | 2.28188927502e-15 | 6.40636245093e-16 | 6.67599730011e-15 | 2/2 |
| [Nim](languages/nim.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Nim](languages/nim.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 5.68434188608e-14 | 9.27397306934e-16 | 9.02056207508e-16 | 3.57652630662e-17 | 5.82049443155e-15 | 2/2 |
| [Nim](languages/nim.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.55324068195e-16 | 3.38052932181e-17 | 1.8828739537e-15 | 2/2 |
| [Nim](languages/nim.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.42108547152e-13 | 7.1054273576e-16 | 4.0225288378e-15 | 5.378687983e-17 | 1.8283600292e-14 | 2/2 |
| [Nim](languages/nim.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.44037103893e-16 | 4.72685764951e-17 | 1.12616060521e-15 | 2/2 |
| [Nim](languages/nim.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Nim](languages/nim.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.82724147913e-16 | 2.00007745458e-16 | 8.46570464454e-16 | 2/2 |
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
| [Raku](languages/raku.md) | errors_50 | passed | 50 | 50 | 0 | 50 | 0 | — | — | — | — | — | 2/2 |
| [Raku](languages/raku.md) | mixed_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 8.11472643567e-16 | 3.63459262687e-16 | 3.67074847161e-17 | 1.26794155972e-15 | 2/2 |
| [Raku](languages/raku.md) | mixed_1000 | passed | 1000 | 1000 | 1000 | 0 | 1000 | 2.84217094304e-14 | 9.02071241352e-15 | 3.65121794476e-16 | 3.99682783436e-17 | 1.82554569538e-15 | 2/2 |
| [Raku](languages/raku.md) | nested_100 | passed | 100 | 100 | 100 | 0 | 100 | 1.70530256582e-13 | 7.47939721853e-16 | 4.36898781042e-15 | 7.06570702695e-17 | 2.05744517004e-14 | 2/2 |
| [Raku](languages/raku.md) | precision_50 | passed | 50 | 50 | 50 | 0 | 50 | 7.1054273576e-15 | 2.22044604925e-16 | 2.41261667667e-16 | 4.17175827079e-17 | 1.12604431841e-15 | 2/2 |
| [Raku](languages/raku.md) | single | passed | 1 | 1 | 1 | 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2/2 |
| [Raku](languages/raku.md) | trig_100 | passed | 100 | 100 | 100 | 0 | 100 | 7.1054273576e-15 | 2.11877655631e-15 | 2.52748530701e-16 | 2.02189454799e-16 | 8.47225521957e-16 | 2/2 |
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
| [C](languages/c.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C#](languages/csharp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C++](languages/cpp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Clojure](languages/clojure.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [CoffeeScript](languages/coffeescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [D](languages/d.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Dart](languages/dart.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Elixir](languages/elixir.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Erlang](languages/erlang.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [F#](languages/fsharp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Fortran](languages/fortran.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Gleam](languages/gleam.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Go](languages/go.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Groovy](languages/groovy.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Java](languages/java.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [JavaScript](languages/javascript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Julia](languages/julia.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Kotlin](languages/kotlin.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Lua](languages/lua.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Nim](languages/nim.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Odin](languages/odin.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Pascal](languages/pascal.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Perl](languages/perl.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PHP](languages/php.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PowerShell](languages/powershell.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Prolog](languages/prolog.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Python](languages/python.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [R](languages/r.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Raku](languages/raku.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Ruby](languages/ruby.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Rust](languages/rust.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Scala](languages/scala.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [TypeScript](languages/typescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [V](languages/v.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [VB.NET](languages/vbnet.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [VBScript](languages/vbscript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Zig](languages/zig.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |

## Notes

- Workload correctness in this report is computed by the benchmark engine at run time; shared-test results are refreshed independently by `tests/engine.py`.
- If the two sources disagree, the raw correctness report is the authority for shared test vectors.
