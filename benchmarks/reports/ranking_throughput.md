# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch). Each workload is repeated sequentially (`--repeats`; default quick 1 / dev 2 / official 5) and **every repeat is verified**. Headline value is the p50 across completed repeats; CI95 is shown where repeat count > 1 (t-distribution, small-sample caveat).
- CPU time is the psutil process-tree user+system time sampled every ~5 ms (lower bound) and may exceed 100% utilization on multi-core runs.
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | CI95 low | CI95 high | Workload | Expressions | Batch time (ms) | Verified | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Pascal](languages/pascal.md) | 20,176.4 | 17,838.1 | 22,514.7 | mixed_1000 | 1,000 | 49.57 | 1000/1000 | 2/2 |
| 2 | [C++](languages/cpp.md) | 19,966.4 | 14,452.5 | 25,480.3 | mixed_1000 | 1,000 | 50.11 | 1000/1000 | 2/2 |
| 3 | [V](languages/v.md) | 19,728.1 | 14,831.5 | 24,624.8 | mixed_1000 | 1,000 | 50.71 | 1000/1000 | 2/2 |
| 4 | [Rust](languages/rust.md) | 19,629.0 | 18,934.1 | 20,323.9 | mixed_1000 | 1,000 | 50.95 | 1000/1000 | 2/2 |
| 5 | [Nim](languages/nim.md) | 19,619.7 | 10,661.1 | 28,578.3 | mixed_1000 | 1,000 | 51.03 | 1000/1000 | 2/2 |
| 6 | [Zig](languages/zig.md) | 19,386.2 | 7,425.6 | 31,346.8 | mixed_1000 | 1,000 | 51.70 | 1000/1000 | 2/2 |
| 7 | [Go](languages/go.md) | 19,190.7 | 12,844.9 | 25,536.4 | mixed_1000 | 1,000 | 52.14 | 1000/1000 | 2/2 |
| 8 | [FreeBASIC](languages/freebasic.md) | 18,720.6 | 9,403.8 | 28,037.3 | mixed_1000 | 1,000 | 53.50 | 1000/1000 | 2/2 |
| 9 | [Lua](languages/lua.md) | 17,708.5 | 17,081.2 | 18,335.9 | mixed_1000 | 1,000 | 56.47 | 1000/1000 | 2/2 |
| 10 | [Odin](languages/odin.md) | 17,547.8 | -18,964.7 | 54,060.3 | mixed_1000 | 1,000 | 58.56 | 1000/1000 | 2/2 |
| 11 | [D](languages/d.md) | 16,858.6 | -22,326.2 | 56,043.5 | mixed_1000 | 1,000 | 61.37 | 1000/1000 | 2/2 |
| 12 | [F#](languages/fsharp.md) | 16,373.1 | 10,861.4 | 21,884.8 | mixed_1000 | 1,000 | 61.12 | 1000/1000 | 2/2 |
| 13 | [C](languages/c.md) | 16,180.6 | -23,359.5 | 55,720.7 | mixed_1000 | 1,000 | 64.18 | 1000/1000 | 2/2 |
| 14 | [Janet](languages/janet.md) | 16,132.4 | -24,327.4 | 56,592.3 | mixed_1000 | 1,000 | 64.50 | 1000/1000 | 2/2 |
| 15 | [Tcl](languages/tcl.md) | 15,402.1 | -13,550.0 | 44,354.3 | mixed_1000 | 1,000 | 66.38 | 1000/1000 | 2/2 |
| 16 | [Fennel](languages/fennel.md) | 15,341.8 | -9,556.6 | 40,240.3 | mixed_1000 | 1,000 | 66.26 | 1000/1000 | 2/2 |
| 17 | [JavaScript](languages/javascript.md) | 14,087.6 | 9,593.7 | 18,581.6 | mixed_1000 | 1,000 | 71.03 | 1000/1000 | 2/2 |
| 18 | [Dart](languages/dart.md) | 13,898.1 | 4,078.7 | 23,717.5 | mixed_1000 | 1,000 | 72.18 | 1000/1000 | 2/2 |
| 19 | [CoffeeScript](languages/coffeescript.md) | 13,690.1 | 5,833.0 | 21,547.3 | mixed_1000 | 1,000 | 73.19 | 1000/1000 | 2/2 |
| 20 | [C#](languages/csharp.md) | 13,577.1 | 5,939.7 | 21,214.5 | mixed_1000 | 1,000 | 73.80 | 1000/1000 | 2/2 |
| 21 | [Python](languages/python.md) | 13,446.7 | -1,249.4 | 28,142.8 | mixed_1000 | 1,000 | 74.92 | 1000/1000 | 2/2 |
| 22 | [Clojure](languages/clojure.md) | 13,373.7 | -10,237.2 | 36,984.6 | mixed_1000 | 1,000 | 76.25 | 1000/1000 | 2/2 |
| 23 | [Haxe](languages/haxe.md) | 12,976.4 | -2,568.2 | 28,521.0 | mixed_1000 | 1,000 | 77.75 | 1000/1000 | 2/2 |
| 24 | [PHP](languages/php.md) | 12,817.1 | 4,704.9 | 20,929.3 | mixed_1000 | 1,000 | 78.21 | 1000/1000 | 2/2 |
| 25 | [VB.NET](languages/vbnet.md) | 12,316.9 | 5,237.9 | 19,395.9 | mixed_1000 | 1,000 | 81.36 | 1000/1000 | 2/2 |
| 26 | [Perl](languages/perl.md) | 11,976.4 | 8,152.0 | 15,800.7 | mixed_1000 | 1,000 | 83.55 | 1000/1000 | 2/2 |
| 27 | [JScript](languages/jscript.md) | 11,617.8 | -10,254.8 | 33,490.4 | mixed_1000 | 1,000 | 88.01 | 1000/1000 | 2/2 |
| 28 | [VBScript](languages/vbscript.md) | 11,124.0 | 3,659.2 | 18,588.9 | mixed_1000 | 1,000 | 90.15 | 1000/1000 | 2/2 |
| 29 | [Fortran](languages/fortran.md) | 10,126.5 | 2,510.4 | 17,742.6 | mixed_1000 | 1,000 | 99.10 | 1000/1000 | 2/2 |
| 30 | [J](languages/j.md) | 9,733.3 | 6,747.0 | 12,719.6 | mixed_1000 | 1,000 | 102.8 | 1000/1000 | 2/2 |
| 31 | [TypeScript](languages/typescript.md) | 9,497.0 | 1,301.9 | 17,692.1 | mixed_1000 | 1,000 | 105.8 | 1000/1000 | 2/2 |
| 32 | [Java](languages/java.md) | 8,198.5 | 3,512.3 | 12,884.7 | mixed_1000 | 1,000 | 122.2 | 1000/1000 | 2/2 |
| 33 | [Gleam](languages/gleam.md) | 8,026.3 | 6,714.5 | 9,338.1 | mixed_1000 | 1,000 | 124.6 | 1000/1000 | 2/2 |
| 34 | [Prolog](languages/prolog.md) | 7,946.9 | -9,644.8 | 25,538.6 | mixed_1000 | 1,000 | 129.8 | 1000/1000 | 2/2 |
| 35 | [Kotlin](languages/kotlin.md) | 6,691.9 | -345.77 | 13,729.7 | mixed_1000 | 1,000 | 150.5 | 1000/1000 | 2/2 |
| 36 | [Ruby](languages/ruby.md) | 5,216.0 | 4,712.5 | 5,719.5 | mixed_1000 | 1,000 | 191.7 | 1000/1000 | 2/2 |
| 37 | [AutoIt](languages/autoit.md) | 4,528.7 | 2,635.2 | 6,422.1 | mixed_1000 | 1,000 | 221.1 | 1000/1000 | 2/2 |
| 38 | [Scala](languages/scala.md) | 4,506.0 | 1,885.9 | 7,126.1 | mixed_1000 | 1,000 | 222.4 | 1000/1000 | 2/2 |
| 39 | [AutoHotkey](languages/autohotkey.md) | 3,312.9 | -2,789.5 | 9,415.3 | mixed_1000 | 1,000 | 308.3 | 1000/1000 | 2/2 |
| 40 | [Erlang](languages/erlang.md) | 2,527.8 | 2,357.3 | 2,698.3 | mixed_1000 | 1,000 | 395.6 | 1000/1000 | 2/2 |
| 41 | [R](languages/r.md) | 2,039.5 | 1,116.2 | 2,962.8 | mixed_1000 | 1,000 | 490.9 | 1000/1000 | 2/2 |
| 42 | [Elixir](languages/elixir.md) | 1,564.7 | 1,415.2 | 1,714.2 | mixed_1000 | 1,000 | 639.1 | 1000/1000 | 2/2 |
| 43 | [Julia](languages/julia.md) | 1,437.0 | 1,265.4 | 1,608.6 | mixed_1000 | 1,000 | 695.9 | 1000/1000 | 2/2 |
| 44 | [Wren](languages/wren.md) | 1,156.0 | 930.16 | 1,381.9 | mixed_1000 | 1,000 | 865.2 | 1000/1000 | 2/2 |
| 45 | [PowerShell](languages/powershell.md) | 790.57 | 753.74 | 827.40 | mixed_1000 | 1,000 | 1,264.9 | 1000/1000 | 2/2 |
| 46 | [Raku](languages/raku.md) | 485.41 | 467.91 | 502.92 | mixed_1000 | 1,000 | 2,060.1 | 1000/1000 | 2/2 |
| 47 | [Groovy](languages/groovy.md) | 352.92 | 247.00 | 458.85 | mixed_1000 | 1,000 | 2,835.1 | 1000/1000 | 2/2 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | CI95 low | CI95 high | Expressions | Verified | Repeats | CPU (ms) | Max rel error | Failure reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [AutoHotkey](languages/autohotkey.md) | errors_50 | passed | 419.08 | 388.68 | 449.49 | 50 | 50/50 | 2/2 | 54.69 | — |  |
| [AutoIt](languages/autoit.md) | errors_50 | passed | 930.49 | 677.02 | 1,184.0 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [C#](languages/csharp.md) | errors_50 | passed | 940.39 | 494.37 | 1,386.4 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [C++](languages/cpp.md) | errors_50 | passed | 1,940.7 | 1,652.8 | 2,228.6 | 50 | 50/50 | 2/2 | — | — |  |
| [C](languages/c.md) | errors_50 | passed | 1,686.5 | -1,417.8 | 4,790.7 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Clojure](languages/clojure.md) | errors_50 | passed | 1,090.3 | 912.26 | 1,268.4 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 1,008.9 | 151.77 | 1,866.0 | 50 | 50/50 | 2/2 | 0.000 | — |  |
| [D](languages/d.md) | errors_50 | passed | 1,996.5 | 1,806.8 | 2,186.2 | 50 | 50/50 | 2/2 | — | — |  |
| [Dart](languages/dart.md) | errors_50 | passed | 2,083.6 | 1,878.6 | 2,288.6 | 50 | 50/50 | 2/2 | — | — |  |
| [Elixir](languages/elixir.md) | errors_50 | passed | 81.97 | 76.51 | 87.42 | 50 | 50/50 | 2/2 | 2,156.2 | — |  |
| [Erlang](languages/erlang.md) | errors_50 | passed | 139.26 | 112.03 | 166.49 | 50 | 50/50 | 2/2 | 1,718.8 | — |  |
| [F#](languages/fsharp.md) | errors_50 | passed | 840.32 | 812.48 | 868.16 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Fennel](languages/fennel.md) | errors_50 | passed | 1,915.4 | -1,649.1 | 5,479.9 | 50 | 50/50 | 2/2 | — | — |  |
| [Fortran](languages/fortran.md) | errors_50 | passed | 1,829.3 | -2,319.3 | 5,977.8 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [FreeBASIC](languages/freebasic.md) | errors_50 | passed | 1,990.1 | 1,350.4 | 2,629.9 | 50 | 50/50 | 2/2 | — | — |  |
| [Gleam](languages/gleam.md) | errors_50 | passed | 615.31 | 517.47 | 713.16 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Go](languages/go.md) | errors_50 | passed | 2,004.6 | 1,708.9 | 2,300.3 | 50 | 50/50 | 2/2 | — | — |  |
| [Groovy](languages/groovy.md) | errors_50 | passed | 22.73 | 17.74 | 27.72 | 50 | 50/50 | 2/2 | 8,390.6 | — |  |
| [Haxe](languages/haxe.md) | errors_50 | passed | 949.99 | 874.97 | 1,025.0 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [J](languages/j.md) | errors_50 | passed | 748.21 | -825.36 | 2,321.8 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Janet](languages/janet.md) | errors_50 | passed | 1,527.6 | 1,486.4 | 1,568.8 | 50 | 50/50 | 2/2 | — | — |  |
| [Java](languages/java.md) | errors_50 | passed | 703.33 | 560.34 | 846.31 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 931.31 | 707.29 | 1,155.3 | 50 | 50/50 | 2/2 | 39.06 | — |  |
| [JScript](languages/jscript.md) | errors_50 | passed | 1,283.5 | 893.06 | 1,673.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Julia](languages/julia.md) | errors_50 | passed | 70.97 | 64.35 | 77.60 | 50 | 50/50 | 2/2 | 664.1 | — |  |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 475.82 | 408.94 | 542.71 | 50 | 50/50 | 2/2 | 93.75 | — |  |
| [Lua](languages/lua.md) | errors_50 | passed | 1,742.4 | 1,211.1 | 2,273.8 | 50 | 50/50 | 2/2 | — | — |  |
| [Nim](languages/nim.md) | errors_50 | passed | 2,221.9 | 961.44 | 3,482.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Odin](languages/odin.md) | errors_50 | passed | 2,096.2 | 1,378.8 | 2,813.6 | 50 | 50/50 | 2/2 | — | — |  |
| [Pascal](languages/pascal.md) | errors_50 | passed | 2,081.5 | 1,360.7 | 2,802.2 | 50 | 50/50 | 2/2 | — | — |  |
| [Perl](languages/perl.md) | errors_50 | passed | 1,176.7 | -1,258.6 | 3,612.0 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [PHP](languages/php.md) | errors_50 | passed | 1,071.0 | 311.60 | 1,830.4 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 120.72 | 97.99 | 143.45 | 50 | 50/50 | 2/2 | 859.4 | — |  |
| [Prolog](languages/prolog.md) | errors_50 | passed | 616.91 | 359.41 | 874.40 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Python](languages/python.md) | errors_50 | passed | 798.25 | 378.58 | 1,217.9 | 50 | 50/50 | 2/2 | 46.88 | — |  |
| [R](languages/r.md) | errors_50 | passed | 171.91 | 168.35 | 175.47 | 50 | 50/50 | 2/2 | 218.8 | — |  |
| [Raku](languages/raku.md) | errors_50 | passed | 53.07 | 27.88 | 78.27 | 50 | 50/50 | 2/2 | 1,218.8 | — |  |
| [Ruby](languages/ruby.md) | errors_50 | passed | 317.09 | 294.86 | 339.32 | 50 | 50/50 | 2/2 | 101.6 | — |  |
| [Rust](languages/rust.md) | errors_50 | passed | 1,796.0 | 57.55 | 3,534.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Scala](languages/scala.md) | errors_50 | passed | 304.07 | 271.54 | 336.61 | 50 | 50/50 | 2/2 | 203.1 | — |  |
| [Tcl](languages/tcl.md) | errors_50 | passed | 1,426.4 | 664.82 | 2,188.0 | 50 | 50/50 | 2/2 | — | — |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 686.75 | 478.04 | 895.46 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [V](languages/v.md) | errors_50 | passed | 2,267.8 | -1,419.9 | 5,955.4 | 50 | 50/50 | 2/2 | — | — |  |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 837.12 | 458.47 | 1,215.8 | 50 | 50/50 | 2/2 | 31.25 | — |  |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 1,007.9 | 723.02 | 1,292.8 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Wren](languages/wren.md) | errors_50 | passed | 68.84 | 63.61 | 74.08 | 50 | 50/50 | 2/2 | 945.3 | — |  |
| [Zig](languages/zig.md) | errors_50 | passed | 2,064.0 | 2,048.0 | 2,080.0 | 50 | 50/50 | 2/2 | — | — |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_100 | passed | 695.09 | 577.66 | 812.52 | 100 | 100/100 | 2/2 | 109.4 | 9.27397306934e-16 |  |
| [AutoIt](languages/autoit.md) | mixed_100 | passed | 1,315.6 | 62.18 | 2,569.1 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 1,814.0 | 488.00 | 3,140.1 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 3,931.4 | 2,013.9 | 5,848.9 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [C](languages/c.md) | mixed_100 | passed | 4,397.8 | -1,528.1 | 10,323.8 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 1,939.5 | -63.80 | 3,942.8 | 100 | 100/100 | 2/2 | 54.69 | 2.56395024851e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 1,827.3 | 951.55 | 2,703.0 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [D](languages/d.md) | mixed_100 | passed | 3,449.9 | -6,486.3 | 13,386.0 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Dart](languages/dart.md) | mixed_100 | passed | 4,307.5 | 2,877.5 | 5,737.4 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 160.82 | 108.13 | 213.51 | 100 | 100/100 | 2/2 | 2,734.4 | 9.27397306934e-16 |  |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 277.14 | 164.50 | 389.78 | 100 | 100/100 | 2/2 | 1,476.6 | 2.56395024851e-16 |  |
| [F#](languages/fsharp.md) | mixed_100 | passed | 1,708.8 | 1,559.2 | 1,858.5 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Fennel](languages/fennel.md) | mixed_100 | passed | 3,246.7 | 1,733.4 | 4,760.0 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 3,821.1 | 1,525.0 | 6,117.3 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_100 | passed | 3,800.0 | -208.87 | 7,808.9 | 100 | 100/100 | 2/2 | — | 6.955479802e-16 |  |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 1,242.0 | 1,061.8 | 1,422.2 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Go](languages/go.md) | mixed_100 | passed | 4,076.8 | 3,163.8 | 4,989.8 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 43.08 | 41.95 | 44.21 | 100 | 100/100 | 2/2 | 8,390.6 | 9.27397306934e-16 |  |
| [Haxe](languages/haxe.md) | mixed_100 | passed | 1,859.8 | -1,748.4 | 5,468.0 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [J](languages/j.md) | mixed_100 | passed | 1,658.1 | 1,004.8 | 2,311.3 | 100 | 100/100 | 2/2 | 15.62 | 3.84592537277e-16 |  |
| [Janet](languages/janet.md) | mixed_100 | passed | 2,931.5 | -3,328.2 | 9,191.1 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,504.9 | 1,072.8 | 1,937.0 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 1,713.5 | -166.97 | 3,594.0 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [JScript](languages/jscript.md) | mixed_100 | passed | 2,365.1 | 1,826.1 | 2,904.0 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [Julia](languages/julia.md) | mixed_100 | passed | 149.70 | 148.97 | 150.44 | 100 | 100/100 | 2/2 | 648.4 | 2.56395024851e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 932.36 | 334.94 | 1,529.8 | 100 | 100/100 | 2/2 | 109.4 | 9.27397306934e-16 |  |
| [Lua](languages/lua.md) | mixed_100 | passed | 3,296.1 | 2,849.0 | 3,743.3 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [Nim](languages/nim.md) | mixed_100 | passed | 3,760.9 | -1,454.5 | 8,976.2 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Odin](languages/odin.md) | mixed_100 | passed | 3,690.6 | -3,060.3 | 10,441.6 | 100 | 100/100 | 2/2 | 0.000 | 2.56395024851e-16 |  |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 4,206.1 | 4,033.4 | 4,378.7 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Perl](languages/perl.md) | mixed_100 | passed | 2,635.8 | 1,985.8 | 3,285.8 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PHP](languages/php.md) | mixed_100 | passed | 2,302.6 | -2,512.9 | 7,118.2 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 214.62 | 196.05 | 233.19 | 100 | 100/100 | 2/2 | 914.1 | 9.27397306934e-16 |  |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 1,280.0 | 654.67 | 1,905.2 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Python](languages/python.md) | mixed_100 | passed | 1,590.7 | 1,589.5 | 1,591.9 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [R](languages/r.md) | mixed_100 | passed | 331.26 | 306.12 | 356.40 | 100 | 100/100 | 2/2 | 226.6 | 2.56395024851e-16 |  |
| [Raku](languages/raku.md) | mixed_100 | passed | 94.31 | 70.38 | 118.24 | 100 | 100/100 | 2/2 | 1,320.3 | 8.11472643567e-16 |  |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 607.95 | 257.85 | 958.06 | 100 | 100/100 | 2/2 | 117.2 | 2.56395024851e-16 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 3,790.8 | 3,597.5 | 3,984.1 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Scala](languages/scala.md) | mixed_100 | passed | 553.12 | 237.22 | 869.03 | 100 | 100/100 | 2/2 | 257.8 | 9.27397306934e-16 |  |
| [Tcl](languages/tcl.md) | mixed_100 | passed | 3,088.1 | 2,121.6 | 4,054.5 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,204.2 | 932.62 | 1,475.7 | 100 | 100/100 | 2/2 | 46.88 | 2.56395024851e-16 |  |
| [V](languages/v.md) | mixed_100 | passed | 3,987.9 | 3,870.4 | 4,105.4 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 1,667.7 | -1,795.9 | 5,131.4 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 1,951.1 | 1,622.7 | 2,279.5 | 100 | 100/100 | 2/2 | 39.06 | 3.71068841692e-15 |  |
| [Wren](languages/wren.md) | mixed_100 | passed | 134.84 | 120.54 | 149.14 | 100 | 100/100 | 2/2 | 953.1 | 4.23272269133e-14 |  |
| [Zig](languages/zig.md) | mixed_100 | passed | 4,060.4 | 3,718.2 | 4,402.6 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [AutoHotkey](languages/autohotkey.md) | mixed_1000 | passed | 3,312.9 | -2,789.5 | 9,415.3 | 1,000 | 1000/1000 | 2/2 | 218.8 | 9.02071241352e-15 |  |
| [AutoIt](languages/autoit.md) | mixed_1000 | passed | 4,528.7 | 2,635.2 | 6,422.1 | 1,000 | 1000/1000 | 2/2 | 164.1 | 9.02071241352e-15 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 13,577.1 | 5,939.7 | 21,214.5 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 19,966.4 | 14,452.5 | 25,480.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [C](languages/c.md) | mixed_1000 | passed | 16,180.6 | -23,359.5 | 55,720.7 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 13,373.7 | -10,237.2 | 36,984.6 | 1,000 | 1000/1000 | 2/2 | 39.06 | 8.881784197e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 13,690.1 | 5,833.0 | 21,547.3 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [D](languages/d.md) | mixed_1000 | passed | 16,858.6 | -22,326.2 | 56,043.5 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [Dart](languages/dart.md) | mixed_1000 | passed | 13,898.1 | 4,078.7 | 23,717.5 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 1,564.7 | 1,415.2 | 1,714.2 | 1,000 | 1000/1000 | 2/2 | 2,445.3 | 9.02071241352e-15 |  |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 2,527.8 | 2,357.3 | 2,698.3 | 1,000 | 1000/1000 | 2/2 | 1,820.3 | 8.881784197e-16 |  |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 16,373.1 | 10,861.4 | 21,884.8 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [Fennel](languages/fennel.md) | mixed_1000 | passed | 15,341.8 | -9,556.6 | 40,240.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 10,126.5 | 2,510.4 | 17,742.6 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [FreeBASIC](languages/freebasic.md) | mixed_1000 | passed | 18,720.6 | 9,403.8 | 28,037.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 9.02071241352e-15 |  |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 8,026.3 | 6,714.5 | 9,338.1 | 1,000 | 1000/1000 | 2/2 | 46.88 | 8.881784197e-16 |  |
| [Go](languages/go.md) | mixed_1000 | passed | 19,190.7 | 12,844.9 | 25,536.4 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 352.92 | 247.00 | 458.85 | 1,000 | 1000/1000 | 2/2 | 10,875.0 | 9.02071241352e-15 |  |
| [Haxe](languages/haxe.md) | mixed_1000 | passed | 12,976.4 | -2,568.2 | 28,521.0 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [J](languages/j.md) | mixed_1000 | passed | 9,733.3 | 6,747.0 | 12,719.6 | 1,000 | 1000/1000 | 2/2 | 78.12 | 1.09289400395e-14 |  |
| [Janet](languages/janet.md) | mixed_1000 | passed | 16,132.4 | -24,327.4 | 56,592.3 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 8,198.5 | 3,512.3 | 12,884.7 | 1,000 | 1000/1000 | 2/2 | 109.4 | 9.02071241352e-15 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 14,087.6 | 9,593.7 | 18,581.6 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [JScript](languages/jscript.md) | mixed_1000 | passed | 11,617.8 | -10,254.8 | 33,490.4 | 1,000 | 1000/1000 | 2/2 | 54.69 | 9.02071241352e-15 |  |
| [Julia](languages/julia.md) | mixed_1000 | passed | 1,437.0 | 1,265.4 | 1,608.6 | 1,000 | 1000/1000 | 2/2 | 632.8 | 8.881784197e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 6,691.9 | -345.77 | 13,729.7 | 1,000 | 1000/1000 | 2/2 | 203.1 | 9.02071241352e-15 |  |
| [Lua](languages/lua.md) | mixed_1000 | passed | 17,708.5 | 17,081.2 | 18,335.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Nim](languages/nim.md) | mixed_1000 | passed | 19,619.7 | 10,661.1 | 28,578.3 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Odin](languages/odin.md) | mixed_1000 | passed | 17,547.8 | -18,964.7 | 54,060.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 20,176.4 | 17,838.1 | 22,514.7 | 1,000 | 1000/1000 | 2/2 | 15.62 | 7.77156117238e-16 |  |
| [Perl](languages/perl.md) | mixed_1000 | passed | 11,976.4 | 8,152.0 | 15,800.7 | 1,000 | 1000/1000 | 2/2 | 31.25 | 8.881784197e-16 |  |
| [PHP](languages/php.md) | mixed_1000 | passed | 12,817.1 | 4,704.9 | 20,929.3 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 790.57 | 753.74 | 827.40 | 1,000 | 1000/1000 | 2/2 | 1,859.4 | 9.02071241352e-15 |  |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 7,946.9 | -9,644.8 | 25,538.6 | 1,000 | 1000/1000 | 2/2 | 62.50 | 8.881784197e-16 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 13,446.7 | -1,249.4 | 28,142.8 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [R](languages/r.md) | mixed_1000 | passed | 2,039.5 | 1,116.2 | 2,962.8 | 1,000 | 1000/1000 | 2/2 | 437.5 | 8.881784197e-16 |  |
| [Raku](languages/raku.md) | mixed_1000 | passed | 485.41 | 467.91 | 502.92 | 1,000 | 1000/1000 | 2/2 | 1,546.9 | 9.02071241352e-15 |  |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 5,216.0 | 4,712.5 | 5,719.5 | 1,000 | 1000/1000 | 2/2 | 140.6 | 8.881784197e-16 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 19,629.0 | 18,934.1 | 20,323.9 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Scala](languages/scala.md) | mixed_1000 | passed | 4,506.0 | 1,885.9 | 7,126.1 | 1,000 | 1000/1000 | 2/2 | 296.9 | 9.02071241352e-15 |  |
| [Tcl](languages/tcl.md) | mixed_1000 | passed | 15,402.1 | -13,550.0 | 44,354.3 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 9,497.0 | 1,301.9 | 17,692.1 | 1,000 | 1000/1000 | 2/2 | 70.31 | 8.881784197e-16 |  |
| [V](languages/v.md) | mixed_1000 | passed | 19,728.1 | 14,831.5 | 24,624.8 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 12,316.9 | 5,237.9 | 19,395.9 | 1,000 | 1000/1000 | 2/2 | 46.88 | 8.881784197e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 11,124.0 | 3,659.2 | 18,588.9 | 1,000 | 1000/1000 | 2/2 | 39.06 | 8.67376193608e-15 |  |
| [Wren](languages/wren.md) | mixed_1000 | passed | 1,156.0 | 930.16 | 1,381.9 | 1,000 | 1000/1000 | 2/2 | 1,015.6 | 4.51833692412e-14 |  |
| [Zig](languages/zig.md) | mixed_1000 | passed | 19,386.2 | 7,425.6 | 31,346.8 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [AutoHotkey](languages/autohotkey.md) | nested_100 | passed | 535.63 | 352.99 | 718.27 | 100 | 100/100 | 2/2 | 132.8 | 7.1054273576e-16 |  |
| [AutoIt](languages/autoit.md) | nested_100 | passed | 1,134.2 | 1,122.2 | 1,146.2 | 100 | 100/100 | 2/2 | 62.50 | 7.1054273576e-16 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,938.6 | 415.11 | 3,462.1 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 3,912.6 | 1,589.7 | 6,235.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [C](languages/c.md) | nested_100 | passed | 3,854.1 | 1,818.9 | 5,889.2 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Clojure](languages/clojure.md) | nested_100 | passed | 2,128.3 | 2,051.0 | 2,205.5 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 1,903.4 | 1,829.1 | 1,977.8 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [D](languages/d.md) | nested_100 | passed | 4,027.7 | 3,894.6 | 4,160.7 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Dart](languages/dart.md) | nested_100 | passed | 2,739.5 | -6,321.7 | 11,800.7 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Elixir](languages/elixir.md) | nested_100 | passed | 161.89 | 138.49 | 185.29 | 100 | 100/100 | 2/2 | 2,984.4 | 7.1054273576e-16 |  |
| [Erlang](languages/erlang.md) | nested_100 | passed | 278.74 | 178.98 | 378.50 | 100 | 100/100 | 2/2 | 1,390.6 | 7.1054273576e-16 |  |
| [F#](languages/fsharp.md) | nested_100 | passed | 1,745.2 | 1,557.0 | 1,933.3 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Fennel](languages/fennel.md) | nested_100 | passed | 3,524.2 | 1,063.8 | 5,984.5 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Fortran](languages/fortran.md) | nested_100 | passed | 3,870.0 | 2,909.7 | 4,830.3 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [FreeBASIC](languages/freebasic.md) | nested_100 | passed | 4,168.1 | 2,715.8 | 5,620.3 | 100 | 100/100 | 2/2 | — | 8.28966525053e-16 |  |
| [Gleam](languages/gleam.md) | nested_100 | passed | 1,214.7 | 480.45 | 1,948.9 | 100 | 100/100 | 2/2 | 62.50 | 7.1054273576e-16 |  |
| [Go](languages/go.md) | nested_100 | passed | 4,039.4 | 3,870.3 | 4,208.4 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Groovy](languages/groovy.md) | nested_100 | passed | 42.13 | 33.16 | 51.10 | 100 | 100/100 | 2/2 | 8,781.2 | 7.1054273576e-16 |  |
| [Haxe](languages/haxe.md) | nested_100 | passed | 2,016.1 | 773.85 | 3,258.4 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [J](languages/j.md) | nested_100 | passed | 1,282.8 | 1,006.6 | 1,559.1 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Janet](languages/janet.md) | nested_100 | passed | 3,117.7 | 2,819.8 | 3,415.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,393.4 | -1,819.4 | 4,606.3 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 1,896.6 | 1,886.3 | 1,906.9 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [JScript](languages/jscript.md) | nested_100 | passed | 1,754.5 | 1,659.3 | 1,849.7 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Julia](languages/julia.md) | nested_100 | passed | 148.61 | 141.02 | 156.21 | 100 | 100/100 | 2/2 | 656.2 | 7.1054273576e-16 |  |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 895.72 | 745.01 | 1,046.4 | 100 | 100/100 | 2/2 | 78.12 | 7.1054273576e-16 |  |
| [Lua](languages/lua.md) | nested_100 | passed | 3,742.0 | -6,018.4 | 13,502.3 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [Nim](languages/nim.md) | nested_100 | passed | 4,017.0 | 4,011.5 | 4,022.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Odin](languages/odin.md) | nested_100 | passed | 3,992.6 | 3,919.7 | 4,065.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Pascal](languages/pascal.md) | nested_100 | passed | 4,774.7 | -2,924.7 | 12,474.1 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Perl](languages/perl.md) | nested_100 | passed | 2,754.9 | 1,816.8 | 3,693.1 | 100 | 100/100 | 2/2 | 31.25 | 7.1054273576e-16 |  |
| [PHP](languages/php.md) | nested_100 | passed | 2,183.1 | 322.52 | 4,043.6 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 172.59 | 143.69 | 201.50 | 100 | 100/100 | 2/2 | 1,125.0 | 7.1054273576e-16 |  |
| [Prolog](languages/prolog.md) | nested_100 | passed | 1,264.3 | 355.36 | 2,173.2 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Python](languages/python.md) | nested_100 | passed | 1,338.1 | -355.77 | 3,031.9 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [R](languages/r.md) | nested_100 | passed | 328.18 | 280.26 | 376.10 | 100 | 100/100 | 2/2 | 210.9 | 7.1054273576e-16 |  |
| [Raku](languages/raku.md) | nested_100 | passed | 88.74 | 80.61 | 96.87 | 100 | 100/100 | 2/2 | 1,296.9 | 7.47939721853e-16 |  |
| [Ruby](languages/ruby.md) | nested_100 | passed | 613.63 | 367.84 | 859.43 | 100 | 100/100 | 2/2 | 125.0 | 7.1054273576e-16 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 4,062.9 | 3,765.9 | 4,359.9 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Scala](languages/scala.md) | nested_100 | passed | 517.02 | 388.83 | 645.22 | 100 | 100/100 | 2/2 | 164.1 | 7.1054273576e-16 |  |
| [Tcl](languages/tcl.md) | nested_100 | passed | 2,742.7 | 149.11 | 5,336.2 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,232.6 | 853.97 | 1,611.3 | 100 | 100/100 | 2/2 | 39.06 | 7.1054273576e-16 |  |
| [V](languages/v.md) | nested_100 | passed | 4,148.4 | 3,594.8 | 4,702.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 1,436.3 | -789.17 | 3,661.8 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 2,090.3 | -158.17 | 4,338.8 | 100 | 100/100 | 2/2 | 15.62 | 4.44870120262e-15 |  |
| [Wren](languages/wren.md) | nested_100 | passed | 132.50 | 105.99 | 159.00 | 100 | 100/100 | 2/2 | 914.1 | 3.28480412269e-14 |  |
| [Zig](languages/zig.md) | nested_100 | passed | 10,888.7 | -7,732.3 | 29,509.7 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [AutoHotkey](languages/autohotkey.md) | precision_50 | passed | 409.07 | 378.30 | 439.83 | 50 | 50/50 | 2/2 | 117.2 | 2.22044604925e-16 |  |
| [AutoIt](languages/autoit.md) | precision_50 | passed | 952.91 | -1,757.8 | 3,663.6 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 985.86 | 781.98 | 1,189.7 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 2,126.1 | 1,568.6 | 2,683.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [C](languages/c.md) | precision_50 | passed | 2,052.2 | 1,324.8 | 2,779.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Clojure](languages/clojure.md) | precision_50 | passed | 1,087.7 | -2,437.1 | 4,612.5 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 917.29 | 536.03 | 1,298.5 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [D](languages/d.md) | precision_50 | passed | 2,150.5 | -317.21 | 4,618.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Dart](languages/dart.md) | precision_50 | passed | 2,123.2 | 1,219.7 | 3,026.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Elixir](languages/elixir.md) | precision_50 | passed | 83.72 | 71.71 | 95.74 | 50 | 50/50 | 2/2 | 2,648.4 | 2.22044604925e-16 |  |
| [Erlang](languages/erlang.md) | precision_50 | passed | 133.61 | 115.66 | 151.56 | 50 | 50/50 | 2/2 | 1,062.5 | 2.22044604925e-16 |  |
| [F#](languages/fsharp.md) | precision_50 | passed | 782.40 | -326.54 | 1,891.3 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [Fennel](languages/fennel.md) | precision_50 | passed | 1,527.5 | 426.47 | 2,628.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Fortran](languages/fortran.md) | precision_50 | passed | 1,929.3 | -141.97 | 4,000.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [FreeBASIC](languages/freebasic.md) | precision_50 | passed | 2,231.8 | 917.47 | 3,546.1 | 50 | 50/50 | 2/2 | — | 3.88578058619e-16 |  |
| [Gleam](languages/gleam.md) | precision_50 | passed | 666.97 | 180.94 | 1,153.0 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Go](languages/go.md) | precision_50 | passed | 1,672.9 | -336.27 | 3,682.1 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Groovy](languages/groovy.md) | precision_50 | passed | 21.97 | 20.06 | 23.89 | 50 | 50/50 | 2/2 | 8,664.1 | 2.22044604925e-16 |  |
| [Haxe](languages/haxe.md) | precision_50 | passed | 962.62 | 958.11 | 967.13 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [J](languages/j.md) | precision_50 | passed | 823.37 | 648.69 | 998.05 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Janet](languages/janet.md) | precision_50 | passed | 1,457.7 | 76.61 | 2,838.7 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Java](languages/java.md) | precision_50 | passed | 752.04 | 256.92 | 1,247.2 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 924.86 | 714.05 | 1,135.7 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [JScript](languages/jscript.md) | precision_50 | passed | 1,073.6 | -1,262.4 | 3,409.7 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [Julia](languages/julia.md) | precision_50 | passed | 72.27 | 72.09 | 72.44 | 50 | 50/50 | 2/2 | 640.6 | 2.22044604925e-16 |  |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 541.35 | 258.79 | 823.91 | 50 | 50/50 | 2/2 | 62.50 | 2.22044604925e-16 |  |
| [Lua](languages/lua.md) | precision_50 | passed | 1,681.0 | 1,497.7 | 1,864.3 | 50 | 50/50 | 2/2 | — | 3.4542034091e-15 |  |
| [Nim](languages/nim.md) | precision_50 | passed | 2,044.9 | -958.34 | 5,048.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Odin](languages/odin.md) | precision_50 | passed | 1,781.1 | 378.01 | 3,184.3 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Pascal](languages/pascal.md) | precision_50 | passed | 2,080.0 | 1,573.4 | 2,586.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Perl](languages/perl.md) | precision_50 | passed | 1,401.4 | 1,161.8 | 1,641.0 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [PHP](languages/php.md) | precision_50 | passed | 1,028.8 | 781.75 | 1,275.9 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 133.47 | 115.20 | 151.74 | 50 | 50/50 | 2/2 | 789.1 | 2.22044604925e-16 |  |
| [Prolog](languages/prolog.md) | precision_50 | passed | 609.13 | 368.55 | 849.72 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [Python](languages/python.md) | precision_50 | passed | 823.63 | 777.11 | 870.15 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [R](languages/r.md) | precision_50 | passed | 173.08 | 132.35 | 213.82 | 50 | 50/50 | 2/2 | 195.3 | 2.22044604925e-16 |  |
| [Raku](languages/raku.md) | precision_50 | passed | 53.46 | 34.15 | 72.78 | 50 | 50/50 | 2/2 | 1,242.2 | 2.22044604925e-16 |  |
| [Ruby](languages/ruby.md) | precision_50 | passed | 319.43 | 165.93 | 472.93 | 50 | 50/50 | 2/2 | 117.2 | 2.22044604925e-16 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 2,621.3 | -1,211.6 | 6,454.2 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Scala](languages/scala.md) | precision_50 | passed | 303.39 | 235.90 | 370.89 | 50 | 50/50 | 2/2 | 250.0 | 2.22044604925e-16 |  |
| [Tcl](languages/tcl.md) | precision_50 | passed | 1,572.0 | 1,380.4 | 1,763.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 696.07 | 683.10 | 709.04 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [V](languages/v.md) | precision_50 | passed | 1,969.6 | 1,796.2 | 2,143.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 732.23 | -213.59 | 1,678.0 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 1,044.6 | 180.44 | 1,908.8 | 50 | 50/50 | 2/2 | 15.62 | 3.4542034091e-15 |  |
| [Wren](languages/wren.md) | precision_50 | passed | 67.62 | 65.23 | 70.01 | 50 | 50/50 | 2/2 | 906.2 | 2.13246672862e-14 |  |
| [Zig](languages/zig.md) | precision_50 | passed | 3,787.5 | -18,157.5 | 25,732.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [AutoHotkey](languages/autohotkey.md) | single | passed | 9.25 | 1.30 | 17.21 | 1 | 1/1 | 2/2 | 46.88 | 0.0 |  |
| [AutoIt](languages/autoit.md) | single | passed | 21.83 | -9.55 | 53.20 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [C#](languages/csharp.md) | single | passed | 19.02 | 17.85 | 20.19 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [C++](languages/cpp.md) | single | passed | 37.93 | 9.69 | 66.17 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [C](languages/c.md) | single | passed | 46.24 | 26.46 | 66.01 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Clojure](languages/clojure.md) | single | passed | 27.68 | 25.40 | 29.96 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 18.91 | 18.06 | 19.75 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [D](languages/d.md) | single | passed | 39.29 | 19.19 | 59.40 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Dart](languages/dart.md) | single | passed | 33.60 | -2.93 | 70.12 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Elixir](languages/elixir.md) | single | passed | 1.65 | 1.52 | 1.79 | 1 | 1/1 | 2/2 | 2,945.3 | 0.0 |  |
| [Erlang](languages/erlang.md) | single | passed | 2.89 | 2.10 | 3.68 | 1 | 1/1 | 2/2 | 734.4 | 0.0 |  |
| [F#](languages/fsharp.md) | single | passed | 15.46 | -8.17 | 39.09 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Fennel](languages/fennel.md) | single | passed | 32.95 | 13.13 | 52.76 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Fortran](languages/fortran.md) | single | passed | 32.73 | 26.78 | 38.69 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [FreeBASIC](languages/freebasic.md) | single | passed | 30.04 | 22.75 | 37.32 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Gleam](languages/gleam.md) | single | passed | 11.92 | 4.59 | 19.25 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Go](languages/go.md) | single | passed | 34.57 | -58.48 | 127.61 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Groovy](languages/groovy.md) | single | passed | 0.46 | 0.34 | 0.57 | 1 | 1/1 | 2/2 | 8,406.2 | 0.0 |  |
| [Haxe](languages/haxe.md) | single | passed | 19.09 | 10.93 | 27.24 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [J](languages/j.md) | single | passed | 13.24 | -6.29 | 32.76 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [Janet](languages/janet.md) | single | passed | 31.58 | 21.99 | 41.18 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Java](languages/java.md) | single | passed | 13.33 | -10.86 | 37.52 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [JavaScript](languages/javascript.md) | single | passed | 18.75 | 14.95 | 22.54 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [JScript](languages/jscript.md) | single | passed | 20.99 | -24.35 | 66.33 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Julia](languages/julia.md) | single | passed | 1.47 | 1.27 | 1.67 | 1 | 1/1 | 2/2 | 648.4 | 0.0 |  |
| [Kotlin](languages/kotlin.md) | single | passed | 9.46 | 1.16 | 17.76 | 1 | 1/1 | 2/2 | 54.69 | 0.0 |  |
| [Lua](languages/lua.md) | single | passed | 32.90 | 22.93 | 42.88 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Nim](languages/nim.md) | single | passed | 37.17 | -19.19 | 93.54 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Odin](languages/odin.md) | single | passed | 37.49 | -31.65 | 106.64 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Pascal](languages/pascal.md) | single | passed | 36.29 | -12.77 | 85.35 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Perl](languages/perl.md) | single | passed | 28.38 | 25.87 | 30.89 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [PHP](languages/php.md) | single | passed | 25.83 | 16.65 | 35.02 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.70 | 3.17 | 4.23 | 1 | 1/1 | 2/2 | 328.1 | 0.0 |  |
| [Prolog](languages/prolog.md) | single | passed | 10.37 | -24.33 | 45.07 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [Python](languages/python.md) | single | passed | 17.46 | 15.93 | 18.99 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [R](languages/r.md) | single | passed | 3.68 | 3.49 | 3.87 | 1 | 1/1 | 2/2 | 187.5 | 0.0 |  |
| [Raku](languages/raku.md) | single | passed | 1.07 | 0.14 | 1.99 | 1 | 1/1 | 2/2 | 1,273.4 | 0.0 |  |
| [Ruby](languages/ruby.md) | single | passed | 6.40 | 5.39 | 7.41 | 1 | 1/1 | 2/2 | 117.2 | 0.0 |  |
| [Rust](languages/rust.md) | single | passed | 32.61 | -31.08 | 96.30 | 1 | 1/1 | 2/2 | 0.000 | 0.0 |  |
| [Scala](languages/scala.md) | single | passed | 5.45 | 2.54 | 8.36 | 1 | 1/1 | 2/2 | 179.7 | 0.0 |  |
| [Tcl](languages/tcl.md) | single | passed | 30.50 | -2.76 | 63.75 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [TypeScript](languages/typescript.md) | single | passed | 12.53 | 9.01 | 16.06 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [V](languages/v.md) | single | passed | 46.73 | -65.07 | 158.54 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [VB.NET](languages/vbnet.md) | single | passed | 19.75 | 16.06 | 23.44 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [VBScript](languages/vbscript.md) | single | passed | 24.25 | -32.40 | 80.89 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Wren](languages/wren.md) | single | passed | 1.36 | 1.01 | 1.70 | 1 | 1/1 | 2/2 | 1,000.0 | 0.0 |  |
| [Zig](languages/zig.md) | single | passed | 58.74 | -189.42 | 306.89 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [AutoHotkey](languages/autohotkey.md) | trig_100 | passed | 687.47 | 449.20 | 925.74 | 100 | 100/100 | 2/2 | 101.6 | 2.11877655631e-15 |  |
| [AutoIt](languages/autoit.md) | trig_100 | passed | 1,739.3 | 1,047.9 | 2,430.8 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 1,642.5 | -2,690.2 | 5,975.2 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 3,937.6 | 1,019.4 | 6,855.8 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [C](languages/c.md) | trig_100 | passed | 3,641.5 | 2,740.7 | 4,542.2 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Clojure](languages/clojure.md) | trig_100 | passed | 2,129.8 | 187.44 | 4,072.1 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 1,805.6 | 1,312.2 | 2,299.0 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [D](languages/d.md) | trig_100 | passed | 4,072.9 | 3,359.4 | 4,786.3 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Dart](languages/dart.md) | trig_100 | passed | 3,892.3 | 503.92 | 7,280.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Elixir](languages/elixir.md) | trig_100 | passed | 168.98 | 161.81 | 176.15 | 100 | 100/100 | 2/2 | 2,210.9 | 2.11877655631e-15 |  |
| [Erlang](languages/erlang.md) | trig_100 | passed | 270.47 | 207.28 | 333.67 | 100 | 100/100 | 2/2 | 1,648.4 | 2.11877655631e-15 |  |
| [F#](languages/fsharp.md) | trig_100 | passed | 1,545.4 | -838.04 | 3,928.8 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [Fennel](languages/fennel.md) | trig_100 | passed | 3,039.1 | -4,409.7 | 10,488.0 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Fortran](languages/fortran.md) | trig_100 | passed | 3,831.5 | 1,545.7 | 6,117.3 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [FreeBASIC](languages/freebasic.md) | trig_100 | passed | 4,118.9 | 4,058.6 | 4,179.3 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Gleam](languages/gleam.md) | trig_100 | passed | 1,224.9 | 1,100.1 | 1,349.8 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Go](languages/go.md) | trig_100 | passed | 4,017.4 | 1,579.8 | 6,455.0 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Groovy](languages/groovy.md) | trig_100 | passed | 42.32 | 35.74 | 48.90 | 100 | 100/100 | 2/2 | 8,789.1 | 2.11877655631e-15 |  |
| [Haxe](languages/haxe.md) | trig_100 | passed | 1,869.7 | -53.28 | 3,792.6 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [J](languages/j.md) | trig_100 | passed | 1,729.3 | 1,477.6 | 1,980.9 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Janet](languages/janet.md) | trig_100 | passed | 3,015.5 | 1,832.3 | 4,198.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,511.7 | 641.94 | 2,381.5 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,907.6 | 1,690.3 | 2,124.9 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [JScript](languages/jscript.md) | trig_100 | passed | 1,727.1 | 1,305.1 | 2,149.1 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [Julia](languages/julia.md) | trig_100 | passed | 146.60 | 140.50 | 152.70 | 100 | 100/100 | 2/2 | 617.2 | 2.11877655631e-15 |  |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 1,024.9 | 440.53 | 1,609.2 | 100 | 100/100 | 2/2 | 93.75 | 2.11877655631e-15 |  |
| [Lua](languages/lua.md) | trig_100 | passed | 5,028.2 | -1,842.0 | 11,898.3 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [Nim](languages/nim.md) | trig_100 | passed | 3,835.6 | 1,872.6 | 5,798.6 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Odin](languages/odin.md) | trig_100 | passed | 3,914.6 | 1,243.3 | 6,585.9 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Pascal](languages/pascal.md) | trig_100 | passed | 5,024.6 | 200.68 | 9,848.5 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Perl](languages/perl.md) | trig_100 | passed | 2,722.0 | 2,389.8 | 3,054.3 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [PHP](languages/php.md) | trig_100 | passed | 2,171.5 | -2,451.8 | 6,794.9 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 225.27 | 224.61 | 225.94 | 100 | 100/100 | 2/2 | 968.8 | 2.11877655631e-15 |  |
| [Prolog](languages/prolog.md) | trig_100 | passed | 1,247.0 | 834.91 | 1,659.0 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,654.2 | 1,301.8 | 2,006.6 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [R](languages/r.md) | trig_100 | passed | 325.18 | 288.51 | 361.85 | 100 | 100/100 | 2/2 | 203.1 | 2.11877655631e-15 |  |
| [Raku](languages/raku.md) | trig_100 | passed | 94.35 | 43.98 | 144.73 | 100 | 100/100 | 2/2 | 1,257.8 | 2.11877655631e-15 |  |
| [Ruby](languages/ruby.md) | trig_100 | passed | 574.06 | 517.72 | 630.40 | 100 | 100/100 | 2/2 | 125.0 | 2.11877655631e-15 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 4,496.6 | 3,510.4 | 5,482.9 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Scala](languages/scala.md) | trig_100 | passed | 592.12 | 515.87 | 668.36 | 100 | 100/100 | 2/2 | 203.1 | 2.11877655631e-15 |  |
| [Tcl](languages/tcl.md) | trig_100 | passed | 3,216.4 | 2,756.0 | 3,676.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,289.9 | 921.48 | 1,658.4 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [V](languages/v.md) | trig_100 | passed | 3,694.0 | 783.00 | 6,605.1 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 1,849.3 | 686.40 | 3,012.1 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 2,463.3 | 1,530.8 | 3,395.8 | 100 | 100/100 | 2/2 | 23.44 | 2.41194357536e-15 |  |
| [Wren](languages/wren.md) | trig_100 | passed | 135.70 | 119.34 | 152.06 | 100 | 100/100 | 2/2 | 945.3 | 3.89541340588e-14 |  |
| [Zig](languages/zig.md) | trig_100 | passed | 3,988.3 | 3,093.8 | 4,882.8 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
- Repeats are sequential (never concurrent). Raw repeat summaries (duration, throughput, verified outputs, peak RSS, CPU time, exit code, status) are stored per workload in the JSON and per-language reports.
