# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch). Each workload is repeated sequentially (`--repeats`; default quick 1 / dev 2 / official 5) and **every repeat is verified**. Headline value is the p50 across completed repeats; CI95 is shown where repeat count > 1 (t-distribution, small-sample caveat).
- CPU time is the psutil process-tree user+system time sampled every ~5 ms (lower bound) and may exceed 100% utilization on multi-core runs.
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | CI95 low | CI95 high | Workload | Expressions | Batch time (ms) | Verified | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Rust](languages/rust.md) | 65,616.3 | 29,324.5 | 101,908.1 | mixed_1000 | 1,000 | 15.27 | 1000/1000 | 2/2 |
| 2 | [Go](languages/go.md) | 59,965.4 | 42,548.5 | 77,382.3 | mixed_1000 | 1,000 | 16.68 | 1000/1000 | 2/2 |
| 3 | [Lua](languages/lua.md) | 56,268.6 | 45,827.2 | 66,710.0 | mixed_1000 | 1,000 | 17.78 | 1000/1000 | 2/2 |
| 4 | [FreeBASIC](languages/freebasic.md) | 54,137.8 | 42,289.5 | 65,986.2 | mixed_1000 | 1,000 | 18.48 | 1000/1000 | 2/2 |
| 5 | [C](languages/c.md) | 53,526.9 | -132,254.0 | 239,307.8 | mixed_1000 | 1,000 | 20.19 | 1000/1000 | 2/2 |
| 6 | [Odin](languages/odin.md) | 53,174.4 | -55,006.3 | 161,355.1 | mixed_1000 | 1,000 | 19.30 | 1000/1000 | 2/2 |
| 7 | [Zig](languages/zig.md) | 49,957.9 | -195,911.7 | 295,827.4 | mixed_1000 | 1,000 | 23.55 | 1000/1000 | 2/2 |
| 8 | [D](languages/d.md) | 48,497.1 | -16,382.7 | 113,376.8 | mixed_1000 | 1,000 | 20.85 | 1000/1000 | 2/2 |
| 9 | [C++](languages/cpp.md) | 48,343.9 | -155,191.5 | 251,879.3 | mixed_1000 | 1,000 | 23.24 | 1000/1000 | 2/2 |
| 10 | [Nim](languages/nim.md) | 46,706.0 | -183,818.8 | 277,230.8 | mixed_1000 | 1,000 | 25.22 | 1000/1000 | 2/2 |
| 11 | [Neko](languages/neko.md) | 45,584.7 | 21,201.2 | 69,968.1 | mixed_1000 | 1,000 | 21.98 | 1000/1000 | 2/2 |
| 12 | [Fennel](languages/fennel.md) | 44,520.7 | -60,085.9 | 149,127.4 | mixed_1000 | 1,000 | 23.26 | 1000/1000 | 2/2 |
| 13 | [Pascal](languages/pascal.md) | 42,083.0 | -140,176.0 | 224,341.9 | mixed_1000 | 1,000 | 26.89 | 1000/1000 | 2/2 |
| 14 | [Dart](languages/dart.md) | 40,662.2 | 28,765.0 | 52,559.4 | mixed_1000 | 1,000 | 24.61 | 1000/1000 | 2/2 |
| 15 | [Ada](languages/ada.md) | 39,798.6 | 6,924.9 | 72,672.3 | mixed_1000 | 1,000 | 25.23 | 1000/1000 | 2/2 |
| 16 | [V](languages/v.md) | 38,182.6 | -66,849.3 | 143,214.5 | mixed_1000 | 1,000 | 27.48 | 1000/1000 | 2/2 |
| 17 | [Janet](languages/janet.md) | 37,021.2 | 31,746.1 | 42,296.3 | mixed_1000 | 1,000 | 27.01 | 1000/1000 | 2/2 |
| 18 | [Crystal](languages/crystal.md) | 36,082.8 | -73,510.4 | 145,675.9 | mixed_1000 | 1,000 | 29.39 | 1000/1000 | 2/2 |
| 19 | [Haskell](languages/haskell.md) | 25,670.3 | 23,056.8 | 28,283.7 | mixed_1000 | 1,000 | 38.96 | 1000/1000 | 2/2 |
| 20 | [Civet](languages/civet.md) | 23,909.3 | 15,447.6 | 32,370.9 | mixed_1000 | 1,000 | 41.86 | 1000/1000 | 2/2 |
| 21 | [CoffeeScript](languages/coffeescript.md) | 23,386.2 | 676.52 | 46,095.9 | mixed_1000 | 1,000 | 43.01 | 1000/1000 | 2/2 |
| 22 | [PHP](languages/php.md) | 23,091.7 | 22,264.8 | 23,918.6 | mixed_1000 | 1,000 | 43.31 | 1000/1000 | 2/2 |
| 23 | [Clojure](languages/clojure.md) | 21,520.1 | 10,940.5 | 32,099.8 | mixed_1000 | 1,000 | 46.54 | 1000/1000 | 2/2 |
| 24 | [JavaScript](languages/javascript.md) | 20,654.9 | 13,820.7 | 27,489.2 | mixed_1000 | 1,000 | 48.45 | 1000/1000 | 2/2 |
| 25 | [Tcl](languages/tcl.md) | 20,558.9 | -17,555.2 | 58,672.9 | mixed_1000 | 1,000 | 49.70 | 1000/1000 | 2/2 |
| 26 | [Haxe](languages/haxe.md) | 20,465.7 | -14,798.7 | 55,730.1 | mixed_1000 | 1,000 | 49.78 | 1000/1000 | 2/2 |
| 27 | [LiveScript](languages/livescript.md) | 19,694.9 | -14,221.7 | 53,611.5 | mixed_1000 | 1,000 | 51.72 | 1000/1000 | 2/2 |
| 28 | [Perl](languages/perl.md) | 18,895.7 | 10,539.7 | 27,251.7 | mixed_1000 | 1,000 | 52.99 | 1000/1000 | 2/2 |
| 29 | [AWK](languages/awk.md) | 18,777.9 | 16,799.3 | 20,756.5 | mixed_1000 | 1,000 | 53.26 | 1000/1000 | 2/2 |
| 30 | [C#](languages/csharp.md) | 18,247.6 | 6,506.5 | 29,988.7 | mixed_1000 | 1,000 | 54.94 | 1000/1000 | 2/2 |
| 31 | [ReScript](languages/rescript.md) | 18,146.9 | -4,455.9 | 40,749.8 | mixed_1000 | 1,000 | 55.64 | 1000/1000 | 2/2 |
| 32 | [VB.NET](languages/vbnet.md) | 18,115.1 | 16,835.9 | 19,394.3 | mixed_1000 | 1,000 | 55.20 | 1000/1000 | 2/2 |
| 33 | [F#](languages/fsharp.md) | 16,167.0 | 11,896.5 | 20,437.6 | mixed_1000 | 1,000 | 61.88 | 1000/1000 | 2/2 |
| 34 | [Python](languages/python.md) | 15,723.4 | 10,446.4 | 21,000.4 | mixed_1000 | 1,000 | 63.64 | 1000/1000 | 2/2 |
| 35 | [JScript](languages/jscript.md) | 14,484.7 | 12,266.1 | 16,703.3 | mixed_1000 | 1,000 | 69.05 | 1000/1000 | 2/2 |
| 36 | [VBScript](languages/vbscript.md) | 12,767.8 | 11,892.8 | 13,642.9 | mixed_1000 | 1,000 | 78.32 | 1000/1000 | 2/2 |
| 37 | [Fortran](languages/fortran.md) | 12,598.6 | -6,193.4 | 31,390.6 | mixed_1000 | 1,000 | 80.48 | 1000/1000 | 2/2 |
| 38 | [TypeScript](languages/typescript.md) | 11,685.3 | 4,105.1 | 19,265.4 | mixed_1000 | 1,000 | 85.80 | 1000/1000 | 2/2 |
| 39 | [J](languages/j.md) | 11,098.4 | 4,812.0 | 17,384.7 | mixed_1000 | 1,000 | 90.28 | 1000/1000 | 2/2 |
| 40 | [Java](languages/java.md) | 10,943.1 | -2,034.0 | 23,920.1 | mixed_1000 | 1,000 | 92.19 | 1000/1000 | 2/2 |
| 41 | [AutoHotkey](languages/autohotkey.md) | 10,571.3 | 7,936.5 | 13,206.2 | mixed_1000 | 1,000 | 94.63 | 1000/1000 | 2/2 |
| 42 | [Prolog](languages/prolog.md) | 10,203.0 | 7,288.9 | 13,117.1 | mixed_1000 | 1,000 | 98.06 | 1000/1000 | 2/2 |
| 43 | [Gleam](languages/gleam.md) | 9,944.4 | 9,550.4 | 10,338.4 | mixed_1000 | 1,000 | 100.6 | 1000/1000 | 2/2 |
| 44 | [PureScript](languages/purescript.md) | 9,832.1 | 8,133.9 | 11,530.4 | mixed_1000 | 1,000 | 101.7 | 1000/1000 | 2/2 |
| 45 | [Elm](languages/elm.md) | 9,073.5 | 9,039.4 | 9,107.5 | mixed_1000 | 1,000 | 110.2 | 1000/1000 | 2/2 |
| 46 | [Kotlin](languages/kotlin.md) | 7,586.7 | 6,840.3 | 8,333.0 | mixed_1000 | 1,000 | 131.8 | 1000/1000 | 2/2 |
| 47 | [COBOL](languages/cobol.md) | 6,204.7 | 5,420.0 | 6,989.4 | mixed_1000 | 1,000 | 161.2 | 1000/1000 | 2/2 |
| 48 | [Ruby](languages/ruby.md) | 5,641.5 | 5,396.4 | 5,886.7 | mixed_1000 | 1,000 | 177.3 | 1000/1000 | 2/2 |
| 49 | [Hy](languages/hy.md) | 4,796.5 | 4,454.4 | 5,138.7 | mixed_1000 | 1,000 | 208.5 | 1000/1000 | 2/2 |
| 50 | [AutoIt](languages/autoit.md) | 4,641.2 | 3,906.4 | 5,376.0 | mixed_1000 | 1,000 | 215.5 | 1000/1000 | 2/2 |
| 51 | [Scala](languages/scala.md) | 4,592.5 | 3,510.0 | 5,675.0 | mixed_1000 | 1,000 | 217.8 | 1000/1000 | 2/2 |
| 52 | [Racket](languages/racket.md) | 3,908.4 | 3,087.7 | 4,729.1 | mixed_1000 | 1,000 | 255.9 | 1000/1000 | 2/2 |
| 53 | [Wren](languages/wren.md) | 3,617.8 | 2,622.7 | 4,613.0 | mixed_1000 | 1,000 | 276.5 | 1000/1000 | 2/2 |
| 54 | [Erlang](languages/erlang.md) | 2,688.8 | 1,980.9 | 3,396.8 | mixed_1000 | 1,000 | 372.1 | 1000/1000 | 2/2 |
| 55 | [R](languages/r.md) | 2,047.2 | 1,233.8 | 2,860.6 | mixed_1000 | 1,000 | 489.0 | 1000/1000 | 2/2 |
| 56 | [Elixir](languages/elixir.md) | 1,618.0 | 1,451.3 | 1,784.8 | mixed_1000 | 1,000 | 618.1 | 1000/1000 | 2/2 |
| 57 | [Julia](languages/julia.md) | 1,445.5 | 1,283.3 | 1,607.6 | mixed_1000 | 1,000 | 691.9 | 1000/1000 | 2/2 |
| 58 | [PowerShell](languages/powershell.md) | 751.23 | 746.98 | 755.48 | mixed_1000 | 1,000 | 1,331.1 | 1000/1000 | 2/2 |
| 59 | [Raku](languages/raku.md) | 675.24 | 596.33 | 754.14 | mixed_1000 | 1,000 | 1,481.1 | 1000/1000 | 2/2 |
| 60 | [Groovy](languages/groovy.md) | 360.65 | 354.24 | 367.06 | mixed_1000 | 1,000 | 2,772.8 | 1000/1000 | 2/2 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | CI95 low | CI95 high | Expressions | Verified | Repeats | CPU (ms) | Max rel error | Failure reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | errors_50 | passed | 4,592.3 | -29,311.5 | 38,496.1 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 1,289.8 | -1,431.1 | 4,010.6 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 1,377.5 | 878.56 | 1,876.4 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [AWK](languages/awk.md) | errors_50 | passed | 2,382.9 | -4,964.8 | 9,730.7 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [C#](languages/csharp.md) | errors_50 | passed | 990.60 | -683.58 | 2,664.8 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [C++](languages/cpp.md) | errors_50 | passed | 6,248.4 | -15,028.0 | 27,524.9 | 50 | 50/50 | 2/2 | — | — |  |
| [C](languages/c.md) | errors_50 | passed | 7,788.6 | 5,987.9 | 9,589.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Civet](languages/civet.md) | errors_50 | passed | 1,320.4 | 526.66 | 2,114.1 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Clojure](languages/clojure.md) | errors_50 | passed | 1,795.8 | -1,218.2 | 4,809.8 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [COBOL](languages/cobol.md) | errors_50 | passed | 2,793.7 | 2,230.2 | 3,357.3 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 1,247.0 | -178.11 | 2,672.0 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Crystal](languages/crystal.md) | errors_50 | passed | 799.10 | 14.13 | 1,584.1 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [D](languages/d.md) | errors_50 | passed | 3,508.2 | 166.27 | 6,850.2 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Dart](languages/dart.md) | errors_50 | passed | 3,044.3 | 873.92 | 5,214.7 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Elixir](languages/elixir.md) | errors_50 | passed | 84.93 | 76.40 | 93.46 | 50 | 50/50 | 2/2 | 3,054.7 | — |  |
| [Elm](languages/elm.md) | errors_50 | passed | 1,126.2 | 467.02 | 1,785.4 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Erlang](languages/erlang.md) | errors_50 | passed | 140.12 | 91.47 | 188.78 | 50 | 50/50 | 2/2 | 2,070.3 | — |  |
| [F#](languages/fsharp.md) | errors_50 | passed | 924.87 | 592.86 | 1,256.9 | 50 | 50/50 | 2/2 | 31.25 | — |  |
| [Fennel](languages/fennel.md) | errors_50 | passed | 4,874.4 | -27,458.1 | 37,207.0 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Fortran](languages/fortran.md) | errors_50 | passed | 2,824.8 | 2,558.5 | 3,091.0 | 50 | 50/50 | 2/2 | 31.25 | — |  |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | 4,879.2 | -30,072.6 | 39,831.0 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Gleam](languages/gleam.md) | errors_50 | passed | 769.41 | 102.03 | 1,436.8 | 50 | 50/50 | 2/2 | 54.69 | — |  |
| [Go](languages/go.md) | errors_50 | passed | 7,247.2 | 5,030.9 | 9,463.5 | 50 | 50/50 | 2/2 | — | — |  |
| [Groovy](languages/groovy.md) | errors_50 | passed | 22.41 | 15.31 | 29.50 | 50 | 50/50 | 2/2 | 8,664.1 | — |  |
| [Haskell](languages/haskell.md) | errors_50 | passed | 3,624.6 | 3,034.8 | 4,214.5 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Haxe](languages/haxe.md) | errors_50 | passed | 1,349.6 | 1,185.8 | 1,513.4 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Hy](languages/hy.md) | errors_50 | passed | 257.18 | 197.03 | 317.33 | 50 | 50/50 | 2/2 | 125.0 | — |  |
| [J](languages/j.md) | errors_50 | passed | 1,007.9 | 772.62 | 1,243.1 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Janet](languages/janet.md) | errors_50 | passed | 4,022.2 | 2,454.2 | 5,590.2 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Java](languages/java.md) | errors_50 | passed | 828.83 | 312.80 | 1,344.9 | 50 | 50/50 | 2/2 | 54.69 | — |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 1,225.6 | 259.65 | 2,191.5 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [JScript](languages/jscript.md) | errors_50 | passed | 1,416.3 | 1,400.1 | 1,432.4 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Julia](languages/julia.md) | errors_50 | passed | 73.23 | 72.17 | 74.29 | 50 | 50/50 | 2/2 | 664.1 | — |  |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 486.12 | 439.79 | 532.45 | 50 | 50/50 | 2/2 | 125.0 | — |  |
| [LiveScript](languages/livescript.md) | errors_50 | passed | 1,324.7 | 632.16 | 2,017.2 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Lua](languages/lua.md) | errors_50 | passed | 5,791.1 | -12,697.1 | 24,279.3 | 50 | 50/50 | 2/2 | — | — |  |
| [Neko](languages/neko.md) | errors_50 | passed | 2,476.2 | -8,680.2 | 13,632.6 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Nim](languages/nim.md) | errors_50 | passed | 6,613.4 | -3,892.2 | 17,119.1 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Odin](languages/odin.md) | errors_50 | passed | 7,167.9 | 6,383.2 | 7,952.5 | 50 | 50/50 | 2/2 | — | — |  |
| [Pascal](languages/pascal.md) | errors_50 | passed | 2,886.7 | -8,194.1 | 13,967.5 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Perl](languages/perl.md) | errors_50 | passed | 1,821.5 | 100.58 | 3,542.4 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [PHP](languages/php.md) | errors_50 | passed | 1,720.7 | 297.40 | 3,144.0 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 119.72 | 47.88 | 191.55 | 50 | 50/50 | 2/2 | 898.4 | — |  |
| [Prolog](languages/prolog.md) | errors_50 | passed | 640.89 | 486.96 | 794.83 | 50 | 50/50 | 2/2 | 70.31 | — |  |
| [PureScript](languages/purescript.md) | errors_50 | passed | 788.44 | 534.45 | 1,042.4 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [Python](languages/python.md) | errors_50 | passed | 1,046.6 | -8.20 | 2,101.3 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [R](languages/r.md) | errors_50 | passed | 173.96 | 134.88 | 213.04 | 50 | 50/50 | 2/2 | 218.8 | — |  |
| [Racket](languages/racket.md) | errors_50 | passed | 214.88 | 197.22 | 232.53 | 50 | 50/50 | 2/2 | 210.9 | — |  |
| [Raku](languages/raku.md) | errors_50 | passed | 53.66 | 50.71 | 56.61 | 50 | 50/50 | 2/2 | 1,226.6 | — |  |
| [ReScript](languages/rescript.md) | errors_50 | passed | 1,272.2 | 416.59 | 2,127.8 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Ruby](languages/ruby.md) | errors_50 | passed | 311.14 | 253.24 | 369.05 | 50 | 50/50 | 2/2 | 156.2 | — |  |
| [Rust](languages/rust.md) | errors_50 | passed | 7,250.7 | 4,763.6 | 9,737.9 | 50 | 50/50 | 2/2 | — | — |  |
| [Scala](languages/scala.md) | errors_50 | passed | 317.92 | 213.41 | 422.43 | 50 | 50/50 | 2/2 | 250.0 | — |  |
| [Tcl](languages/tcl.md) | errors_50 | passed | 1,926.3 | -3,136.8 | 6,989.5 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 706.28 | 321.02 | 1,091.5 | 50 | 50/50 | 2/2 | 62.50 | — |  |
| [V](languages/v.md) | errors_50 | passed | 5,740.5 | -2,574.1 | 14,055.0 | 50 | 50/50 | 2/2 | — | — |  |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 996.46 | 804.85 | 1,188.1 | 50 | 50/50 | 2/2 | 31.25 | — |  |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 1,513.4 | 1,309.0 | 1,717.8 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Wren](languages/wren.md) | errors_50 | passed | 206.47 | 135.25 | 277.70 | 50 | 50/50 | 2/2 | 312.5 | — |  |
| [Zig](languages/zig.md) | errors_50 | passed | 7,335.9 | 6,804.6 | 7,867.1 | 50 | 50/50 | 2/2 | — | — |  |
| [Ada](languages/ada.md) | mixed_100 | passed | 14,667.1 | 14,429.3 | 14,904.9 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 2,459.6 | 571.67 | 4,347.6 | 100 | 100/100 | 2/2 | 7.81 | 9.27397306934e-16 |  |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 1,879.2 | 659.92 | 3,098.5 | 100 | 100/100 | 2/2 | 39.06 | 9.27397306934e-16 |  |
| [AWK](languages/awk.md) | mixed_100 | passed | 4,190.9 | -6,716.4 | 15,098.2 | 100 | 100/100 | 2/2 | 0.000 | 9.27397306934e-16 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 2,163.6 | 27.09 | 4,300.1 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 13,239.6 | -18,289.6 | 44,768.9 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [C](languages/c.md) | mixed_100 | passed | 15,721.6 | 11,819.4 | 19,623.9 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Civet](languages/civet.md) | mixed_100 | passed | 2,636.0 | 2,020.7 | 3,251.3 | 100 | 100/100 | 2/2 | 31.25 | 2.56395024851e-16 |  |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 3,906.5 | -3,595.9 | 11,408.9 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [COBOL](languages/cobol.md) | mixed_100 | passed | 3,019.8 | 2,415.8 | 3,623.9 | 100 | 100/100 | 2/2 | 7.81 | 1.44328993201e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 2,759.9 | 1,924.6 | 3,595.2 | 100 | 100/100 | 2/2 | 62.50 | 2.56395024851e-16 |  |
| [Crystal](languages/crystal.md) | mixed_100 | passed | 7,458.0 | 7,148.4 | 7,767.5 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [D](languages/d.md) | mixed_100 | passed | 5,725.5 | -773.51 | 12,224.4 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Dart](languages/dart.md) | mixed_100 | passed | 5,667.3 | 4,880.2 | 6,454.4 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 166.03 | 142.65 | 189.40 | 100 | 100/100 | 2/2 | 2,296.9 | 9.27397306934e-16 |  |
| [Elm](languages/elm.md) | mixed_100 | passed | 1,688.3 | -827.13 | 4,203.7 | 100 | 100/100 | 2/2 | 54.69 | 9.27397306934e-16 |  |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 285.12 | 269.24 | 301.01 | 100 | 100/100 | 2/2 | 1,218.8 | 2.56395024851e-16 |  |
| [F#](languages/fsharp.md) | mixed_100 | passed | 1,758.8 | 227.57 | 3,290.0 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Fennel](languages/fennel.md) | mixed_100 | passed | 13,869.4 | 11,739.6 | 15,999.2 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 4,830.1 | -23,086.1 | 32,746.4 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | 11,308.2 | -38,918.1 | 61,534.6 | 100 | 100/100 | 2/2 | 15.62 | 6.955479802e-16 |  |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 1,528.5 | 982.85 | 2,074.2 | 100 | 100/100 | 2/2 | 46.88 | 2.56395024851e-16 |  |
| [Go](languages/go.md) | mixed_100 | passed | 14,410.1 | 12,158.5 | 16,661.6 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 43.65 | 42.74 | 44.57 | 100 | 100/100 | 2/2 | 8,648.4 | 9.27397306934e-16 |  |
| [Haskell](languages/haskell.md) | mixed_100 | passed | 5,105.4 | -14,933.8 | 25,144.6 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 2,211.0 | -1,635.1 | 6,057.0 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [Hy](languages/hy.md) | mixed_100 | passed | 499.03 | 313.73 | 684.32 | 100 | 100/100 | 2/2 | 117.2 | 2.56395024851e-16 |  |
| [J](languages/j.md) | mixed_100 | passed | 1,901.0 | 1,489.3 | 2,312.7 | 100 | 100/100 | 2/2 | 39.06 | 3.84592537277e-16 |  |
| [Janet](languages/janet.md) | mixed_100 | passed | 5,792.9 | 3,602.5 | 7,983.2 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,350.2 | 494.35 | 2,206.0 | 100 | 100/100 | 2/2 | 78.12 | 9.27397306934e-16 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 2,615.3 | 1,426.9 | 3,803.7 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [JScript](languages/jscript.md) | mixed_100 | passed | 2,275.6 | -3,682.4 | 8,233.5 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [Julia](languages/julia.md) | mixed_100 | passed | 148.05 | 126.68 | 169.41 | 100 | 100/100 | 2/2 | 656.2 | 2.56395024851e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 1,097.3 | 540.19 | 1,654.3 | 100 | 100/100 | 2/2 | 117.2 | 9.27397306934e-16 |  |
| [LiveScript](languages/livescript.md) | mixed_100 | passed | 2,682.3 | 1,789.8 | 3,574.9 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [Lua](languages/lua.md) | mixed_100 | passed | 14,826.7 | 13,674.5 | 15,978.8 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [Neko](languages/neko.md) | mixed_100 | passed | 4,344.2 | -1,265.2 | 9,953.7 | 100 | 100/100 | 2/2 | 0.000 | 3.71068841692e-15 |  |
| [Nim](languages/nim.md) | mixed_100 | passed | 15,106.2 | 13,108.7 | 17,103.8 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Odin](languages/odin.md) | mixed_100 | passed | 14,279.7 | 7,983.6 | 20,575.8 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 7,358.5 | 5,044.1 | 9,673.0 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Perl](languages/perl.md) | mixed_100 | passed | 3,429.2 | 1,472.9 | 5,385.4 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [PHP](languages/php.md) | mixed_100 | passed | 3,105.2 | -4,088.4 | 10,298.8 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 212.65 | 195.38 | 229.93 | 100 | 100/100 | 2/2 | 968.8 | 9.27397306934e-16 |  |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 1,228.2 | 789.96 | 1,666.4 | 100 | 100/100 | 2/2 | 70.31 | 2.56395024851e-16 |  |
| [PureScript](languages/purescript.md) | mixed_100 | passed | 1,356.1 | -136.30 | 2,848.6 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Python](languages/python.md) | mixed_100 | passed | 2,158.4 | 1,045.9 | 3,270.8 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [R](languages/r.md) | mixed_100 | passed | 334.25 | 283.68 | 384.83 | 100 | 100/100 | 2/2 | 226.6 | 2.56395024851e-16 |  |
| [Racket](languages/racket.md) | mixed_100 | passed | 438.38 | 398.80 | 477.96 | 100 | 100/100 | 2/2 | 203.1 | 9.27397306934e-16 |  |
| [Raku](languages/raku.md) | mixed_100 | passed | 103.37 | 91.70 | 115.05 | 100 | 100/100 | 2/2 | 1,328.1 | 8.11472643567e-16 |  |
| [ReScript](languages/rescript.md) | mixed_100 | passed | 2,270.4 | -1,125.3 | 5,666.1 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 596.98 | 532.22 | 661.73 | 100 | 100/100 | 2/2 | 140.6 | 2.56395024851e-16 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 14,012.6 | 7,571.7 | 20,453.4 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Scala](languages/scala.md) | mixed_100 | passed | 556.05 | 220.01 | 892.09 | 100 | 100/100 | 2/2 | 203.1 | 9.27397306934e-16 |  |
| [Tcl](languages/tcl.md) | mixed_100 | passed | 5,068.2 | 1,189.1 | 8,947.3 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,367.8 | 65.42 | 2,670.1 | 100 | 100/100 | 2/2 | 54.69 | 2.56395024851e-16 |  |
| [V](languages/v.md) | mixed_100 | passed | 9,132.1 | 4,547.9 | 13,716.3 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 2,006.1 | 1,753.3 | 2,258.9 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 2,502.5 | 983.82 | 4,021.3 | 100 | 100/100 | 2/2 | 31.25 | 3.71068841692e-15 |  |
| [Wren](languages/wren.md) | mixed_100 | passed | 420.37 | 336.98 | 503.75 | 100 | 100/100 | 2/2 | 273.4 | 4.23272269133e-14 |  |
| [Zig](languages/zig.md) | mixed_100 | passed | 15,091.1 | 13,073.0 | 17,109.3 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Ada](languages/ada.md) | mixed_1000 | passed | 39,798.6 | 6,924.9 | 72,672.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.67376193608e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 10,571.3 | 7,936.5 | 13,206.2 | 1,000 | 1000/1000 | 2/2 | 62.50 | 9.02071241352e-15 |  |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 4,641.2 | 3,906.4 | 5,376.0 | 1,000 | 1000/1000 | 2/2 | 203.1 | 9.02071241352e-15 |  |
| [AWK](languages/awk.md) | mixed_1000 | passed | 18,777.9 | 16,799.3 | 20,756.5 | 1,000 | 1000/1000 | 2/2 | 39.06 | 9.02071241352e-15 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 18,247.6 | 6,506.5 | 29,988.7 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 48,343.9 | -155,191.5 | 251,879.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [C](languages/c.md) | mixed_1000 | passed | 53,526.9 | -132,254.0 | 239,307.8 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [Civet](languages/civet.md) | mixed_1000 | passed | 23,909.3 | 15,447.6 | 32,370.9 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 21,520.1 | 10,940.5 | 32,099.8 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [COBOL](languages/cobol.md) | mixed_1000 | passed | 6,204.7 | 5,420.0 | 6,989.4 | 1,000 | 1000/1000 | 2/2 | 148.4 | 1.44328993201e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 23,386.2 | 676.52 | 46,095.9 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Crystal](languages/crystal.md) | mixed_1000 | passed | 36,082.8 | -73,510.4 | 145,675.9 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [D](languages/d.md) | mixed_1000 | passed | 48,497.1 | -16,382.7 | 113,376.8 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Dart](languages/dart.md) | mixed_1000 | passed | 40,662.2 | 28,765.0 | 52,559.4 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 1,618.0 | 1,451.3 | 1,784.8 | 1,000 | 1000/1000 | 2/2 | 2,640.6 | 9.02071241352e-15 |  |
| [Elm](languages/elm.md) | mixed_1000 | passed | 9,073.5 | 9,039.4 | 9,107.5 | 1,000 | 1000/1000 | 2/2 | 93.75 | 9.02071241352e-15 |  |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 2,688.8 | 1,980.9 | 3,396.8 | 1,000 | 1000/1000 | 2/2 | 1,429.7 | 8.881784197e-16 |  |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 16,167.0 | 11,896.5 | 20,437.6 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 44,520.7 | -60,085.9 | 149,127.4 | 1,000 | 1000/1000 | 2/2 | 0.000 | 9.02071241352e-15 |  |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 12,598.6 | -6,193.4 | 31,390.6 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.881784197e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 54,137.8 | 42,289.5 | 65,986.2 | 1,000 | 1000/1000 | 2/2 | 0.000 | 9.02071241352e-15 |  |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 9,944.4 | 9,550.4 | 10,338.4 | 1,000 | 1000/1000 | 2/2 | 117.2 | 8.881784197e-16 |  |
| [Go](languages/go.md) | mixed_1000 | passed | 59,965.4 | 42,548.5 | 77,382.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 360.65 | 354.24 | 367.06 | 1,000 | 1000/1000 | 2/2 | 9,906.2 | 9.02071241352e-15 |  |
| [Haskell](languages/haskell.md) | mixed_1000 | passed | 25,670.3 | 23,056.8 | 28,283.7 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 20,465.7 | -14,798.7 | 55,730.1 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [Hy](languages/hy.md) | mixed_1000 | passed | 4,796.5 | 4,454.4 | 5,138.7 | 1,000 | 1000/1000 | 2/2 | 117.2 | 8.881784197e-16 |  |
| [J](languages/j.md) | mixed_1000 | passed | 11,098.4 | 4,812.0 | 17,384.7 | 1,000 | 1000/1000 | 2/2 | 70.31 | 1.09289400395e-14 |  |
| [Janet](languages/janet.md) | mixed_1000 | passed | 37,021.2 | 31,746.1 | 42,296.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 10,943.1 | -2,034.0 | 23,920.1 | 1,000 | 1000/1000 | 2/2 | 101.6 | 9.02071241352e-15 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 20,654.9 | 13,820.7 | 27,489.2 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 14,484.7 | 12,266.1 | 16,703.3 | 1,000 | 1000/1000 | 2/2 | 46.88 | 9.02071241352e-15 |  |
| [Julia](languages/julia.md) | mixed_1000 | passed | 1,445.5 | 1,283.3 | 1,607.6 | 1,000 | 1000/1000 | 2/2 | 671.9 | 8.881784197e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 7,586.7 | 6,840.3 | 8,333.0 | 1,000 | 1000/1000 | 2/2 | 140.6 | 9.02071241352e-15 |  |
| [LiveScript](languages/livescript.md) | mixed_1000 | passed | 19,694.9 | -14,221.7 | 53,611.5 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [Lua](languages/lua.md) | mixed_1000 | passed | 56,268.6 | 45,827.2 | 66,710.0 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Neko](languages/neko.md) | mixed_1000 | passed | 45,584.7 | 21,201.2 | 69,968.1 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Nim](languages/nim.md) | mixed_1000 | passed | 46,706.0 | -183,818.8 | 277,230.8 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Odin](languages/odin.md) | mixed_1000 | passed | 53,174.4 | -55,006.3 | 161,355.1 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 42,083.0 | -140,176.0 | 224,341.9 | 1,000 | 1000/1000 | 2/2 | 7.81 | 7.77156117238e-16 |  |
| [Perl](languages/perl.md) | mixed_1000 | passed | 18,895.7 | 10,539.7 | 27,251.7 | 1,000 | 1000/1000 | 2/2 | 39.06 | 8.881784197e-16 |  |
| [PHP](languages/php.md) | mixed_1000 | passed | 23,091.7 | 22,264.8 | 23,918.6 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 751.23 | 746.98 | 755.48 | 1,000 | 1000/1000 | 2/2 | 1,960.9 | 9.02071241352e-15 |  |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 10,203.0 | 7,288.9 | 13,117.1 | 1,000 | 1000/1000 | 2/2 | 78.12 | 8.881784197e-16 |  |
| [PureScript](languages/purescript.md) | mixed_1000 | passed | 9,832.1 | 8,133.9 | 11,530.4 | 1,000 | 1000/1000 | 2/2 | 101.6 | 8.881784197e-16 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 15,723.4 | 10,446.4 | 21,000.4 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [R](languages/r.md) | mixed_1000 | passed | 2,047.2 | 1,233.8 | 2,860.6 | 1,000 | 1000/1000 | 2/2 | 398.4 | 8.881784197e-16 |  |
| [Racket](languages/racket.md) | mixed_1000 | passed | 3,908.4 | 3,087.7 | 4,729.1 | 1,000 | 1000/1000 | 2/2 | 203.1 | 9.02071241352e-15 |  |
| [Raku](languages/raku.md) | mixed_1000 | passed | 675.24 | 596.33 | 754.14 | 1,000 | 1000/1000 | 2/2 | 1,562.5 | 9.02071241352e-15 |  |
| [ReScript](languages/rescript.md) | mixed_1000 | passed | 18,146.9 | -4,455.9 | 40,749.8 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 5,641.5 | 5,396.4 | 5,886.7 | 1,000 | 1000/1000 | 2/2 | 171.9 | 8.881784197e-16 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 65,616.3 | 29,324.5 | 101,908.1 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Scala](languages/scala.md) | mixed_1000 | passed | 4,592.5 | 3,510.0 | 5,675.0 | 1,000 | 1000/1000 | 2/2 | 312.5 | 9.02071241352e-15 |  |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 20,558.9 | -17,555.2 | 58,672.9 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 11,685.3 | 4,105.1 | 19,265.4 | 1,000 | 1000/1000 | 2/2 | 101.6 | 8.881784197e-16 |  |
| [V](languages/v.md) | mixed_1000 | passed | 38,182.6 | -66,849.3 | 143,214.5 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 18,115.1 | 16,835.9 | 19,394.3 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 12,767.8 | 11,892.8 | 13,642.9 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.67376193608e-15 |  |
| [Wren](languages/wren.md) | mixed_1000 | passed | 3,617.8 | 2,622.7 | 4,613.0 | 1,000 | 1000/1000 | 2/2 | 304.7 | 4.51833692412e-14 |  |
| [Zig](languages/zig.md) | mixed_1000 | passed | 49,957.9 | -195,911.7 | 295,827.4 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Ada](languages/ada.md) | nested_100 | passed | 15,283.3 | 12,706.1 | 17,860.4 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 2,048.0 | 727.29 | 3,368.8 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 1,242.2 | -761.80 | 3,246.3 | 100 | 100/100 | 2/2 | 70.31 | 7.1054273576e-16 |  |
| [AWK](languages/awk.md) | nested_100 | passed | 3,972.6 | -163.21 | 8,108.4 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,983.8 | 205.55 | 3,762.0 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 10,754.2 | 9,376.7 | 12,131.7 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [C](languages/c.md) | nested_100 | passed | 15,716.5 | 12,114.6 | 19,318.4 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Civet](languages/civet.md) | nested_100 | passed | 2,229.9 | -1,529.2 | 5,989.1 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Clojure](languages/clojure.md) | nested_100 | passed | 3,935.0 | 1,071.1 | 6,798.9 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [COBOL](languages/cobol.md) | nested_100 | passed | 2,072.9 | -397.15 | 4,543.0 | 100 | 100/100 | 2/2 | 23.44 | 9.96379606644e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 2,447.0 | -2,077.9 | 6,971.9 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Crystal](languages/crystal.md) | nested_100 | passed | 7,224.1 | -14,269.8 | 28,718.1 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [D](languages/d.md) | nested_100 | passed | 5,624.7 | -19,439.1 | 30,688.5 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Dart](languages/dart.md) | nested_100 | passed | 6,043.6 | 233.63 | 11,853.6 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Elixir](languages/elixir.md) | nested_100 | passed | 164.38 | 135.91 | 192.86 | 100 | 100/100 | 2/2 | 3,093.8 | 7.1054273576e-16 |  |
| [Elm](languages/elm.md) | nested_100 | passed | 1,575.0 | 277.99 | 2,871.9 | 100 | 100/100 | 2/2 | 78.12 | 8.72596342162e-16 |  |
| [Erlang](languages/erlang.md) | nested_100 | passed | 284.50 | 216.98 | 352.01 | 100 | 100/100 | 2/2 | 1,656.2 | 7.1054273576e-16 |  |
| [F#](languages/fsharp.md) | nested_100 | passed | 1,878.8 | 1,498.8 | 2,258.8 | 100 | 100/100 | 2/2 | 46.88 | 7.1054273576e-16 |  |
| [Fennel](languages/fennel.md) | nested_100 | passed | 10,197.0 | 9,969.8 | 10,424.3 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Fortran](languages/fortran.md) | nested_100 | passed | 4,931.4 | 4,832.0 | 5,030.7 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | 14,986.7 | 13,716.8 | 16,256.5 | 100 | 100/100 | 2/2 | — | 8.28966525053e-16 |  |
| [Gleam](languages/gleam.md) | nested_100 | passed | 1,416.1 | -182.55 | 3,014.8 | 100 | 100/100 | 2/2 | 54.69 | 7.1054273576e-16 |  |
| [Go](languages/go.md) | nested_100 | passed | 7,268.5 | -32,907.9 | 47,444.9 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Groovy](languages/groovy.md) | nested_100 | passed | 42.36 | 40.53 | 44.19 | 100 | 100/100 | 2/2 | 9,046.9 | 7.1054273576e-16 |  |
| [Haskell](languages/haskell.md) | nested_100 | passed | 7,070.4 | 6,936.4 | 7,204.4 | 100 | 100/100 | 2/2 | 0.000 | 8.28966525053e-16 |  |
| [Haxe](languages/haxe.md) | nested_100 | passed | 2,533.2 | 1,584.0 | 3,482.4 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [Hy](languages/hy.md) | nested_100 | passed | 492.84 | 461.35 | 524.33 | 100 | 100/100 | 2/2 | 148.4 | 7.1054273576e-16 |  |
| [J](languages/j.md) | nested_100 | passed | 1,679.9 | 299.88 | 3,059.9 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [Janet](languages/janet.md) | nested_100 | passed | 5,655.0 | -20,729.7 | 32,039.8 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,232.4 | 826.79 | 1,637.9 | 100 | 100/100 | 2/2 | 54.69 | 7.1054273576e-16 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 2,690.3 | 2,599.9 | 2,780.7 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [JScript](languages/jscript.md) | nested_100 | passed | 2,231.6 | -1,972.2 | 6,435.4 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Julia](languages/julia.md) | nested_100 | passed | 145.96 | 144.63 | 147.28 | 100 | 100/100 | 2/2 | 625.0 | 7.1054273576e-16 |  |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 944.16 | 226.09 | 1,662.2 | 100 | 100/100 | 2/2 | 125.0 | 7.1054273576e-16 |  |
| [LiveScript](languages/livescript.md) | nested_100 | passed | 2,203.6 | -37.45 | 4,444.7 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Lua](languages/lua.md) | nested_100 | passed | 10,075.9 | 9,579.3 | 10,572.6 | 100 | 100/100 | 2/2 | 0.000 | 4.44870120262e-15 |  |
| [Neko](languages/neko.md) | nested_100 | passed | 6,774.9 | 5,998.4 | 7,551.4 | 100 | 100/100 | 2/2 | 0.000 | 4.44870120262e-15 |  |
| [Nim](languages/nim.md) | nested_100 | passed | 14,329.6 | -734.37 | 29,393.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Odin](languages/odin.md) | nested_100 | passed | 14,009.8 | 8,596.8 | 19,422.9 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Pascal](languages/pascal.md) | nested_100 | passed | 6,489.4 | -8,594.8 | 21,573.7 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Perl](languages/perl.md) | nested_100 | passed | 3,230.2 | 1,361.7 | 5,098.7 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [PHP](languages/php.md) | nested_100 | passed | 3,282.4 | 2,041.1 | 4,523.8 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 171.93 | 164.93 | 178.93 | 100 | 100/100 | 2/2 | 1,093.8 | 7.1054273576e-16 |  |
| [Prolog](languages/prolog.md) | nested_100 | passed | 1,221.1 | 1,012.9 | 1,429.3 | 100 | 100/100 | 2/2 | 62.50 | 7.1054273576e-16 |  |
| [PureScript](languages/purescript.md) | nested_100 | passed | 1,482.5 | 850.04 | 2,115.0 | 100 | 100/100 | 2/2 | 70.31 | 7.1054273576e-16 |  |
| [Python](languages/python.md) | nested_100 | passed | 1,690.2 | -3,154.2 | 6,534.7 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [R](languages/r.md) | nested_100 | passed | 328.36 | 319.98 | 336.74 | 100 | 100/100 | 2/2 | 273.4 | 7.1054273576e-16 |  |
| [Racket](languages/racket.md) | nested_100 | passed | 432.75 | 329.21 | 536.30 | 100 | 100/100 | 2/2 | 218.8 | 7.1054273576e-16 |  |
| [Raku](languages/raku.md) | nested_100 | passed | 98.01 | 92.59 | 103.43 | 100 | 100/100 | 2/2 | 1,414.1 | 7.47939721853e-16 |  |
| [ReScript](languages/rescript.md) | nested_100 | passed | 2,524.7 | 1,969.7 | 3,079.8 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Ruby](languages/ruby.md) | nested_100 | passed | 604.65 | 532.17 | 677.13 | 100 | 100/100 | 2/2 | 132.8 | 7.1054273576e-16 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 8,814.9 | -54,099.3 | 71,729.1 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Scala](languages/scala.md) | nested_100 | passed | 552.82 | 456.31 | 649.33 | 100 | 100/100 | 2/2 | 242.2 | 7.1054273576e-16 |  |
| [Tcl](languages/tcl.md) | nested_100 | passed | 4,826.1 | 3,932.3 | 5,720.0 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,416.1 | 1,415.3 | 1,416.8 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [V](languages/v.md) | nested_100 | passed | 9,448.5 | 7,228.2 | 11,668.8 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 2,027.7 | 1,937.5 | 2,117.9 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 2,410.9 | 2,229.7 | 2,592.1 | 100 | 100/100 | 2/2 | 15.62 | 4.44870120262e-15 |  |
| [Wren](languages/wren.md) | nested_100 | passed | 425.17 | 423.17 | 427.17 | 100 | 100/100 | 2/2 | 296.9 | 3.28480412269e-14 |  |
| [Zig](languages/zig.md) | nested_100 | passed | 13,136.5 | 8,169.0 | 18,103.9 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Ada](languages/ada.md) | precision_50 | passed | 6,002.0 | -12,395.0 | 24,399.0 | 50 | 50/50 | 2/2 | — | 3.61121265497e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 1,335.6 | 337.13 | 2,334.0 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 1,281.8 | 419.14 | 2,144.4 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [AWK](languages/awk.md) | precision_50 | passed | 2,789.2 | 1,753.7 | 3,824.8 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 1,048.4 | -499.33 | 2,596.1 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 7,452.3 | 6,727.0 | 8,177.7 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [C](languages/c.md) | precision_50 | passed | 8,050.4 | 6,624.4 | 9,476.3 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Civet](languages/civet.md) | precision_50 | passed | 1,299.7 | -131.34 | 2,730.8 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [Clojure](languages/clojure.md) | precision_50 | passed | 2,339.2 | 1,573.7 | 3,104.7 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [COBOL](languages/cobol.md) | precision_50 | passed | 1,761.5 | -696.19 | 4,219.2 | 50 | 50/50 | 2/2 | 23.44 | 1.11022280258e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 1,358.7 | 1,045.9 | 1,671.6 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Crystal](languages/crystal.md) | precision_50 | passed | 3,713.4 | 2,313.3 | 5,113.6 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [D](languages/d.md) | precision_50 | passed | 3,604.8 | -3,763.7 | 10,973.4 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Dart](languages/dart.md) | precision_50 | passed | 2,817.0 | 2,695.6 | 2,938.4 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [Elixir](languages/elixir.md) | precision_50 | passed | 85.27 | 79.52 | 91.02 | 50 | 50/50 | 2/2 | 3,234.4 | 2.22044604925e-16 |  |
| [Elm](languages/elm.md) | precision_50 | passed | 977.99 | 650.80 | 1,305.2 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Erlang](languages/erlang.md) | precision_50 | passed | 140.44 | 111.04 | 169.84 | 50 | 50/50 | 2/2 | 937.5 | 2.22044604925e-16 |  |
| [F#](languages/fsharp.md) | precision_50 | passed | 943.45 | 731.63 | 1,155.3 | 50 | 50/50 | 2/2 | 46.88 | 2.22044604925e-16 |  |
| [Fennel](languages/fennel.md) | precision_50 | passed | 6,948.2 | 6,709.6 | 7,186.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Fortran](languages/fortran.md) | precision_50 | passed | 2,581.9 | 94.99 | 5,068.9 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | 7,305.3 | 5,095.3 | 9,515.3 | 50 | 50/50 | 2/2 | — | 3.88578058619e-16 |  |
| [Gleam](languages/gleam.md) | precision_50 | passed | 765.24 | 131.09 | 1,399.4 | 50 | 50/50 | 2/2 | 54.69 | 2.22044604925e-16 |  |
| [Go](languages/go.md) | precision_50 | passed | 6,903.5 | 5,339.2 | 8,467.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Groovy](languages/groovy.md) | precision_50 | passed | 23.41 | 11.49 | 35.33 | 50 | 50/50 | 2/2 | 8,156.2 | 2.22044604925e-16 |  |
| [Haskell](languages/haskell.md) | precision_50 | passed | 2,638.4 | -3,707.5 | 8,984.3 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Haxe](languages/haxe.md) | precision_50 | passed | 1,267.2 | 1,137.5 | 1,396.9 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [Hy](languages/hy.md) | precision_50 | passed | 244.97 | 159.73 | 330.22 | 50 | 50/50 | 2/2 | 109.4 | 2.22044604925e-16 |  |
| [J](languages/j.md) | precision_50 | passed | 1,036.0 | 668.54 | 1,403.4 | 50 | 50/50 | 2/2 | 46.88 | 2.22044604925e-16 |  |
| [Janet](languages/janet.md) | precision_50 | passed | 3,902.3 | 3,464.3 | 4,340.3 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Java](languages/java.md) | precision_50 | passed | 834.64 | 624.24 | 1,045.1 | 50 | 50/50 | 2/2 | 54.69 | 2.22044604925e-16 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 1,159.6 | -1,417.4 | 3,736.7 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [JScript](languages/jscript.md) | precision_50 | passed | 1,298.9 | -586.86 | 3,184.6 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Julia](languages/julia.md) | precision_50 | passed | 73.30 | 67.38 | 79.21 | 50 | 50/50 | 2/2 | 617.2 | 2.22044604925e-16 |  |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 584.76 | 221.81 | 947.71 | 50 | 50/50 | 2/2 | 132.8 | 2.22044604925e-16 |  |
| [LiveScript](languages/livescript.md) | precision_50 | passed | 1,221.2 | 5.73 | 2,436.6 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Lua](languages/lua.md) | precision_50 | passed | 7,210.1 | 6,620.2 | 7,799.9 | 50 | 50/50 | 2/2 | — | 3.4542034091e-15 |  |
| [Neko](languages/neko.md) | precision_50 | passed | 4,020.7 | -2,532.6 | 10,574.1 | 50 | 50/50 | 2/2 | 0.000 | 3.4542034091e-15 |  |
| [Nim](languages/nim.md) | precision_50 | passed | 7,730.1 | 6,482.9 | 8,977.4 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Odin](languages/odin.md) | precision_50 | passed | 7,185.8 | 5,672.6 | 8,699.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Pascal](languages/pascal.md) | precision_50 | passed | 5,434.1 | 4,941.8 | 5,926.3 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Perl](languages/perl.md) | precision_50 | passed | 1,599.1 | -1,242.7 | 4,440.8 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [PHP](languages/php.md) | precision_50 | passed | 1,836.4 | 1,417.7 | 2,255.2 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 133.69 | 123.83 | 143.55 | 50 | 50/50 | 2/2 | 796.9 | 2.22044604925e-16 |  |
| [Prolog](languages/prolog.md) | precision_50 | passed | 576.76 | -85.41 | 1,238.9 | 50 | 50/50 | 2/2 | 78.12 | 2.22044604925e-16 |  |
| [PureScript](languages/purescript.md) | precision_50 | passed | 739.07 | -292.68 | 1,770.8 | 50 | 50/50 | 2/2 | 93.75 | 2.22044604925e-16 |  |
| [Python](languages/python.md) | precision_50 | passed | 994.50 | 272.46 | 1,716.5 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [R](languages/r.md) | precision_50 | passed | 178.28 | 171.93 | 184.63 | 50 | 50/50 | 2/2 | 210.9 | 2.22044604925e-16 |  |
| [Racket](languages/racket.md) | precision_50 | passed | 220.80 | 145.02 | 296.59 | 50 | 50/50 | 2/2 | 250.0 | 2.22044604925e-16 |  |
| [Raku](languages/raku.md) | precision_50 | passed | 53.92 | 45.08 | 62.76 | 50 | 50/50 | 2/2 | 1,273.4 | 2.22044604925e-16 |  |
| [ReScript](languages/rescript.md) | precision_50 | passed | 1,217.9 | 726.22 | 1,709.6 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [Ruby](languages/ruby.md) | precision_50 | passed | 302.45 | 268.10 | 336.79 | 50 | 50/50 | 2/2 | 148.4 | 2.22044604925e-16 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 7,204.6 | 6,524.7 | 7,884.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Scala](languages/scala.md) | precision_50 | passed | 294.54 | 121.11 | 467.97 | 50 | 50/50 | 2/2 | 148.4 | 2.22044604925e-16 |  |
| [Tcl](languages/tcl.md) | precision_50 | passed | 2,814.4 | 2,404.6 | 3,224.2 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 715.24 | 704.07 | 726.42 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [V](languages/v.md) | precision_50 | passed | 4,058.1 | -20,779.3 | 28,895.4 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 983.31 | 774.59 | 1,192.0 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 1,357.9 | 841.58 | 1,874.1 | 50 | 50/50 | 2/2 | 31.25 | 3.4542034091e-15 |  |
| [Wren](languages/wren.md) | precision_50 | passed | 209.17 | 152.62 | 265.71 | 50 | 50/50 | 2/2 | 289.1 | 2.13246672862e-14 |  |
| [Zig](languages/zig.md) | precision_50 | passed | 5,892.7 | -6,854.1 | 18,639.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Ada](languages/ada.md) | single | passed | 141.93 | -124.01 | 407.87 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 29.28 | -4.63 | 63.20 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [AutoIt](languages/autoit.md) | single | passed | 28.92 | 0.71 | 57.13 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [AWK](languages/awk.md) | single | passed | 53.14 | 20.90 | 85.37 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [C#](languages/csharp.md) | single | passed | 21.98 | 16.41 | 27.54 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [C++](languages/cpp.md) | single | passed | 118.83 | -394.92 | 632.57 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [C](languages/c.md) | single | passed | 129.94 | -278.46 | 538.34 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Civet](languages/civet.md) | single | passed | 27.72 | 15.91 | 39.52 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Clojure](languages/clojure.md) | single | passed | 43.61 | -27.28 | 114.50 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [COBOL](languages/cobol.md) | single | passed | 60.61 | -33.35 | 154.57 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 25.56 | -31.82 | 82.95 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Crystal](languages/crystal.md) | single | passed | 61.50 | -90.71 | 213.71 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [D](languages/d.md) | single | passed | 62.35 | -220.08 | 344.78 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Dart](languages/dart.md) | single | passed | 54.50 | -110.32 | 219.32 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Elixir](languages/elixir.md) | single | passed | 1.68 | 1.49 | 1.87 | 1 | 1/1 | 2/2 | 3,101.6 | 0.0 |  |
| [Elm](languages/elm.md) | single | passed | 23.96 | -2.02 | 49.94 | 1 | 1/1 | 2/2 | 46.88 | 0.0 |  |
| [Erlang](languages/erlang.md) | single | passed | 2.83 | 2.61 | 3.05 | 1 | 1/1 | 2/2 | 1,617.2 | 0.0 |  |
| [F#](languages/fsharp.md) | single | passed | 18.26 | 1.99 | 34.54 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Fennel](languages/fennel.md) | single | passed | 132.69 | 57.89 | 207.49 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Fortran](languages/fortran.md) | single | passed | 49.53 | -24.96 | 124.03 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [FreeBASIC](languages/freebasic.md) | single | passed | 128.50 | -281.11 | 538.12 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Gleam](languages/gleam.md) | single | passed | 13.73 | -16.30 | 43.77 | 1 | 1/1 | 2/2 | 54.69 | 0.0 |  |
| [Go](languages/go.md) | single | passed | 76.19 | -118.34 | 270.71 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Groovy](languages/groovy.md) | single | passed | 0.46 | 0.45 | 0.48 | 1 | 1/1 | 2/2 | 8,437.5 | 0.0 |  |
| [Haskell](languages/haskell.md) | single | passed | 63.72 | -48.27 | 175.72 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Haxe](languages/haxe.md) | single | passed | 25.20 | 18.17 | 32.23 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Hy](languages/hy.md) | single | passed | 4.55 | -0.34 | 9.44 | 1 | 1/1 | 2/2 | 132.8 | 0.0 |  |
| [J](languages/j.md) | single | passed | 18.33 | 6.82 | 29.83 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Janet](languages/janet.md) | single | passed | 75.67 | 38.70 | 112.65 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Java](languages/java.md) | single | passed | 19.41 | 13.42 | 25.40 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [JavaScript](languages/javascript.md) | single | passed | 27.00 | 16.49 | 37.51 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [JScript](languages/jscript.md) | single | passed | 26.27 | -1.42 | 53.96 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Julia](languages/julia.md) | single | passed | 1.47 | 1.13 | 1.82 | 1 | 1/1 | 2/2 | 640.6 | 0.0 |  |
| [Kotlin](languages/kotlin.md) | single | passed | 12.41 | 12.22 | 12.61 | 1 | 1/1 | 2/2 | 70.31 | 0.0 |  |
| [LiveScript](languages/livescript.md) | single | passed | 26.99 | 20.22 | 33.76 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Lua](languages/lua.md) | single | passed | 142.46 | 70.11 | 214.81 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Neko](languages/neko.md) | single | passed | 90.85 | 23.76 | 157.95 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Nim](languages/nim.md) | single | passed | 101.02 | 35.92 | 166.13 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Odin](languages/odin.md) | single | passed | 126.62 | -113.11 | 366.34 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Pascal](languages/pascal.md) | single | passed | 51.87 | -228.52 | 332.26 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Perl](languages/perl.md) | single | passed | 31.96 | -55.41 | 119.32 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [PHP](languages/php.md) | single | passed | 31.11 | 3.93 | 58.29 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.74 | 1.01 | 6.48 | 1 | 1/1 | 2/2 | 304.7 | 0.0 |  |
| [Prolog](languages/prolog.md) | single | passed | 10.07 | -24.18 | 44.32 | 1 | 1/1 | 2/2 | 70.31 | 0.0 |  |
| [PureScript](languages/purescript.md) | single | passed | 16.80 | 5.45 | 28.15 | 1 | 1/1 | 2/2 | 78.12 | 0.0 |  |
| [Python](languages/python.md) | single | passed | 22.41 | 11.81 | 33.02 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [R](languages/r.md) | single | passed | 3.88 | 3.69 | 4.07 | 1 | 1/1 | 2/2 | 218.8 | 0.0 |  |
| [Racket](languages/racket.md) | single | passed | 4.52 | 3.59 | 5.45 | 1 | 1/1 | 2/2 | 210.9 | 0.0 |  |
| [Raku](languages/raku.md) | single | passed | 1.16 | 1.02 | 1.30 | 1 | 1/1 | 2/2 | 1,203.1 | 0.0 |  |
| [ReScript](languages/rescript.md) | single | passed | 26.60 | 24.25 | 28.96 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Ruby](languages/ruby.md) | single | passed | 6.07 | 5.28 | 6.86 | 1 | 1/1 | 2/2 | 140.6 | 0.0 |  |
| [Rust](languages/rust.md) | single | passed | 100.85 | -444.29 | 646.00 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Scala](languages/scala.md) | single | passed | 5.67 | 4.43 | 6.92 | 1 | 1/1 | 2/2 | 234.4 | 0.0 |  |
| [Tcl](languages/tcl.md) | single | passed | 45.72 | -46.41 | 137.85 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [TypeScript](languages/typescript.md) | single | passed | 14.20 | 12.66 | 15.73 | 1 | 1/1 | 2/2 | 70.31 | 0.0 |  |
| [V](languages/v.md) | single | passed | 118.13 | -68.91 | 305.16 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [VB.NET](languages/vbnet.md) | single | passed | 18.10 | 1.45 | 34.74 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [VBScript](languages/vbscript.md) | single | passed | 28.45 | 2.96 | 53.95 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Wren](languages/wren.md) | single | passed | 4.29 | 3.84 | 4.73 | 1 | 1/1 | 2/2 | 289.1 | 0.0 |  |
| [Zig](languages/zig.md) | single | passed | 121.84 | -256.50 | 500.17 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Ada](languages/ada.md) | trig_100 | passed | 15,086.1 | 12,707.9 | 17,464.2 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 2,412.0 | 1,584.9 | 3,239.0 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 2,044.3 | 1,955.9 | 2,132.7 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [AWK](languages/awk.md) | trig_100 | passed | 4,832.4 | 296.80 | 9,367.9 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 2,207.0 | 824.53 | 3,589.5 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 15,145.9 | 14,436.1 | 15,855.6 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [C](languages/c.md) | trig_100 | passed | 14,621.3 | 12,076.6 | 17,166.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Civet](languages/civet.md) | trig_100 | passed | 2,615.2 | 1,103.2 | 4,127.2 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Clojure](languages/clojure.md) | trig_100 | passed | 4,450.1 | 2,729.7 | 6,170.6 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [COBOL](languages/cobol.md) | trig_100 | passed | 1,494.0 | 942.67 | 2,045.3 | 100 | 100/100 | 2/2 | 54.69 | 5.98943079061e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 2,682.9 | 1,621.6 | 3,744.1 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [Crystal](languages/crystal.md) | trig_100 | passed | 7,384.2 | 5,782.9 | 8,985.5 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [D](languages/d.md) | trig_100 | passed | 7,221.0 | -4,687.4 | 19,129.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Dart](languages/dart.md) | trig_100 | passed | 4,190.4 | -13,715.9 | 22,096.6 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Elixir](languages/elixir.md) | trig_100 | passed | 168.67 | 134.10 | 203.25 | 100 | 100/100 | 2/2 | 2,007.8 | 2.11877655631e-15 |  |
| [Elm](languages/elm.md) | trig_100 | passed | 1,839.9 | -137.99 | 3,817.8 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [Erlang](languages/erlang.md) | trig_100 | passed | 284.25 | 249.12 | 319.38 | 100 | 100/100 | 2/2 | 1,875.0 | 2.11877655631e-15 |  |
| [F#](languages/fsharp.md) | trig_100 | passed | 1,718.8 | 4.07 | 3,433.4 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [Fennel](languages/fennel.md) | trig_100 | passed | 14,088.4 | 13,988.8 | 14,188.0 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Fortran](languages/fortran.md) | trig_100 | passed | 4,246.6 | -6,244.7 | 14,737.9 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | 14,829.5 | 8,971.4 | 20,687.6 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Gleam](languages/gleam.md) | trig_100 | passed | 1,519.9 | 1,036.8 | 2,003.1 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [Go](languages/go.md) | trig_100 | passed | 9,713.9 | -48,764.1 | 68,191.8 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Groovy](languages/groovy.md) | trig_100 | passed | 45.21 | 31.55 | 58.87 | 100 | 100/100 | 2/2 | 7,757.8 | 2.11877655631e-15 |  |
| [Haskell](languages/haskell.md) | trig_100 | passed | 5,517.1 | -15,734.7 | 26,768.9 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Haxe](languages/haxe.md) | trig_100 | passed | 2,501.1 | 1,392.9 | 3,609.3 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Hy](languages/hy.md) | trig_100 | passed | 478.17 | 263.65 | 692.69 | 100 | 100/100 | 2/2 | 101.6 | 2.11877655631e-15 |  |
| [J](languages/j.md) | trig_100 | passed | 1,898.0 | 1,386.8 | 2,409.1 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [Janet](languages/janet.md) | trig_100 | passed | 7,611.9 | 5,553.7 | 9,670.2 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,674.6 | 1,032.6 | 2,316.5 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 2,173.1 | -3,896.4 | 8,242.6 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [JScript](languages/jscript.md) | trig_100 | passed | 2,689.3 | 2,597.3 | 2,781.2 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Julia](languages/julia.md) | trig_100 | passed | 148.50 | 131.46 | 165.55 | 100 | 100/100 | 2/2 | 656.2 | 2.11877655631e-15 |  |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 1,109.6 | 1,019.3 | 1,199.8 | 100 | 100/100 | 2/2 | 109.4 | 2.11877655631e-15 |  |
| [LiveScript](languages/livescript.md) | trig_100 | passed | 2,709.7 | 2,188.4 | 3,231.0 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [Lua](languages/lua.md) | trig_100 | passed | 9,112.9 | -49,796.2 | 68,021.9 | 100 | 100/100 | 2/2 | 15.62 | 2.41194357536e-15 |  |
| [Neko](languages/neko.md) | trig_100 | passed | 6,364.0 | 4,629.5 | 8,098.5 | 100 | 100/100 | 2/2 | 0.000 | 2.41194357536e-15 |  |
| [Nim](languages/nim.md) | trig_100 | passed | 14,987.9 | 14,264.3 | 15,711.4 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Odin](languages/odin.md) | trig_100 | passed | 9,833.3 | -40,911.9 | 60,578.5 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Pascal](languages/pascal.md) | trig_100 | passed | 7,850.2 | 5,917.2 | 9,783.1 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Perl](languages/perl.md) | trig_100 | passed | 3,364.2 | 2,248.4 | 4,479.9 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [PHP](languages/php.md) | trig_100 | passed | 2,948.9 | -3,121.1 | 9,018.9 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 226.27 | 209.38 | 243.16 | 100 | 100/100 | 2/2 | 960.9 | 2.11877655631e-15 |  |
| [Prolog](languages/prolog.md) | trig_100 | passed | 1,244.1 | 1,074.6 | 1,413.6 | 100 | 100/100 | 2/2 | 85.94 | 2.11877655631e-15 |  |
| [PureScript](languages/purescript.md) | trig_100 | passed | 1,449.0 | 322.68 | 2,575.3 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [Python](languages/python.md) | trig_100 | passed | 2,144.7 | 1,421.7 | 2,867.8 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [R](languages/r.md) | trig_100 | passed | 332.98 | 264.35 | 401.61 | 100 | 100/100 | 2/2 | 218.8 | 2.11877655631e-15 |  |
| [Racket](languages/racket.md) | trig_100 | passed | 428.80 | 400.68 | 456.93 | 100 | 100/100 | 2/2 | 210.9 | 2.11877655631e-15 |  |
| [Raku](languages/raku.md) | trig_100 | passed | 101.21 | 99.10 | 103.32 | 100 | 100/100 | 2/2 | 1,218.8 | 2.11877655631e-15 |  |
| [ReScript](languages/rescript.md) | trig_100 | passed | 2,547.5 | 94.18 | 5,000.9 | 100 | 100/100 | 2/2 | 54.69 | 2.11877655631e-15 |  |
| [Ruby](languages/ruby.md) | trig_100 | passed | 598.91 | 351.83 | 846.00 | 100 | 100/100 | 2/2 | 140.6 | 2.11877655631e-15 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 13,754.0 | 9,281.3 | 18,226.6 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Scala](languages/scala.md) | trig_100 | passed | 620.13 | 493.01 | 747.25 | 100 | 100/100 | 2/2 | 210.9 | 2.11877655631e-15 |  |
| [Tcl](languages/tcl.md) | trig_100 | passed | 4,011.4 | -11,957.0 | 19,979.8 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,368.7 | 688.11 | 2,049.2 | 100 | 100/100 | 2/2 | 54.69 | 2.11877655631e-15 |  |
| [V](languages/v.md) | trig_100 | passed | 9,340.8 | 8,128.1 | 10,553.6 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 1,938.6 | 1,215.3 | 2,662.0 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 2,859.1 | 2,561.4 | 3,156.8 | 100 | 100/100 | 2/2 | 31.25 | 2.41194357536e-15 |  |
| [Wren](languages/wren.md) | trig_100 | passed | 431.24 | 428.56 | 433.92 | 100 | 100/100 | 2/2 | 296.9 | 3.89541340588e-14 |  |
| [Zig](languages/zig.md) | trig_100 | passed | 14,071.3 | 12,945.5 | 15,197.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
- Repeats are sequential (never concurrent). Raw repeat summaries (duration, throughput, verified outputs, peak RSS, CPU time, exit code, status) are stored per workload in the JSON and per-language reports.
