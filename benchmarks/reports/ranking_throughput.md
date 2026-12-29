# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch). Each workload is repeated sequentially (`--repeats`; default quick 1 / dev 2 / official 5) and **every repeat is verified**. Headline value is the p50 across completed repeats; CI95 is shown where repeat count > 1 (t-distribution, small-sample caveat).
- CPU time is the psutil process-tree user+system time sampled every ~5 ms (lower bound) and may exceed 100% utilization on multi-core runs.
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | CI95 low | CI95 high | Workload | Expressions | Batch time (ms) | Verified | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 59,856.8 | 41,289.4 | 78,424.2 | mixed_1000 | 1,000 | 16.72 | 1000/1000 | 2/2 |
| 2 | [Ada](languages/ada.md) | 41,739.6 | -123,601.5 | 207,080.7 | mixed_1000 | 1,000 | 26.54 | 1000/1000 | 2/2 |
| 3 | [Lua](languages/lua.md) | 35,986.6 | 35,196.8 | 36,776.4 | mixed_1000 | 1,000 | 27.79 | 1000/1000 | 2/2 |
| 4 | [Zig](languages/zig.md) | 28,114.5 | -36,100.5 | 92,329.6 | mixed_1000 | 1,000 | 36.76 | 1000/1000 | 2/2 |
| 5 | [Odin](languages/odin.md) | 24,773.8 | -18,056.5 | 67,604.1 | mixed_1000 | 1,000 | 41.13 | 1000/1000 | 2/2 |
| 6 | [Clojure](languages/clojure.md) | 21,819.9 | -3,196.2 | 46,836.0 | mixed_1000 | 1,000 | 46.21 | 1000/1000 | 2/2 |
| 7 | [C++](languages/cpp.md) | 21,619.4 | 17,436.4 | 25,802.3 | mixed_1000 | 1,000 | 46.27 | 1000/1000 | 2/2 |
| 8 | [Go](languages/go.md) | 20,953.7 | 3,912.6 | 37,994.9 | mixed_1000 | 1,000 | 47.92 | 1000/1000 | 2/2 |
| 9 | [V](languages/v.md) | 20,668.4 | 11,152.6 | 30,184.3 | mixed_1000 | 1,000 | 48.45 | 1000/1000 | 2/2 |
| 10 | [Nim](languages/nim.md) | 19,423.5 | -49,601.9 | 88,449.0 | mixed_1000 | 1,000 | 55.85 | 1000/1000 | 2/2 |
| 11 | [Dart](languages/dart.md) | 18,868.5 | -38,566.7 | 76,303.6 | mixed_1000 | 1,000 | 56.23 | 1000/1000 | 2/2 |
| 12 | [Neko](languages/neko.md) | 18,534.7 | 11,850.5 | 25,218.9 | mixed_1000 | 1,000 | 54.00 | 1000/1000 | 2/2 |
| 13 | [CoffeeScript](languages/coffeescript.md) | 18,326.1 | 10,195.0 | 26,457.2 | mixed_1000 | 1,000 | 54.63 | 1000/1000 | 2/2 |
| 14 | [Rust](languages/rust.md) | 17,760.8 | -25,871.1 | 61,392.7 | mixed_1000 | 1,000 | 58.49 | 1000/1000 | 2/2 |
| 15 | [C#](languages/csharp.md) | 17,482.3 | 17,290.5 | 17,674.2 | mixed_1000 | 1,000 | 57.20 | 1000/1000 | 2/2 |
| 16 | [Janet](languages/janet.md) | 17,139.2 | 11,596.5 | 22,681.9 | mixed_1000 | 1,000 | 58.38 | 1000/1000 | 2/2 |
| 17 | [LiveScript](languages/livescript.md) | 16,838.0 | 10,275.0 | 23,401.1 | mixed_1000 | 1,000 | 59.45 | 1000/1000 | 2/2 |
| 18 | [Haxe](languages/haxe.md) | 16,452.3 | 11,454.3 | 21,450.4 | mixed_1000 | 1,000 | 60.82 | 1000/1000 | 2/2 |
| 19 | [FreeBASIC](languages/freebasic.md) | 16,346.6 | -3,480.7 | 36,173.9 | mixed_1000 | 1,000 | 61.74 | 1000/1000 | 2/2 |
| 20 | [ReScript](languages/rescript.md) | 16,283.5 | -1,277.4 | 33,844.5 | mixed_1000 | 1,000 | 61.86 | 1000/1000 | 2/2 |
| 21 | [Crystal](languages/crystal.md) | 15,712.7 | -59,101.8 | 90,527.2 | mixed_1000 | 1,000 | 74.04 | 1000/1000 | 2/2 |
| 22 | [Fennel](languages/fennel.md) | 14,961.4 | -17,310.5 | 47,233.2 | mixed_1000 | 1,000 | 68.82 | 1000/1000 | 2/2 |
| 23 | [D](languages/d.md) | 14,940.6 | -30,099.6 | 59,980.8 | mixed_1000 | 1,000 | 70.92 | 1000/1000 | 2/2 |
| 24 | [Pascal](languages/pascal.md) | 14,344.0 | 13,848.1 | 14,839.9 | mixed_1000 | 1,000 | 69.72 | 1000/1000 | 2/2 |
| 25 | [Perl](languages/perl.md) | 14,306.1 | -610.84 | 29,223.0 | mixed_1000 | 1,000 | 70.37 | 1000/1000 | 2/2 |
| 26 | [VB.NET](languages/vbnet.md) | 14,288.1 | -6,319.6 | 34,895.8 | mixed_1000 | 1,000 | 70.90 | 1000/1000 | 2/2 |
| 27 | [Tcl](languages/tcl.md) | 13,683.3 | -11,568.9 | 38,935.5 | mixed_1000 | 1,000 | 74.66 | 1000/1000 | 2/2 |
| 28 | [JavaScript](languages/javascript.md) | 13,155.9 | -75.37 | 26,387.1 | mixed_1000 | 1,000 | 76.49 | 1000/1000 | 2/2 |
| 29 | [Python](languages/python.md) | 12,173.1 | 7,746.2 | 16,600.1 | mixed_1000 | 1,000 | 82.22 | 1000/1000 | 2/2 |
| 30 | [PHP](languages/php.md) | 11,518.9 | -2,278.0 | 25,315.9 | mixed_1000 | 1,000 | 87.59 | 1000/1000 | 2/2 |
| 31 | [AutoHotkey](languages/autohotkey.md) | 11,073.5 | 4,620.7 | 17,526.3 | mixed_1000 | 1,000 | 90.50 | 1000/1000 | 2/2 |
| 32 | [Fortran](languages/fortran.md) | 10,259.7 | 2,570.6 | 17,948.8 | mixed_1000 | 1,000 | 97.81 | 1000/1000 | 2/2 |
| 33 | [TypeScript](languages/typescript.md) | 10,104.0 | 9,147.1 | 11,061.0 | mixed_1000 | 1,000 | 98.98 | 1000/1000 | 2/2 |
| 34 | [F#](languages/fsharp.md) | 9,888.4 | 3,245.6 | 16,531.2 | mixed_1000 | 1,000 | 101.4 | 1000/1000 | 2/2 |
| 35 | [VBScript](languages/vbscript.md) | 9,670.4 | 3,052.2 | 16,288.6 | mixed_1000 | 1,000 | 103.7 | 1000/1000 | 2/2 |
| 36 | [J](languages/j.md) | 9,481.6 | 9,070.0 | 9,893.2 | mixed_1000 | 1,000 | 105.5 | 1000/1000 | 2/2 |
| 37 | [PureScript](languages/purescript.md) | 9,166.0 | 2,008.6 | 16,323.4 | mixed_1000 | 1,000 | 109.5 | 1000/1000 | 2/2 |
| 38 | [JScript](languages/jscript.md) | 8,981.8 | -9,215.4 | 27,179.0 | mixed_1000 | 1,000 | 114.2 | 1000/1000 | 2/2 |
| 39 | [Prolog](languages/prolog.md) | 8,974.8 | 6,638.6 | 11,311.1 | mixed_1000 | 1,000 | 111.5 | 1000/1000 | 2/2 |
| 40 | [Gleam](languages/gleam.md) | 8,606.5 | 7,415.8 | 9,797.3 | mixed_1000 | 1,000 | 116.2 | 1000/1000 | 2/2 |
| 41 | [Elm](languages/elm.md) | 8,193.8 | 923.31 | 15,464.2 | mixed_1000 | 1,000 | 122.6 | 1000/1000 | 2/2 |
| 42 | [Java](languages/java.md) | 7,565.7 | 3,149.5 | 11,981.9 | mixed_1000 | 1,000 | 132.5 | 1000/1000 | 2/2 |
| 43 | [Kotlin](languages/kotlin.md) | 7,090.8 | 3,242.5 | 10,939.2 | mixed_1000 | 1,000 | 141.3 | 1000/1000 | 2/2 |
| 44 | [COBOL](languages/cobol.md) | 5,859.7 | 5,570.8 | 6,148.6 | mixed_1000 | 1,000 | 170.7 | 1000/1000 | 2/2 |
| 45 | [Ruby](languages/ruby.md) | 5,225.3 | 2,168.2 | 8,282.4 | mixed_1000 | 1,000 | 191.8 | 1000/1000 | 2/2 |
| 46 | [AutoIt](languages/autoit.md) | 4,727.9 | 4,082.0 | 5,373.8 | mixed_1000 | 1,000 | 211.5 | 1000/1000 | 2/2 |
| 47 | [Scala](languages/scala.md) | 4,278.5 | 2,605.1 | 5,951.8 | mixed_1000 | 1,000 | 233.9 | 1000/1000 | 2/2 |
| 48 | [Racket](languages/racket.md) | 3,852.3 | 2,179.1 | 5,525.5 | mixed_1000 | 1,000 | 259.9 | 1000/1000 | 2/2 |
| 49 | [Hy](languages/hy.md) | 3,799.1 | 3,220.8 | 4,377.4 | mixed_1000 | 1,000 | 263.3 | 1000/1000 | 2/2 |
| 50 | [Wren](languages/wren.md) | 3,206.8 | 2,766.6 | 3,647.1 | mixed_1000 | 1,000 | 311.9 | 1000/1000 | 2/2 |
| 51 | [Erlang](languages/erlang.md) | 2,113.1 | -1,097.3 | 5,323.5 | mixed_1000 | 1,000 | 480.1 | 1000/1000 | 2/2 |
| 52 | [R](languages/r.md) | 2,012.6 | 1,540.3 | 2,484.9 | mixed_1000 | 1,000 | 497.0 | 1000/1000 | 2/2 |
| 53 | [Julia](languages/julia.md) | 1,416.1 | 1,035.0 | 1,797.2 | mixed_1000 | 1,000 | 706.5 | 1000/1000 | 2/2 |
| 54 | [Elixir](languages/elixir.md) | 1,274.5 | 1,022.2 | 1,526.9 | mixed_1000 | 1,000 | 784.8 | 1000/1000 | 2/2 |
| 55 | [PowerShell](languages/powershell.md) | 787.49 | 717.35 | 857.63 | mixed_1000 | 1,000 | 1,269.9 | 1000/1000 | 2/2 |
| 56 | [Raku](languages/raku.md) | 487.86 | 356.63 | 619.09 | mixed_1000 | 1,000 | 2,050.7 | 1000/1000 | 2/2 |
| 57 | [Groovy](languages/groovy.md) | 378.74 | 227.53 | 529.95 | mixed_1000 | 1,000 | 2,642.9 | 1000/1000 | 2/2 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | CI95 low | CI95 high | Expressions | Verified | Repeats | CPU (ms) | Max rel error | Failure reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Ada](languages/ada.md) | errors_50 | passed | 6,845.7 | 6,767.7 | 6,923.7 | 50 | 50/50 | 2/2 | — | — |  |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 1,350.3 | 239.34 | 2,461.3 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 1,352.3 | 687.68 | 2,016.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [C#](languages/csharp.md) | errors_50 | passed | 1,057.6 | 949.19 | 1,165.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [C++](languages/cpp.md) | errors_50 | passed | 2,989.4 | 2,057.6 | 3,921.2 | 50 | 50/50 | 2/2 | — | — |  |
| [C](languages/c.md) | errors_50 | passed | 6,936.3 | 5,625.9 | 8,246.8 | 50 | 50/50 | 2/2 | — | — |  |
| [Clojure](languages/clojure.md) | errors_50 | passed | 2,035.0 | 1,259.5 | 2,810.5 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [COBOL](languages/cobol.md) | errors_50 | passed | 2,263.5 | 1,457.9 | 3,069.0 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 1,171.7 | 986.63 | 1,356.7 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Crystal](languages/crystal.md) | errors_50 | passed | 664.22 | -179.55 | 1,508.0 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [D](languages/d.md) | errors_50 | passed | 2,287.1 | 2,203.9 | 2,370.3 | 50 | 50/50 | 2/2 | — | — |  |
| [Dart](languages/dart.md) | errors_50 | passed | 1,969.3 | -1,091.3 | 5,029.9 | 50 | 50/50 | 2/2 | 31.25 | — |  |
| [Elixir](languages/elixir.md) | errors_50 | passed | 73.76 | -34.17 | 181.70 | 50 | 50/50 | 2/2 | 2,789.1 | — |  |
| [Elm](languages/elm.md) | errors_50 | passed | 767.25 | -346.13 | 1,880.6 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Erlang](languages/erlang.md) | errors_50 | passed | 139.90 | 107.88 | 171.92 | 50 | 50/50 | 2/2 | 1,468.8 | — |  |
| [F#](languages/fsharp.md) | errors_50 | passed | 724.62 | -0.41 | 1,449.6 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Fennel](languages/fennel.md) | errors_50 | passed | 1,803.5 | 1,550.8 | 2,056.1 | 50 | 50/50 | 2/2 | — | — |  |
| [Fortran](languages/fortran.md) | errors_50 | passed | 1,850.0 | -1,315.5 | 5,015.5 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | 1,791.6 | 882.94 | 2,700.2 | 50 | 50/50 | 2/2 | — | — |  |
| [Gleam](languages/gleam.md) | errors_50 | passed | 594.95 | 308.22 | 881.69 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [Go](languages/go.md) | errors_50 | passed | 2,025.5 | 791.52 | 3,259.5 | 50 | 50/50 | 2/2 | — | — |  |
| [Groovy](languages/groovy.md) | errors_50 | passed | 22.75 | 22.57 | 22.92 | 50 | 50/50 | 2/2 | 8,156.2 | — |  |
| [Haxe](languages/haxe.md) | errors_50 | passed | 1,140.9 | 857.38 | 1,424.4 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Hy](languages/hy.md) | errors_50 | passed | 198.26 | 190.11 | 206.40 | 50 | 50/50 | 2/2 | 132.8 | — |  |
| [J](languages/j.md) | errors_50 | passed | 829.82 | 492.78 | 1,166.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Janet](languages/janet.md) | errors_50 | passed | 1,526.3 | -1,603.4 | 4,656.0 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Java](languages/java.md) | errors_50 | passed | 657.68 | 119.86 | 1,195.5 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 979.44 | 668.45 | 1,290.4 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [JScript](languages/jscript.md) | errors_50 | passed | 776.71 | -288.15 | 1,841.6 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Julia](languages/julia.md) | errors_50 | passed | 72.65 | 52.56 | 92.74 | 50 | 50/50 | 2/2 | 648.4 | — |  |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 420.26 | -197.82 | 1,038.3 | 50 | 50/50 | 2/2 | 140.6 | — |  |
| [LiveScript](languages/livescript.md) | errors_50 | passed | 1,120.1 | 826.28 | 1,413.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Lua](languages/lua.md) | errors_50 | passed | 1,854.3 | 1,122.5 | 2,586.1 | 50 | 50/50 | 2/2 | — | — |  |
| [Neko](languages/neko.md) | errors_50 | passed | 1,660.7 | 734.24 | 2,587.2 | 50 | 50/50 | 2/2 | — | — |  |
| [Nim](languages/nim.md) | errors_50 | passed | 2,033.9 | 1,638.3 | 2,429.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Odin](languages/odin.md) | errors_50 | passed | 1,752.8 | 1,221.6 | 2,284.0 | 50 | 50/50 | 2/2 | — | — |  |
| [Pascal](languages/pascal.md) | errors_50 | passed | 1,929.9 | 267.54 | 3,592.3 | 50 | 50/50 | 2/2 | — | — |  |
| [Perl](languages/perl.md) | errors_50 | passed | 1,486.9 | 1,248.8 | 1,725.0 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [PHP](languages/php.md) | errors_50 | passed | 1,077.4 | -1,297.1 | 3,452.0 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 116.08 | 77.15 | 155.02 | 50 | 50/50 | 2/2 | 828.1 | — |  |
| [Prolog](languages/prolog.md) | errors_50 | passed | 745.20 | 623.33 | 867.06 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [PureScript](languages/purescript.md) | errors_50 | passed | 740.51 | -446.91 | 1,927.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Python](languages/python.md) | errors_50 | passed | 774.50 | 51.94 | 1,497.1 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [R](languages/r.md) | errors_50 | passed | 161.51 | 146.30 | 176.71 | 50 | 50/50 | 2/2 | 226.6 | — |  |
| [Racket](languages/racket.md) | errors_50 | passed | 205.15 | 201.72 | 208.58 | 50 | 50/50 | 2/2 | 179.7 | — |  |
| [Raku](languages/raku.md) | errors_50 | passed | 50.95 | 16.97 | 84.93 | 50 | 50/50 | 2/2 | 1,312.5 | — |  |
| [ReScript](languages/rescript.md) | errors_50 | passed | 978.57 | 295.10 | 1,662.0 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Ruby](languages/ruby.md) | errors_50 | passed | 295.32 | 289.47 | 301.18 | 50 | 50/50 | 2/2 | 101.6 | — |  |
| [Rust](languages/rust.md) | errors_50 | passed | 2,205.1 | -1,775.6 | 6,185.7 | 50 | 50/50 | 2/2 | — | — |  |
| [Scala](languages/scala.md) | errors_50 | passed | 247.37 | 110.62 | 384.13 | 50 | 50/50 | 2/2 | 265.6 | — |  |
| [Tcl](languages/tcl.md) | errors_50 | passed | 1,382.5 | -353.59 | 3,118.6 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 520.22 | 32.44 | 1,008.0 | 50 | 50/50 | 2/2 | 46.88 | — |  |
| [V](languages/v.md) | errors_50 | passed | 2,135.1 | -300.50 | 4,570.7 | 50 | 50/50 | 2/2 | — | — |  |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 818.48 | -158.49 | 1,795.5 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 1,094.9 | -358.85 | 2,548.6 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Wren](languages/wren.md) | errors_50 | passed | 191.74 | 174.54 | 208.93 | 50 | 50/50 | 2/2 | 265.6 | — |  |
| [Zig](languages/zig.md) | errors_50 | passed | 2,540.9 | -836.43 | 5,918.2 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [Ada](languages/ada.md) | mixed_100 | passed | 13,368.2 | 10,632.7 | 16,103.6 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 2,528.5 | 1,139.0 | 3,917.9 | 100 | 100/100 | 2/2 | 46.88 | 9.27397306934e-16 |  |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 1,722.1 | -2,409.0 | 5,853.1 | 100 | 100/100 | 2/2 | 39.06 | 9.27397306934e-16 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 2,052.2 | 1,762.4 | 2,342.0 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 5,267.2 | 4,494.2 | 6,040.1 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [C](languages/c.md) | mixed_100 | passed | 13,298.2 | 4,713.3 | 21,883.2 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 3,887.8 | 2,936.6 | 4,839.1 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [COBOL](languages/cobol.md) | mixed_100 | passed | 2,780.0 | 1,251.3 | 4,308.7 | 100 | 100/100 | 2/2 | 39.06 | 1.44328993201e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 1,975.9 | -1,838.8 | 5,790.7 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Crystal](languages/crystal.md) | mixed_100 | passed | 4,818.5 | 969.25 | 8,667.8 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [D](languages/d.md) | mixed_100 | passed | 2,894.5 | -2,953.8 | 8,742.9 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [Dart](languages/dart.md) | mixed_100 | passed | 4,692.2 | 4,494.2 | 4,890.1 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 135.15 | 98.37 | 171.94 | 100 | 100/100 | 2/2 | 2,851.6 | 9.27397306934e-16 |  |
| [Elm](languages/elm.md) | mixed_100 | passed | 1,632.4 | 1,295.4 | 1,969.3 | 100 | 100/100 | 2/2 | 7.81 | 9.27397306934e-16 |  |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 275.20 | 226.95 | 323.45 | 100 | 100/100 | 2/2 | 1,750.0 | 2.56395024851e-16 |  |
| [F#](languages/fsharp.md) | mixed_100 | passed | 1,601.4 | 679.56 | 2,523.1 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Fennel](languages/fennel.md) | mixed_100 | passed | 3,567.9 | 3,450.4 | 3,685.4 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 4,768.1 | 2,680.4 | 6,855.8 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | 4,203.9 | 2,771.4 | 5,636.5 | 100 | 100/100 | 2/2 | — | 6.955479802e-16 |  |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 1,003.0 | 165.61 | 1,840.3 | 100 | 100/100 | 2/2 | 31.25 | 2.56395024851e-16 |  |
| [Go](languages/go.md) | mixed_100 | passed | 3,287.1 | -8,758.8 | 15,332.9 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 48.27 | -1.14 | 97.69 | 100 | 100/100 | 2/2 | 7,843.8 | 9.27397306934e-16 |  |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 1,992.9 | 59.21 | 3,926.5 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Hy](languages/hy.md) | mixed_100 | passed | 444.99 | 331.22 | 558.76 | 100 | 100/100 | 2/2 | 109.4 | 2.56395024851e-16 |  |
| [J](languages/j.md) | mixed_100 | passed | 1,423.5 | 685.61 | 2,161.3 | 100 | 100/100 | 2/2 | 15.62 | 3.84592537277e-16 |  |
| [Janet](languages/janet.md) | mixed_100 | passed | 4,597.6 | -8,515.8 | 17,710.9 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,332.6 | -1,172.6 | 3,837.9 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 2,110.2 | 1,380.0 | 2,840.3 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [JScript](languages/jscript.md) | mixed_100 | passed | 1,754.6 | 1,100.5 | 2,408.7 | 100 | 100/100 | 2/2 | 7.81 | 9.27397306934e-16 |  |
| [Julia](languages/julia.md) | mixed_100 | passed | 141.32 | 29.22 | 253.43 | 100 | 100/100 | 2/2 | 617.2 | 2.56395024851e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 867.10 | -62.24 | 1,796.4 | 100 | 100/100 | 2/2 | 93.75 | 9.27397306934e-16 |  |
| [LiveScript](languages/livescript.md) | mixed_100 | passed | 2,308.2 | -1,505.8 | 6,122.2 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Lua](languages/lua.md) | mixed_100 | passed | 3,276.5 | -3,805.0 | 10,358.1 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [Neko](languages/neko.md) | mixed_100 | passed | 3,478.8 | 2,922.9 | 4,034.8 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [Nim](languages/nim.md) | mixed_100 | passed | 4,402.5 | 3,936.8 | 4,868.1 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Odin](languages/odin.md) | mixed_100 | passed | 3,396.7 | 366.32 | 6,427.1 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 3,101.4 | -1,649.9 | 7,852.8 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Perl](languages/perl.md) | mixed_100 | passed | 2,830.3 | 2,006.0 | 3,654.6 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [PHP](languages/php.md) | mixed_100 | passed | 2,008.8 | 598.44 | 3,419.1 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 204.83 | 141.33 | 268.33 | 100 | 100/100 | 2/2 | 914.1 | 9.27397306934e-16 |  |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 1,373.3 | 688.37 | 2,058.1 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [PureScript](languages/purescript.md) | mixed_100 | passed | 1,355.3 | -6.17 | 2,716.7 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Python](languages/python.md) | mixed_100 | passed | 1,725.1 | 1,233.6 | 2,216.6 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [R](languages/r.md) | mixed_100 | passed | 321.76 | 74.09 | 569.43 | 100 | 100/100 | 2/2 | 257.8 | 2.56395024851e-16 |  |
| [Racket](languages/racket.md) | mixed_100 | passed | 417.60 | 366.44 | 468.75 | 100 | 100/100 | 2/2 | 195.3 | 9.27397306934e-16 |  |
| [Raku](languages/raku.md) | mixed_100 | passed | 95.54 | 85.88 | 105.20 | 100 | 100/100 | 2/2 | 1,312.5 | 8.11472643567e-16 |  |
| [ReScript](languages/rescript.md) | mixed_100 | passed | 2,103.4 | 1,312.9 | 2,893.8 | 100 | 100/100 | 2/2 | 31.25 | 2.56395024851e-16 |  |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 550.17 | 507.73 | 592.61 | 100 | 100/100 | 2/2 | 132.8 | 2.56395024851e-16 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 4,426.5 | 3,630.7 | 5,222.2 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Scala](languages/scala.md) | mixed_100 | passed | 442.70 | 363.85 | 521.54 | 100 | 100/100 | 2/2 | 273.4 | 9.27397306934e-16 |  |
| [Tcl](languages/tcl.md) | mixed_100 | passed | 2,877.2 | -466.35 | 6,220.8 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,185.3 | 258.33 | 2,112.3 | 100 | 100/100 | 2/2 | 78.12 | 2.56395024851e-16 |  |
| [V](languages/v.md) | mixed_100 | passed | 4,334.1 | -1,329.3 | 9,997.4 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 1,690.9 | 1,282.3 | 2,099.6 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 2,168.9 | 1,908.0 | 2,429.9 | 100 | 100/100 | 2/2 | 15.62 | 3.71068841692e-15 |  |
| [Wren](languages/wren.md) | mixed_100 | passed | 387.67 | 255.67 | 519.66 | 100 | 100/100 | 2/2 | 320.3 | 4.23272269133e-14 |  |
| [Zig](languages/zig.md) | mixed_100 | passed | 11,043.0 | 3,754.5 | 18,331.4 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Ada](languages/ada.md) | mixed_1000 | passed | 41,739.6 | -123,601.5 | 207,080.7 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.67376193608e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 11,073.5 | 4,620.7 | 17,526.3 | 1,000 | 1000/1000 | 2/2 | 70.31 | 9.02071241352e-15 |  |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 4,727.9 | 4,082.0 | 5,373.8 | 1,000 | 1000/1000 | 2/2 | 203.1 | 9.02071241352e-15 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 17,482.3 | 17,290.5 | 17,674.2 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 21,619.4 | 17,436.4 | 25,802.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [C](languages/c.md) | mixed_1000 | passed | 59,856.8 | 41,289.4 | 78,424.2 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 21,819.9 | -3,196.2 | 46,836.0 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [COBOL](languages/cobol.md) | mixed_1000 | passed | 5,859.7 | 5,570.8 | 6,148.6 | 1,000 | 1000/1000 | 2/2 | 156.2 | 1.44328993201e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 18,326.1 | 10,195.0 | 26,457.2 | 1,000 | 1000/1000 | 2/2 | 70.31 | 8.881784197e-16 |  |
| [Crystal](languages/crystal.md) | mixed_1000 | passed | 15,712.7 | -59,101.8 | 90,527.2 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [D](languages/d.md) | mixed_1000 | passed | 14,940.6 | -30,099.6 | 59,980.8 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Dart](languages/dart.md) | mixed_1000 | passed | 18,868.5 | -38,566.7 | 76,303.6 | 1,000 | 1000/1000 | 2/2 | 15.62 | 9.02071241352e-15 |  |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 1,274.5 | 1,022.2 | 1,526.9 | 1,000 | 1000/1000 | 2/2 | 2,335.9 | 9.02071241352e-15 |  |
| [Elm](languages/elm.md) | mixed_1000 | passed | 8,193.8 | 923.31 | 15,464.2 | 1,000 | 1000/1000 | 2/2 | 132.8 | 9.02071241352e-15 |  |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 2,113.1 | -1,097.3 | 5,323.5 | 1,000 | 1000/1000 | 2/2 | 1,515.6 | 8.881784197e-16 |  |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 9,888.4 | 3,245.6 | 16,531.2 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 14,961.4 | -17,310.5 | 47,233.2 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 10,259.7 | 2,570.6 | 17,948.8 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 16,346.6 | -3,480.7 | 36,173.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 9.02071241352e-15 |  |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 8,606.5 | 7,415.8 | 9,797.3 | 1,000 | 1000/1000 | 2/2 | 70.31 | 8.881784197e-16 |  |
| [Go](languages/go.md) | mixed_1000 | passed | 20,953.7 | 3,912.6 | 37,994.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 378.74 | 227.53 | 529.95 | 1,000 | 1000/1000 | 2/2 | 10,335.9 | 9.02071241352e-15 |  |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 16,452.3 | 11,454.3 | 21,450.4 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Hy](languages/hy.md) | mixed_1000 | passed | 3,799.1 | 3,220.8 | 4,377.4 | 1,000 | 1000/1000 | 2/2 | 148.4 | 8.881784197e-16 |  |
| [J](languages/j.md) | mixed_1000 | passed | 9,481.6 | 9,070.0 | 9,893.2 | 1,000 | 1000/1000 | 2/2 | 46.88 | 1.09289400395e-14 |  |
| [Janet](languages/janet.md) | mixed_1000 | passed | 17,139.2 | 11,596.5 | 22,681.9 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 7,565.7 | 3,149.5 | 11,981.9 | 1,000 | 1000/1000 | 2/2 | 62.50 | 9.02071241352e-15 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 13,155.9 | -75.37 | 26,387.1 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 8,981.8 | -9,215.4 | 27,179.0 | 1,000 | 1000/1000 | 2/2 | 54.69 | 9.02071241352e-15 |  |
| [Julia](languages/julia.md) | mixed_1000 | passed | 1,416.1 | 1,035.0 | 1,797.2 | 1,000 | 1000/1000 | 2/2 | 593.8 | 8.881784197e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 7,090.8 | 3,242.5 | 10,939.2 | 1,000 | 1000/1000 | 2/2 | 156.2 | 9.02071241352e-15 |  |
| [LiveScript](languages/livescript.md) | mixed_1000 | passed | 16,838.0 | 10,275.0 | 23,401.1 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Lua](languages/lua.md) | mixed_1000 | passed | 35,986.6 | 35,196.8 | 36,776.4 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Neko](languages/neko.md) | mixed_1000 | passed | 18,534.7 | 11,850.5 | 25,218.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Nim](languages/nim.md) | mixed_1000 | passed | 19,423.5 | -49,601.9 | 88,449.0 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Odin](languages/odin.md) | mixed_1000 | passed | 24,773.8 | -18,056.5 | 67,604.1 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 14,344.0 | 13,848.1 | 14,839.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 7.77156117238e-16 |  |
| [Perl](languages/perl.md) | mixed_1000 | passed | 14,306.1 | -610.84 | 29,223.0 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [PHP](languages/php.md) | mixed_1000 | passed | 11,518.9 | -2,278.0 | 25,315.9 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 787.49 | 717.35 | 857.63 | 1,000 | 1000/1000 | 2/2 | 1,835.9 | 9.02071241352e-15 |  |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 8,974.8 | 6,638.6 | 11,311.1 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.881784197e-16 |  |
| [PureScript](languages/purescript.md) | mixed_1000 | passed | 9,166.0 | 2,008.6 | 16,323.4 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.881784197e-16 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 12,173.1 | 7,746.2 | 16,600.1 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [R](languages/r.md) | mixed_1000 | passed | 2,012.6 | 1,540.3 | 2,484.9 | 1,000 | 1000/1000 | 2/2 | 437.5 | 8.881784197e-16 |  |
| [Racket](languages/racket.md) | mixed_1000 | passed | 3,852.3 | 2,179.1 | 5,525.5 | 1,000 | 1000/1000 | 2/2 | 203.1 | 9.02071241352e-15 |  |
| [Raku](languages/raku.md) | mixed_1000 | passed | 487.86 | 356.63 | 619.09 | 1,000 | 1000/1000 | 2/2 | 1,695.3 | 9.02071241352e-15 |  |
| [ReScript](languages/rescript.md) | mixed_1000 | passed | 16,283.5 | -1,277.4 | 33,844.5 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 5,225.3 | 2,168.2 | 8,282.4 | 1,000 | 1000/1000 | 2/2 | 132.8 | 8.881784197e-16 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 17,760.8 | -25,871.1 | 61,392.7 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Scala](languages/scala.md) | mixed_1000 | passed | 4,278.5 | 2,605.1 | 5,951.8 | 1,000 | 1000/1000 | 2/2 | 265.6 | 9.02071241352e-15 |  |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 13,683.3 | -11,568.9 | 38,935.5 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 10,104.0 | 9,147.1 | 11,061.0 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.881784197e-16 |  |
| [V](languages/v.md) | mixed_1000 | passed | 20,668.4 | 11,152.6 | 30,184.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 14,288.1 | -6,319.6 | 34,895.8 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 9,670.4 | 3,052.2 | 16,288.6 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.67376193608e-15 |  |
| [Wren](languages/wren.md) | mixed_1000 | passed | 3,206.8 | 2,766.6 | 3,647.1 | 1,000 | 1000/1000 | 2/2 | 335.9 | 4.51833692412e-14 |  |
| [Zig](languages/zig.md) | mixed_1000 | passed | 28,114.5 | -36,100.5 | 92,329.6 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Ada](languages/ada.md) | nested_100 | passed | 13,844.3 | 10,552.9 | 17,135.8 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 1,882.3 | 582.34 | 3,182.3 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 1,315.4 | 1,003.9 | 1,626.9 | 100 | 100/100 | 2/2 | 62.50 | 7.1054273576e-16 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,975.3 | 701.56 | 3,249.0 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 4,938.5 | 1,747.6 | 8,129.4 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [C](languages/c.md) | nested_100 | passed | 10,307.7 | -36,851.3 | 57,466.6 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Clojure](languages/clojure.md) | nested_100 | passed | 3,928.0 | 3,233.8 | 4,622.2 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [COBOL](languages/cobol.md) | nested_100 | passed | 1,740.9 | -283.32 | 3,765.1 | 100 | 100/100 | 2/2 | 46.88 | 9.96379606644e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 1,378.5 | 824.45 | 1,932.5 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Crystal](languages/crystal.md) | nested_100 | passed | 4,696.4 | 2,970.4 | 6,422.5 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [D](languages/d.md) | nested_100 | passed | 3,132.7 | 3,026.8 | 3,238.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Dart](languages/dart.md) | nested_100 | passed | 4,137.6 | -1,346.8 | 9,622.1 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Elixir](languages/elixir.md) | nested_100 | passed | 152.11 | -46.90 | 351.12 | 100 | 100/100 | 2/2 | 3,195.3 | 7.1054273576e-16 |  |
| [Elm](languages/elm.md) | nested_100 | passed | 1,097.3 | -1,390.9 | 3,585.5 | 100 | 100/100 | 2/2 | 39.06 | 8.72596342162e-16 |  |
| [Erlang](languages/erlang.md) | nested_100 | passed | 274.51 | 249.72 | 299.30 | 100 | 100/100 | 2/2 | 1,695.3 | 7.1054273576e-16 |  |
| [F#](languages/fsharp.md) | nested_100 | passed | 1,478.5 | 1,000.7 | 1,956.4 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [Fennel](languages/fennel.md) | nested_100 | passed | 2,874.8 | -7,251.1 | 13,000.8 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Fortran](languages/fortran.md) | nested_100 | passed | 3,886.1 | -1,067.6 | 8,839.8 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | 3,486.3 | 437.46 | 6,535.1 | 100 | 100/100 | 2/2 | — | 8.28966525053e-16 |  |
| [Gleam](languages/gleam.md) | nested_100 | passed | 1,090.6 | -124.00 | 2,305.3 | 100 | 100/100 | 2/2 | 78.12 | 7.1054273576e-16 |  |
| [Go](languages/go.md) | nested_100 | passed | 4,038.5 | 3,121.1 | 4,956.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Groovy](languages/groovy.md) | nested_100 | passed | 40.84 | 22.26 | 59.43 | 100 | 100/100 | 2/2 | 9,195.3 | 7.1054273576e-16 |  |
| [Haxe](languages/haxe.md) | nested_100 | passed | 2,061.6 | 1,653.2 | 2,470.1 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Hy](languages/hy.md) | nested_100 | passed | 438.51 | 208.76 | 668.26 | 100 | 100/100 | 2/2 | 109.4 | 7.1054273576e-16 |  |
| [J](languages/j.md) | nested_100 | passed | 1,392.6 | 143.88 | 2,641.4 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Janet](languages/janet.md) | nested_100 | passed | 3,062.4 | 268.38 | 5,856.5 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,302.0 | -196.72 | 2,800.7 | 100 | 100/100 | 2/2 | 54.69 | 7.1054273576e-16 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 1,858.6 | 1,404.3 | 2,312.9 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [JScript](languages/jscript.md) | nested_100 | passed | 1,941.3 | 1,634.2 | 2,248.5 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Julia](languages/julia.md) | nested_100 | passed | 151.13 | 118.04 | 184.22 | 100 | 100/100 | 2/2 | 585.9 | 7.1054273576e-16 |  |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 758.27 | 159.06 | 1,357.5 | 100 | 100/100 | 2/2 | 132.8 | 7.1054273576e-16 |  |
| [LiveScript](languages/livescript.md) | nested_100 | passed | 1,928.5 | -1,081.6 | 4,938.6 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Lua](languages/lua.md) | nested_100 | passed | 4,047.9 | -9,230.8 | 17,326.6 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [Neko](languages/neko.md) | nested_100 | passed | 3,213.6 | 2,342.9 | 4,084.2 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [Nim](languages/nim.md) | nested_100 | passed | 3,799.4 | 194.78 | 7,404.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Odin](languages/odin.md) | nested_100 | passed | 3,106.6 | 2,591.6 | 3,621.5 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Pascal](languages/pascal.md) | nested_100 | passed | 3,780.3 | 2,138.7 | 5,422.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Perl](languages/perl.md) | nested_100 | passed | 2,246.0 | 81.79 | 4,410.2 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [PHP](languages/php.md) | nested_100 | passed | 1,873.5 | 1,854.6 | 1,892.3 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 168.85 | 148.14 | 189.55 | 100 | 100/100 | 2/2 | 1,070.3 | 7.1054273576e-16 |  |
| [Prolog](languages/prolog.md) | nested_100 | passed | 1,379.9 | 1,035.7 | 1,724.1 | 100 | 100/100 | 2/2 | 54.69 | 7.1054273576e-16 |  |
| [PureScript](languages/purescript.md) | nested_100 | passed | 1,181.3 | 81.13 | 2,281.4 | 100 | 100/100 | 2/2 | 70.31 | 7.1054273576e-16 |  |
| [Python](languages/python.md) | nested_100 | passed | 1,826.1 | 933.57 | 2,718.6 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [R](languages/r.md) | nested_100 | passed | 291.08 | 180.48 | 401.69 | 100 | 100/100 | 2/2 | 273.4 | 7.1054273576e-16 |  |
| [Racket](languages/racket.md) | nested_100 | passed | 402.81 | 143.57 | 662.05 | 100 | 100/100 | 2/2 | 195.3 | 7.1054273576e-16 |  |
| [Raku](languages/raku.md) | nested_100 | passed | 96.99 | 45.95 | 148.03 | 100 | 100/100 | 2/2 | 1,312.5 | 7.47939721853e-16 |  |
| [ReScript](languages/rescript.md) | nested_100 | passed | 2,097.1 | 1,856.7 | 2,337.5 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [Ruby](languages/ruby.md) | nested_100 | passed | 590.09 | 501.49 | 678.70 | 100 | 100/100 | 2/2 | 132.8 | 7.1054273576e-16 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 4,254.9 | -983.44 | 9,493.2 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Scala](languages/scala.md) | nested_100 | passed | 453.35 | 198.60 | 708.11 | 100 | 100/100 | 2/2 | 273.4 | 7.1054273576e-16 |  |
| [Tcl](languages/tcl.md) | nested_100 | passed | 2,799.9 | -2,529.1 | 8,128.9 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 937.95 | 575.57 | 1,300.3 | 100 | 100/100 | 2/2 | 109.4 | 7.1054273576e-16 |  |
| [V](languages/v.md) | nested_100 | passed | 4,612.4 | -2,224.6 | 11,449.4 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 1,418.4 | 849.29 | 1,987.5 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 1,563.4 | -1,493.5 | 4,620.3 | 100 | 100/100 | 2/2 | 7.81 | 4.44870120262e-15 |  |
| [Wren](languages/wren.md) | nested_100 | passed | 385.90 | 268.04 | 503.76 | 100 | 100/100 | 2/2 | 312.5 | 3.28480412269e-14 |  |
| [Zig](languages/zig.md) | nested_100 | passed | 5,062.3 | 3,952.6 | 6,172.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Ada](languages/ada.md) | precision_50 | passed | 6,738.6 | 5,268.3 | 8,208.8 | 50 | 50/50 | 2/2 | — | 3.61121265497e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 1,432.1 | 95.46 | 2,768.7 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 1,342.8 | 1,016.5 | 1,669.1 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 1,065.1 | 1,033.7 | 1,096.4 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 2,801.8 | 435.60 | 5,168.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [C](languages/c.md) | precision_50 | passed | 5,693.0 | -11,495.3 | 22,881.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Clojure](languages/clojure.md) | precision_50 | passed | 2,065.3 | 416.51 | 3,714.1 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [COBOL](languages/cobol.md) | precision_50 | passed | 1,320.2 | -1,989.5 | 4,629.9 | 50 | 50/50 | 2/2 | 39.06 | 1.11022280258e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 912.20 | 124.94 | 1,699.5 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Crystal](languages/crystal.md) | precision_50 | passed | 2,401.4 | 362.42 | 4,440.3 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [D](languages/d.md) | precision_50 | passed | 2,090.9 | 982.50 | 3,199.4 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Dart](languages/dart.md) | precision_50 | passed | 2,083.8 | -3,449.9 | 7,617.6 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Elixir](languages/elixir.md) | precision_50 | passed | 68.13 | 40.44 | 95.81 | 50 | 50/50 | 2/2 | 3,109.4 | 2.22044604925e-16 |  |
| [Elm](languages/elm.md) | precision_50 | passed | 1,063.6 | 38.29 | 2,089.0 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Erlang](languages/erlang.md) | precision_50 | passed | 134.80 | 108.10 | 161.51 | 50 | 50/50 | 2/2 | 1,234.4 | 2.22044604925e-16 |  |
| [F#](languages/fsharp.md) | precision_50 | passed | 666.52 | 609.60 | 723.44 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Fennel](languages/fennel.md) | precision_50 | passed | 1,848.1 | 1,191.6 | 2,504.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Fortran](languages/fortran.md) | precision_50 | passed | 1,948.5 | 984.90 | 2,912.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | 2,464.0 | -285.00 | 5,213.0 | 50 | 50/50 | 2/2 | — | 3.88578058619e-16 |  |
| [Gleam](languages/gleam.md) | precision_50 | passed | 472.15 | 128.47 | 815.82 | 50 | 50/50 | 2/2 | 62.50 | 2.22044604925e-16 |  |
| [Go](languages/go.md) | precision_50 | passed | 2,128.4 | 941.09 | 3,315.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Groovy](languages/groovy.md) | precision_50 | passed | 20.93 | 2.36 | 39.50 | 50 | 50/50 | 2/2 | 9,039.1 | 2.22044604925e-16 |  |
| [Haxe](languages/haxe.md) | precision_50 | passed | 1,129.6 | 983.22 | 1,276.0 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [Hy](languages/hy.md) | precision_50 | passed | 187.53 | 44.39 | 330.67 | 50 | 50/50 | 2/2 | 179.7 | 2.22044604925e-16 |  |
| [J](languages/j.md) | precision_50 | passed | 895.45 | 158.12 | 1,632.8 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Janet](languages/janet.md) | precision_50 | passed | 1,460.6 | 1,367.9 | 1,553.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Java](languages/java.md) | precision_50 | passed | 758.40 | -265.14 | 1,781.9 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 932.37 | 672.45 | 1,192.3 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [JScript](languages/jscript.md) | precision_50 | passed | 1,134.3 | 46.02 | 2,222.6 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Julia](languages/julia.md) | precision_50 | passed | 74.71 | 70.31 | 79.12 | 50 | 50/50 | 2/2 | 632.8 | 2.22044604925e-16 |  |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 496.71 | 369.78 | 623.64 | 50 | 50/50 | 2/2 | 109.4 | 2.22044604925e-16 |  |
| [LiveScript](languages/livescript.md) | precision_50 | passed | 950.54 | 211.27 | 1,689.8 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [Lua](languages/lua.md) | precision_50 | passed | 1,723.3 | 1,546.7 | 1,899.9 | 50 | 50/50 | 2/2 | — | 3.4542034091e-15 |  |
| [Neko](languages/neko.md) | precision_50 | passed | 1,648.3 | 1,198.5 | 2,098.1 | 50 | 50/50 | 2/2 | — | 3.4542034091e-15 |  |
| [Nim](languages/nim.md) | precision_50 | passed | 2,048.2 | 1,741.7 | 2,354.7 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Odin](languages/odin.md) | precision_50 | passed | 1,891.6 | 121.73 | 3,661.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Pascal](languages/pascal.md) | precision_50 | passed | 1,867.7 | -11.74 | 3,747.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Perl](languages/perl.md) | precision_50 | passed | 1,407.3 | 546.15 | 2,268.5 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [PHP](languages/php.md) | precision_50 | passed | 954.14 | 33.55 | 1,874.7 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 129.74 | 88.02 | 171.46 | 50 | 50/50 | 2/2 | 828.1 | 2.22044604925e-16 |  |
| [Prolog](languages/prolog.md) | precision_50 | passed | 689.16 | 332.86 | 1,045.5 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [PureScript](languages/purescript.md) | precision_50 | passed | 627.19 | -274.59 | 1,529.0 | 50 | 50/50 | 2/2 | 62.50 | 2.22044604925e-16 |  |
| [Python](languages/python.md) | precision_50 | passed | 754.99 | 21.74 | 1,488.2 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [R](languages/r.md) | precision_50 | passed | 173.20 | 146.27 | 200.13 | 50 | 50/50 | 2/2 | 218.8 | 2.22044604925e-16 |  |
| [Racket](languages/racket.md) | precision_50 | passed | 194.57 | 46.39 | 342.76 | 50 | 50/50 | 2/2 | 179.7 | 2.22044604925e-16 |  |
| [Raku](languages/raku.md) | precision_50 | passed | 51.29 | 30.58 | 71.99 | 50 | 50/50 | 2/2 | 1,242.2 | 2.22044604925e-16 |  |
| [ReScript](languages/rescript.md) | precision_50 | passed | 968.99 | -505.98 | 2,443.9 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [Ruby](languages/ruby.md) | precision_50 | passed | 264.78 | 193.36 | 336.20 | 50 | 50/50 | 2/2 | 148.4 | 2.22044604925e-16 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 2,060.9 | -770.88 | 4,892.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Scala](languages/scala.md) | precision_50 | passed | 244.99 | 221.12 | 268.85 | 50 | 50/50 | 2/2 | 250.0 | 2.22044604925e-16 |  |
| [Tcl](languages/tcl.md) | precision_50 | passed | 1,359.9 | -292.51 | 3,012.4 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 448.21 | 357.79 | 538.63 | 50 | 50/50 | 2/2 | 70.31 | 2.22044604925e-16 |  |
| [V](languages/v.md) | precision_50 | passed | 2,246.9 | 1,237.6 | 3,256.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 714.34 | 609.12 | 819.56 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 1,032.2 | 661.27 | 1,403.2 | 50 | 50/50 | 2/2 | 15.62 | 3.4542034091e-15 |  |
| [Wren](languages/wren.md) | precision_50 | passed | 187.20 | 156.39 | 218.01 | 50 | 50/50 | 2/2 | 289.1 | 2.13246672862e-14 |  |
| [Zig](languages/zig.md) | precision_50 | passed | 2,751.4 | -1,403.2 | 6,906.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Ada](languages/ada.md) | single | passed | 121.94 | -134.51 | 378.39 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 29.43 | 1.16 | 57.70 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [AutoIt](languages/autoit.md) | single | passed | 26.49 | -13.21 | 66.19 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [C#](languages/csharp.md) | single | passed | 21.20 | 19.71 | 22.69 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [C++](languages/cpp.md) | single | passed | 49.80 | 4.57 | 95.02 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [C](languages/c.md) | single | passed | 115.80 | -190.30 | 421.91 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Clojure](languages/clojure.md) | single | passed | 39.57 | 11.42 | 67.73 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [COBOL](languages/cobol.md) | single | passed | 50.54 | -55.82 | 156.90 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 21.29 | 11.24 | 31.34 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Crystal](languages/crystal.md) | single | passed | 53.15 | -0.83 | 107.14 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [D](languages/d.md) | single | passed | 25.43 | 11.93 | 38.92 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Dart](languages/dart.md) | single | passed | 39.17 | -20.57 | 98.91 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Elixir](languages/elixir.md) | single | passed | 1.44 | 0.58 | 2.30 | 1 | 1/1 | 2/2 | 2,546.9 | 0.0 |  |
| [Elm](languages/elm.md) | single | passed | 18.56 | -7.24 | 44.36 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Erlang](languages/erlang.md) | single | passed | 2.79 | 2.38 | 3.20 | 1 | 1/1 | 2/2 | 1,273.4 | 0.0 |  |
| [F#](languages/fsharp.md) | single | passed | 16.25 | -0.87 | 33.36 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Fennel](languages/fennel.md) | single | passed | 39.25 | -39.10 | 117.59 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Fortran](languages/fortran.md) | single | passed | 36.12 | 6.53 | 65.71 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [FreeBASIC](languages/freebasic.md) | single | passed | 58.10 | -36.93 | 153.13 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Gleam](languages/gleam.md) | single | passed | 10.13 | 3.13 | 17.13 | 1 | 1/1 | 2/2 | 54.69 | 0.0 |  |
| [Go](languages/go.md) | single | passed | 30.53 | -38.61 | 99.67 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Groovy](languages/groovy.md) | single | passed | 0.54 | 0.36 | 0.73 | 1 | 1/1 | 2/2 | 7,156.2 | 0.0 |  |
| [Haxe](languages/haxe.md) | single | passed | 18.62 | 1.97 | 35.27 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Hy](languages/hy.md) | single | passed | 4.16 | -0.16 | 8.47 | 1 | 1/1 | 2/2 | 117.2 | 0.0 |  |
| [J](languages/j.md) | single | passed | 16.93 | 4.66 | 29.20 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Janet](languages/janet.md) | single | passed | 30.34 | -120.31 | 180.99 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Java](languages/java.md) | single | passed | 12.59 | -24.73 | 49.91 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [JavaScript](languages/javascript.md) | single | passed | 18.49 | -23.93 | 60.91 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [JScript](languages/jscript.md) | single | passed | 22.48 | 20.64 | 24.33 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Julia](languages/julia.md) | single | passed | 1.49 | 1.17 | 1.81 | 1 | 1/1 | 2/2 | 632.8 | 0.0 |  |
| [Kotlin](languages/kotlin.md) | single | passed | 11.35 | 7.17 | 15.53 | 1 | 1/1 | 2/2 | 54.69 | 0.0 |  |
| [LiveScript](languages/livescript.md) | single | passed | 22.58 | -16.10 | 61.27 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Lua](languages/lua.md) | single | passed | 33.51 | 4.24 | 62.77 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Neko](languages/neko.md) | single | passed | 33.02 | -19.68 | 85.73 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Nim](languages/nim.md) | single | passed | 47.76 | -20.98 | 116.50 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Odin](languages/odin.md) | single | passed | 31.92 | -10.18 | 74.02 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Pascal](languages/pascal.md) | single | passed | 35.98 | 28.30 | 43.66 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Perl](languages/perl.md) | single | passed | 28.43 | 22.58 | 34.28 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [PHP](languages/php.md) | single | passed | 22.06 | 19.31 | 24.82 | 1 | 1/1 | 2/2 | 46.88 | 0.0 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.47 | 1.30 | 5.64 | 1 | 1/1 | 2/2 | 296.9 | 0.0 |  |
| [Prolog](languages/prolog.md) | single | passed | 13.08 | 12.60 | 13.55 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [PureScript](languages/purescript.md) | single | passed | 15.01 | 6.58 | 23.44 | 1 | 1/1 | 2/2 | 46.88 | 0.0 |  |
| [Python](languages/python.md) | single | passed | 17.34 | 14.35 | 20.34 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [R](languages/r.md) | single | passed | 3.84 | 3.66 | 4.03 | 1 | 1/1 | 2/2 | 187.5 | 0.0 |  |
| [Racket](languages/racket.md) | single | passed | 4.25 | 1.06 | 7.43 | 1 | 1/1 | 2/2 | 195.3 | 0.0 |  |
| [Raku](languages/raku.md) | single | passed | 1.18 | 1.13 | 1.23 | 1 | 1/1 | 2/2 | 1,203.1 | 0.0 |  |
| [ReScript](languages/rescript.md) | single | passed | 22.86 | 11.05 | 34.68 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Ruby](languages/ruby.md) | single | passed | 5.89 | 5.08 | 6.69 | 1 | 1/1 | 2/2 | 140.6 | 0.0 |  |
| [Rust](languages/rust.md) | single | passed | 37.42 | 25.22 | 49.62 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Scala](languages/scala.md) | single | passed | 4.93 | 3.68 | 6.17 | 1 | 1/1 | 2/2 | 265.6 | 0.0 |  |
| [Tcl](languages/tcl.md) | single | passed | 30.81 | 21.44 | 40.18 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [TypeScript](languages/typescript.md) | single | passed | 12.34 | -5.27 | 29.96 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [V](languages/v.md) | single | passed | 32.94 | 31.95 | 33.93 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [VB.NET](languages/vbnet.md) | single | passed | 15.84 | -0.44 | 32.12 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [VBScript](languages/vbscript.md) | single | passed | 18.67 | -12.01 | 49.35 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Wren](languages/wren.md) | single | passed | 3.88 | 1.34 | 6.41 | 1 | 1/1 | 2/2 | 265.6 | 0.0 |  |
| [Zig](languages/zig.md) | single | passed | 79.23 | -490.29 | 648.74 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Ada](languages/ada.md) | trig_100 | passed | 13,819.4 | 12,568.6 | 15,070.3 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 2,606.8 | 2,267.4 | 2,946.1 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 2,006.4 | 1,663.0 | 2,349.8 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 2,072.1 | 1,743.2 | 2,401.1 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 5,197.2 | 4,084.5 | 6,309.9 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [C](languages/c.md) | trig_100 | passed | 14,045.6 | 11,038.4 | 17,052.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Clojure](languages/clojure.md) | trig_100 | passed | 4,096.3 | 4,038.5 | 4,154.1 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [COBOL](languages/cobol.md) | trig_100 | passed | 1,337.6 | 738.24 | 1,937.0 | 100 | 100/100 | 2/2 | 54.69 | 5.98943079061e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 2,038.9 | -889.99 | 4,967.9 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Crystal](languages/crystal.md) | trig_100 | passed | 5,125.8 | 2,849.6 | 7,402.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [D](languages/d.md) | trig_100 | passed | 3,195.3 | 2,410.0 | 3,980.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Dart](languages/dart.md) | trig_100 | passed | 5,095.3 | -1,757.5 | 11,948.0 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Elixir](languages/elixir.md) | trig_100 | passed | 137.10 | 74.38 | 199.81 | 100 | 100/100 | 2/2 | 2,039.1 | 2.11877655631e-15 |  |
| [Elm](languages/elm.md) | trig_100 | passed | 1,694.2 | 1,161.0 | 2,227.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Erlang](languages/erlang.md) | trig_100 | passed | 279.69 | 257.75 | 301.64 | 100 | 100/100 | 2/2 | 1,507.8 | 2.11877655631e-15 |  |
| [F#](languages/fsharp.md) | trig_100 | passed | 1,609.4 | 1,170.5 | 2,048.2 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Fennel](languages/fennel.md) | trig_100 | passed | 3,358.4 | -2,278.2 | 8,995.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Fortran](languages/fortran.md) | trig_100 | passed | 3,589.6 | -2,752.4 | 9,931.7 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | 2,842.9 | -6,864.7 | 12,550.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Gleam](languages/gleam.md) | trig_100 | passed | 1,048.5 | 263.44 | 1,833.5 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [Go](languages/go.md) | trig_100 | passed | 3,822.2 | 2,277.3 | 5,367.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Groovy](languages/groovy.md) | trig_100 | passed | 44.34 | 12.11 | 76.56 | 100 | 100/100 | 2/2 | 8,679.7 | 2.11877655631e-15 |  |
| [Haxe](languages/haxe.md) | trig_100 | passed | 2,148.0 | 1,980.3 | 2,315.7 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Hy](languages/hy.md) | trig_100 | passed | 387.76 | 264.03 | 511.50 | 100 | 100/100 | 2/2 | 93.75 | 2.11877655631e-15 |  |
| [J](languages/j.md) | trig_100 | passed | 1,480.9 | 383.97 | 2,577.8 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Janet](languages/janet.md) | trig_100 | passed | 3,914.1 | -214.61 | 8,042.8 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,403.6 | 92.49 | 2,714.8 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,888.0 | 309.69 | 3,466.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [JScript](languages/jscript.md) | trig_100 | passed | 1,617.1 | 385.64 | 2,848.6 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Julia](languages/julia.md) | trig_100 | passed | 147.64 | 136.58 | 158.70 | 100 | 100/100 | 2/2 | 609.4 | 2.11877655631e-15 |  |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 935.26 | 680.09 | 1,190.4 | 100 | 100/100 | 2/2 | 62.50 | 2.11877655631e-15 |  |
| [LiveScript](languages/livescript.md) | trig_100 | passed | 1,779.5 | -506.76 | 4,065.7 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [Lua](languages/lua.md) | trig_100 | passed | 3,751.1 | 3,744.0 | 3,758.1 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [Neko](languages/neko.md) | trig_100 | passed | 3,023.1 | 1,426.0 | 4,620.2 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [Nim](languages/nim.md) | trig_100 | passed | 5,181.3 | -13,886.8 | 24,249.5 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Odin](languages/odin.md) | trig_100 | passed | 3,358.2 | -1,997.7 | 8,714.2 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Pascal](languages/pascal.md) | trig_100 | passed | 2,694.9 | -3,297.6 | 8,687.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Perl](languages/perl.md) | trig_100 | passed | 2,888.4 | 1,251.7 | 4,525.1 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [PHP](languages/php.md) | trig_100 | passed | 2,050.5 | 1,777.2 | 2,323.8 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 205.77 | 124.38 | 287.15 | 100 | 100/100 | 2/2 | 929.7 | 2.11877655631e-15 |  |
| [Prolog](languages/prolog.md) | trig_100 | passed | 1,359.7 | 1,078.2 | 1,641.2 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [PureScript](languages/purescript.md) | trig_100 | passed | 1,599.0 | 1,161.7 | 2,036.3 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,483.4 | 47.40 | 2,919.4 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [R](languages/r.md) | trig_100 | passed | 316.72 | 271.67 | 361.77 | 100 | 100/100 | 2/2 | 234.4 | 2.11877655631e-15 |  |
| [Racket](languages/racket.md) | trig_100 | passed | 403.30 | 311.54 | 495.06 | 100 | 100/100 | 2/2 | 203.1 | 2.11877655631e-15 |  |
| [Raku](languages/raku.md) | trig_100 | passed | 98.56 | 84.40 | 112.72 | 100 | 100/100 | 2/2 | 1,257.8 | 2.11877655631e-15 |  |
| [ReScript](languages/rescript.md) | trig_100 | passed | 1,915.0 | 462.16 | 3,367.9 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Ruby](languages/ruby.md) | trig_100 | passed | 604.69 | 195.22 | 1,014.2 | 100 | 100/100 | 2/2 | 132.8 | 2.11877655631e-15 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 3,403.9 | -1,583.0 | 8,390.8 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Scala](languages/scala.md) | trig_100 | passed | 564.04 | 264.56 | 863.51 | 100 | 100/100 | 2/2 | 187.5 | 2.11877655631e-15 |  |
| [Tcl](languages/tcl.md) | trig_100 | passed | 2,614.5 | -3,408.3 | 8,637.3 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,022.4 | 757.93 | 1,286.9 | 100 | 100/100 | 2/2 | 140.6 | 2.11877655631e-15 |  |
| [V](languages/v.md) | trig_100 | passed | 4,704.1 | 4,316.8 | 5,091.4 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 1,751.8 | 1,059.1 | 2,444.5 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 2,204.5 | 1,055.5 | 3,353.5 | 100 | 100/100 | 2/2 | 15.62 | 2.41194357536e-15 |  |
| [Wren](languages/wren.md) | trig_100 | passed | 340.69 | 260.43 | 420.95 | 100 | 100/100 | 2/2 | 296.9 | 3.89541340588e-14 |  |
| [Zig](languages/zig.md) | trig_100 | passed | 4,817.1 | 4,198.7 | 5,435.4 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
- Repeats are sequential (never concurrent). Raw repeat summaries (duration, throughput, verified outputs, peak RSS, CPU time, exit code, status) are stored per workload in the JSON and per-language reports.
