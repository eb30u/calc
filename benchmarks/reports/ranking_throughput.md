# Throughput Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Batch throughput (expr/s):** one process evaluates a whole workload through the stdin protocol; throughput is `count / wall_seconds` and includes process startup and I/O (amortized over the batch). Each workload is repeated sequentially (`--repeats`; default quick 1 / dev 2 / official 5) and **every repeat is verified**. Headline value is the p50 across completed repeats; CI95 is shown where repeat count > 1 (t-distribution, small-sample caveat).
- CPU time is the psutil process-tree user+system time sampled every ~5 ms (lower bound) and may exceed 100% utilization on multi-core runs.
- The representative workload is `mixed_1000` when present, otherwise the largest verified workload.
- Only languages with overall status `passed` and verified batch output are ranked; fast-but-wrong results are marked `failed` and excluded. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Representative batch throughput (expr/s, higher is better)

| Rank | Language | Throughput (expr/s) | CI95 low | CI95 high | Workload | Expressions | Batch time (ms) | Verified | Repeats |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Lua](languages/lua.md) | 22,195.9 | -35,854.6 | 80,246.5 | mixed_1000 | 1,000 | 47.05 | 1000/1000 | 2/2 |
| 2 | [Nim](languages/nim.md) | 19,494.6 | -19,277.2 | 58,266.3 | mixed_1000 | 1,000 | 52.58 | 1000/1000 | 2/2 |
| 3 | [C](languages/c.md) | 18,633.0 | 6,067.8 | 31,198.1 | mixed_1000 | 1,000 | 53.82 | 1000/1000 | 2/2 |
| 4 | [Dart](languages/dart.md) | 18,402.0 | 4,532.0 | 32,271.9 | mixed_1000 | 1,000 | 54.53 | 1000/1000 | 2/2 |
| 5 | [Pascal](languages/pascal.md) | 18,100.3 | 12,454.8 | 23,745.8 | mixed_1000 | 1,000 | 55.28 | 1000/1000 | 2/2 |
| 6 | [C++](languages/cpp.md) | 17,984.2 | -4,720.8 | 40,689.2 | mixed_1000 | 1,000 | 56.16 | 1000/1000 | 2/2 |
| 7 | [Go](languages/go.md) | 17,702.2 | 14,742.7 | 20,661.7 | mixed_1000 | 1,000 | 56.50 | 1000/1000 | 2/2 |
| 8 | [Zig](languages/zig.md) | 17,315.8 | 13,444.3 | 21,187.2 | mixed_1000 | 1,000 | 57.77 | 1000/1000 | 2/2 |
| 9 | [Rust](languages/rust.md) | 17,288.3 | -10,985.8 | 45,562.3 | mixed_1000 | 1,000 | 58.82 | 1000/1000 | 2/2 |
| 10 | [Clojure](languages/clojure.md) | 16,559.7 | -3,415.6 | 36,535.0 | mixed_1000 | 1,000 | 60.94 | 1000/1000 | 2/2 |
| 11 | [Odin](languages/odin.md) | 16,427.8 | -25,277.5 | 58,133.0 | mixed_1000 | 1,000 | 63.40 | 1000/1000 | 2/2 |
| 12 | [JavaScript](languages/javascript.md) | 16,336.3 | -20,782.5 | 53,455.1 | mixed_1000 | 1,000 | 63.24 | 1000/1000 | 2/2 |
| 13 | [C#](languages/csharp.md) | 15,515.4 | -16,781.2 | 47,812.1 | mixed_1000 | 1,000 | 66.23 | 1000/1000 | 2/2 |
| 14 | [F#](languages/fsharp.md) | 14,120.9 | 2,755.6 | 25,486.2 | mixed_1000 | 1,000 | 71.10 | 1000/1000 | 2/2 |
| 15 | [PHP](languages/php.md) | 13,003.5 | 7,142.3 | 18,864.6 | mixed_1000 | 1,000 | 77.00 | 1000/1000 | 2/2 |
| 16 | [Perl](languages/perl.md) | 12,554.0 | -1,208.4 | 26,316.4 | mixed_1000 | 1,000 | 80.25 | 1000/1000 | 2/2 |
| 17 | [CoffeeScript](languages/coffeescript.md) | 12,448.9 | 9,281.1 | 15,616.7 | mixed_1000 | 1,000 | 80.36 | 1000/1000 | 2/2 |
| 18 | [Python](languages/python.md) | 12,044.0 | -292.89 | 24,380.9 | mixed_1000 | 1,000 | 83.57 | 1000/1000 | 2/2 |
| 19 | [VB.NET](languages/vbnet.md) | 11,979.3 | 4,905.8 | 19,052.8 | mixed_1000 | 1,000 | 83.66 | 1000/1000 | 2/2 |
| 20 | [V](languages/v.md) | 11,776.9 | 9,020.1 | 14,533.7 | mixed_1000 | 1,000 | 84.94 | 1000/1000 | 2/2 |
| 21 | [VBScript](languages/vbscript.md) | 10,830.5 | 6,434.5 | 15,226.4 | mixed_1000 | 1,000 | 92.43 | 1000/1000 | 2/2 |
| 22 | [D](languages/d.md) | 10,123.5 | 9,308.3 | 10,938.6 | mixed_1000 | 1,000 | 98.78 | 1000/1000 | 2/2 |
| 23 | [TypeScript](languages/typescript.md) | 8,908.7 | -396.44 | 18,213.8 | mixed_1000 | 1,000 | 113.0 | 1000/1000 | 2/2 |
| 24 | [Fortran](languages/fortran.md) | 8,492.3 | -3,286.2 | 20,270.8 | mixed_1000 | 1,000 | 119.2 | 1000/1000 | 2/2 |
| 25 | [Java](languages/java.md) | 8,461.8 | 8,352.3 | 8,571.2 | mixed_1000 | 1,000 | 118.2 | 1000/1000 | 2/2 |
| 26 | [Prolog](languages/prolog.md) | 7,602.9 | 4,366.4 | 10,839.4 | mixed_1000 | 1,000 | 131.7 | 1000/1000 | 2/2 |
| 27 | [Gleam](languages/gleam.md) | 7,593.7 | 865.26 | 14,322.2 | mixed_1000 | 1,000 | 132.3 | 1000/1000 | 2/2 |
| 28 | [Kotlin](languages/kotlin.md) | 6,057.7 | 2,275.3 | 9,840.2 | mixed_1000 | 1,000 | 165.5 | 1000/1000 | 2/2 |
| 29 | [Ruby](languages/ruby.md) | 5,131.3 | 4,237.9 | 6,024.6 | mixed_1000 | 1,000 | 194.9 | 1000/1000 | 2/2 |
| 30 | [Scala](languages/scala.md) | 4,163.6 | 825.84 | 7,501.4 | mixed_1000 | 1,000 | 241.1 | 1000/1000 | 2/2 |
| 31 | [Erlang](languages/erlang.md) | 2,520.2 | 2,500.9 | 2,539.5 | mixed_1000 | 1,000 | 396.8 | 1000/1000 | 2/2 |
| 32 | [R](languages/r.md) | 1,999.4 | 1,855.6 | 2,143.2 | mixed_1000 | 1,000 | 500.2 | 1000/1000 | 2/2 |
| 33 | [Elixir](languages/elixir.md) | 1,528.8 | 794.57 | 2,263.1 | mixed_1000 | 1,000 | 655.0 | 1000/1000 | 2/2 |
| 34 | [Julia](languages/julia.md) | 1,383.1 | 1,188.4 | 1,577.8 | mixed_1000 | 1,000 | 723.1 | 1000/1000 | 2/2 |
| 35 | [PowerShell](languages/powershell.md) | 778.12 | 699.73 | 856.51 | mixed_1000 | 1,000 | 1,285.2 | 1000/1000 | 2/2 |
| 36 | [Raku](languages/raku.md) | 391.21 | 325.40 | 457.02 | mixed_1000 | 1,000 | 2,556.6 | 1000/1000 | 2/2 |
| 37 | [Groovy](languages/groovy.md) | 355.69 | 276.10 | 435.27 | mixed_1000 | 1,000 | 2,812.3 | 1000/1000 | 2/2 |

## Per-workload throughput

| Language | Workload | Status | Throughput (expr/s) | CI95 low | CI95 high | Expressions | Verified | Repeats | CPU (ms) | Max rel error | Failure reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C#](languages/csharp.md) | errors_50 | passed | 810.70 | -765.72 | 2,387.1 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [C++](languages/cpp.md) | errors_50 | passed | 3,275.3 | 159.72 | 6,390.8 | 50 | 50/50 | 2/2 | — | — |  |
| [C](languages/c.md) | errors_50 | passed | 2,212.6 | -322.47 | 4,747.8 | 50 | 50/50 | 2/2 | — | — |  |
| [Clojure](languages/clojure.md) | errors_50 | passed | 731.10 | 518.37 | 943.82 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [CoffeeScript](languages/coffeescript.md) | errors_50 | passed | 720.72 | -822.37 | 2,263.8 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [D](languages/d.md) | errors_50 | passed | 1,522.0 | -1,067.7 | 4,111.6 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Dart](languages/dart.md) | errors_50 | passed | 1,973.0 | 624.52 | 3,321.5 | 50 | 50/50 | 2/2 | — | — |  |
| [Elixir](languages/elixir.md) | errors_50 | passed | 83.30 | 66.74 | 99.86 | 50 | 50/50 | 2/2 | 3,273.4 | — |  |
| [Erlang](languages/erlang.md) | errors_50 | passed | 134.31 | 125.79 | 142.83 | 50 | 50/50 | 2/2 | 1,757.8 | — |  |
| [F#](languages/fsharp.md) | errors_50 | passed | 731.07 | 58.40 | 1,403.7 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [Fortran](languages/fortran.md) | errors_50 | passed | 2,082.6 | 2,045.0 | 2,120.3 | 50 | 50/50 | 2/2 | — | — |  |
| [Gleam](languages/gleam.md) | errors_50 | passed | 574.24 | -6.95 | 1,155.4 | 50 | 50/50 | 2/2 | 54.69 | — |  |
| [Go](languages/go.md) | errors_50 | passed | 2,168.8 | 774.99 | 3,562.6 | 50 | 50/50 | 2/2 | — | — |  |
| [Groovy](languages/groovy.md) | errors_50 | passed | 22.01 | 19.02 | 25.00 | 50 | 50/50 | 2/2 | 8,570.3 | — |  |
| [Java](languages/java.md) | errors_50 | passed | 697.24 | 541.53 | 852.95 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [JavaScript](languages/javascript.md) | errors_50 | passed | 1,304.1 | 867.35 | 1,740.8 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Julia](languages/julia.md) | errors_50 | passed | 72.42 | 62.64 | 82.20 | 50 | 50/50 | 2/2 | 640.6 | — |  |
| [Kotlin](languages/kotlin.md) | errors_50 | passed | 464.37 | 156.71 | 772.03 | 50 | 50/50 | 2/2 | 117.2 | — |  |
| [Lua](languages/lua.md) | errors_50 | passed | 1,508.6 | 182.88 | 2,834.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Nim](languages/nim.md) | errors_50 | passed | 1,596.8 | 949.93 | 2,243.7 | 50 | 50/50 | 2/2 | — | — |  |
| [Odin](languages/odin.md) | errors_50 | passed | 1,803.0 | 1,364.5 | 2,241.4 | 50 | 50/50 | 2/2 | — | — |  |
| [Pascal](languages/pascal.md) | errors_50 | passed | 2,165.0 | 809.88 | 3,520.0 | 50 | 50/50 | 2/2 | — | — |  |
| [Perl](languages/perl.md) | errors_50 | passed | 1,266.0 | 1,242.8 | 1,289.3 | 50 | 50/50 | 2/2 | 23.44 | — |  |
| [PHP](languages/php.md) | errors_50 | passed | 715.75 | -536.51 | 1,968.0 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [PowerShell](languages/powershell.md) | errors_50 | passed | 118.07 | 106.45 | 129.69 | 50 | 50/50 | 2/2 | 882.8 | — |  |
| [Prolog](languages/prolog.md) | errors_50 | passed | 630.61 | 589.10 | 672.11 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [Python](languages/python.md) | errors_50 | passed | 793.99 | 560.23 | 1,027.8 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [R](languages/r.md) | errors_50 | passed | 162.55 | 71.70 | 253.40 | 50 | 50/50 | 2/2 | 210.9 | — |  |
| [Raku](languages/raku.md) | errors_50 | passed | 53.46 | 26.58 | 80.35 | 50 | 50/50 | 2/2 | 1,195.3 | — |  |
| [Ruby](languages/ruby.md) | errors_50 | passed | 307.97 | 149.32 | 466.62 | 50 | 50/50 | 2/2 | 117.2 | — |  |
| [Rust](languages/rust.md) | errors_50 | passed | 4,147.8 | -20,442.9 | 28,738.6 | 50 | 50/50 | 2/2 | — | — |  |
| [Scala](languages/scala.md) | errors_50 | passed | 300.24 | 92.48 | 508.01 | 50 | 50/50 | 2/2 | 218.8 | — |  |
| [TypeScript](languages/typescript.md) | errors_50 | passed | 567.55 | 399.03 | 736.08 | 50 | 50/50 | 2/2 | 7.81 | — |  |
| [V](languages/v.md) | errors_50 | passed | 1,816.4 | 1,578.0 | 2,054.8 | 50 | 50/50 | 2/2 | — | — |  |
| [VB.NET](languages/vbnet.md) | errors_50 | passed | 819.59 | 289.28 | 1,349.9 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [VBScript](languages/vbscript.md) | errors_50 | passed | 1,089.5 | -1,012.3 | 3,191.3 | 50 | 50/50 | 2/2 | 15.62 | — |  |
| [Zig](languages/zig.md) | errors_50 | passed | 3,256.1 | -4,084.1 | 10,596.3 | 50 | 50/50 | 2/2 | — | — |  |
| [C#](languages/csharp.md) | mixed_100 | passed | 1,981.2 | 1,723.7 | 2,238.6 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [C++](languages/cpp.md) | mixed_100 | passed | 4,015.9 | 2,714.4 | 5,317.4 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [C](languages/c.md) | mixed_100 | passed | 3,548.3 | 1,337.0 | 5,759.6 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Clojure](languages/clojure.md) | mixed_100 | passed | 2,723.7 | 273.36 | 5,174.0 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_100 | passed | 1,562.3 | 1,191.3 | 1,933.3 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [D](languages/d.md) | mixed_100 | passed | 2,133.3 | -3,865.9 | 8,132.6 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [Dart](languages/dart.md) | mixed_100 | passed | 2,747.1 | -6,987.3 | 12,481.5 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [Elixir](languages/elixir.md) | mixed_100 | passed | 162.96 | 80.35 | 245.57 | 100 | 100/100 | 2/2 | 3,109.4 | 9.27397306934e-16 |  |
| [Erlang](languages/erlang.md) | mixed_100 | passed | 268.56 | 260.43 | 276.68 | 100 | 100/100 | 2/2 | 1,453.1 | 2.56395024851e-16 |  |
| [F#](languages/fsharp.md) | mixed_100 | passed | 1,716.4 | 384.05 | 3,048.7 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [Fortran](languages/fortran.md) | mixed_100 | passed | 2,793.0 | 1,836.1 | 3,750.0 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [Gleam](languages/gleam.md) | mixed_100 | passed | 954.10 | 526.47 | 1,381.7 | 100 | 100/100 | 2/2 | 78.12 | 2.56395024851e-16 |  |
| [Go](languages/go.md) | mixed_100 | passed | 3,741.8 | 3,676.6 | 3,807.0 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Groovy](languages/groovy.md) | mixed_100 | passed | 43.58 | 41.48 | 45.68 | 100 | 100/100 | 2/2 | 8,320.3 | 9.27397306934e-16 |  |
| [Java](languages/java.md) | mixed_100 | passed | 1,387.9 | 1,072.9 | 1,702.8 | 100 | 100/100 | 2/2 | 15.62 | 9.27397306934e-16 |  |
| [JavaScript](languages/javascript.md) | mixed_100 | passed | 1,631.9 | -216.15 | 3,479.9 | 100 | 100/100 | 2/2 | 7.81 | 2.56395024851e-16 |  |
| [Julia](languages/julia.md) | mixed_100 | passed | 144.42 | 122.75 | 166.10 | 100 | 100/100 | 2/2 | 609.4 | 2.56395024851e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_100 | passed | 966.05 | 408.12 | 1,524.0 | 100 | 100/100 | 2/2 | 179.7 | 9.27397306934e-16 |  |
| [Lua](languages/lua.md) | mixed_100 | passed | 3,579.6 | -4,269.4 | 11,428.7 | 100 | 100/100 | 2/2 | — | 3.71068841692e-15 |  |
| [Nim](languages/nim.md) | mixed_100 | passed | 3,897.0 | -2,971.9 | 10,765.8 | 100 | 100/100 | 2/2 | — | 9.27397306934e-16 |  |
| [Odin](languages/odin.md) | mixed_100 | passed | 3,726.7 | 618.51 | 6,834.9 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Pascal](languages/pascal.md) | mixed_100 | passed | 4,173.9 | 1,345.9 | 7,002.0 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Perl](languages/perl.md) | mixed_100 | passed | 2,083.1 | -2,369.5 | 6,535.7 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PHP](languages/php.md) | mixed_100 | passed | 1,660.1 | 1,617.3 | 1,703.0 | 100 | 100/100 | 2/2 | 15.62 | 2.56395024851e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_100 | passed | 202.91 | 171.15 | 234.67 | 100 | 100/100 | 2/2 | 960.9 | 9.27397306934e-16 |  |
| [Prolog](languages/prolog.md) | mixed_100 | passed | 1,272.0 | 141.30 | 2,402.8 | 100 | 100/100 | 2/2 | 39.06 | 2.56395024851e-16 |  |
| [Python](languages/python.md) | mixed_100 | passed | 1,683.9 | 636.27 | 2,731.5 | 100 | 100/100 | 2/2 | 23.44 | 2.56395024851e-16 |  |
| [R](languages/r.md) | mixed_100 | passed | 323.40 | 303.27 | 343.54 | 100 | 100/100 | 2/2 | 195.3 | 2.56395024851e-16 |  |
| [Raku](languages/raku.md) | mixed_100 | passed | 83.32 | 57.00 | 109.63 | 100 | 100/100 | 2/2 | 1,273.4 | 8.11472643567e-16 |  |
| [Ruby](languages/ruby.md) | mixed_100 | passed | 623.66 | 591.96 | 655.36 | 100 | 100/100 | 2/2 | 125.0 | 2.56395024851e-16 |  |
| [Rust](languages/rust.md) | mixed_100 | passed | 3,528.5 | 1,734.8 | 5,322.2 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [Scala](languages/scala.md) | mixed_100 | passed | 528.97 | 253.89 | 804.06 | 100 | 100/100 | 2/2 | 234.4 | 9.27397306934e-16 |  |
| [TypeScript](languages/typescript.md) | mixed_100 | passed | 1,099.2 | 108.07 | 2,090.4 | 100 | 100/100 | 2/2 | 70.31 | 2.56395024851e-16 |  |
| [V](languages/v.md) | mixed_100 | passed | 3,828.8 | 2,937.3 | 4,720.2 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_100 | passed | 1,408.8 | -401.89 | 3,219.5 | 100 | 100/100 | 2/2 | 31.25 | 2.56395024851e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_100 | passed | 2,096.2 | -2,268.1 | 6,460.4 | 100 | 100/100 | 2/2 | 7.81 | 3.71068841692e-15 |  |
| [Zig](languages/zig.md) | mixed_100 | passed | 3,435.3 | 1,998.6 | 4,871.9 | 100 | 100/100 | 2/2 | — | 2.56395024851e-16 |  |
| [C#](languages/csharp.md) | mixed_1000 | passed | 15,515.4 | -16,781.2 | 47,812.1 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [C++](languages/cpp.md) | mixed_1000 | passed | 17,984.2 | -4,720.8 | 40,689.2 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [C](languages/c.md) | mixed_1000 | passed | 18,633.0 | 6,067.8 | 31,198.1 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Clojure](languages/clojure.md) | mixed_1000 | passed | 16,559.7 | -3,415.6 | 36,535.0 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | mixed_1000 | passed | 12,448.9 | 9,281.1 | 15,616.7 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [D](languages/d.md) | mixed_1000 | passed | 10,123.5 | 9,308.3 | 10,938.6 | 1,000 | 1000/1000 | 2/2 | 7.81 | 8.881784197e-16 |  |
| [Dart](languages/dart.md) | mixed_1000 | passed | 18,402.0 | 4,532.0 | 32,271.9 | 1,000 | 1000/1000 | 2/2 | 7.81 | 9.02071241352e-15 |  |
| [Elixir](languages/elixir.md) | mixed_1000 | passed | 1,528.8 | 794.57 | 2,263.1 | 1,000 | 1000/1000 | 2/2 | 3,429.7 | 9.02071241352e-15 |  |
| [Erlang](languages/erlang.md) | mixed_1000 | passed | 2,520.2 | 2,500.9 | 2,539.5 | 1,000 | 1000/1000 | 2/2 | 1,687.5 | 8.881784197e-16 |  |
| [F#](languages/fsharp.md) | mixed_1000 | passed | 14,120.9 | 2,755.6 | 25,486.2 | 1,000 | 1000/1000 | 2/2 | 23.44 | 8.881784197e-16 |  |
| [Fortran](languages/fortran.md) | mixed_1000 | passed | 8,492.3 | -3,286.2 | 20,270.8 | 1,000 | 1000/1000 | 2/2 | 46.88 | 8.881784197e-16 |  |
| [Gleam](languages/gleam.md) | mixed_1000 | passed | 7,593.7 | 865.26 | 14,322.2 | 1,000 | 1000/1000 | 2/2 | 70.31 | 8.881784197e-16 |  |
| [Go](languages/go.md) | mixed_1000 | passed | 17,702.2 | 14,742.7 | 20,661.7 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Groovy](languages/groovy.md) | mixed_1000 | passed | 355.69 | 276.10 | 435.27 | 1,000 | 1000/1000 | 2/2 | 10,539.1 | 9.02071241352e-15 |  |
| [Java](languages/java.md) | mixed_1000 | passed | 8,461.8 | 8,352.3 | 8,571.2 | 1,000 | 1000/1000 | 2/2 | 62.50 | 9.02071241352e-15 |  |
| [JavaScript](languages/javascript.md) | mixed_1000 | passed | 16,336.3 | -20,782.5 | 53,455.1 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [Julia](languages/julia.md) | mixed_1000 | passed | 1,383.1 | 1,188.4 | 1,577.8 | 1,000 | 1000/1000 | 2/2 | 648.4 | 8.881784197e-16 |  |
| [Kotlin](languages/kotlin.md) | mixed_1000 | passed | 6,057.7 | 2,275.3 | 9,840.2 | 1,000 | 1000/1000 | 2/2 | 125.0 | 9.02071241352e-15 |  |
| [Lua](languages/lua.md) | mixed_1000 | passed | 22,195.9 | -35,854.6 | 80,246.5 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.67376193608e-15 |  |
| [Nim](languages/nim.md) | mixed_1000 | passed | 19,494.6 | -19,277.2 | 58,266.3 | 1,000 | 1000/1000 | 2/2 | 15.62 | 9.02071241352e-15 |  |
| [Odin](languages/odin.md) | mixed_1000 | passed | 16,427.8 | -25,277.5 | 58,133.0 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Pascal](languages/pascal.md) | mixed_1000 | passed | 18,100.3 | 12,454.8 | 23,745.8 | 1,000 | 1000/1000 | 2/2 | 7.81 | 7.77156117238e-16 |  |
| [Perl](languages/perl.md) | mixed_1000 | passed | 12,554.0 | -1,208.4 | 26,316.4 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [PHP](languages/php.md) | mixed_1000 | passed | 13,003.5 | 7,142.3 | 18,864.6 | 1,000 | 1000/1000 | 2/2 | 46.88 | 8.881784197e-16 |  |
| [PowerShell](languages/powershell.md) | mixed_1000 | passed | 778.12 | 699.73 | 856.51 | 1,000 | 1000/1000 | 2/2 | 1,789.1 | 9.02071241352e-15 |  |
| [Prolog](languages/prolog.md) | mixed_1000 | passed | 7,602.9 | 4,366.4 | 10,839.4 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.881784197e-16 |  |
| [Python](languages/python.md) | mixed_1000 | passed | 12,044.0 | -292.89 | 24,380.9 | 1,000 | 1000/1000 | 2/2 | 39.06 | 8.881784197e-16 |  |
| [R](languages/r.md) | mixed_1000 | passed | 1,999.4 | 1,855.6 | 2,143.2 | 1,000 | 1000/1000 | 2/2 | 359.4 | 8.881784197e-16 |  |
| [Raku](languages/raku.md) | mixed_1000 | passed | 391.21 | 325.40 | 457.02 | 1,000 | 1000/1000 | 2/2 | 1,679.7 | 9.02071241352e-15 |  |
| [Ruby](languages/ruby.md) | mixed_1000 | passed | 5,131.3 | 4,237.9 | 6,024.6 | 1,000 | 1000/1000 | 2/2 | 148.4 | 8.881784197e-16 |  |
| [Rust](languages/rust.md) | mixed_1000 | passed | 17,288.3 | -10,985.8 | 45,562.3 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [Scala](languages/scala.md) | mixed_1000 | passed | 4,163.6 | 825.84 | 7,501.4 | 1,000 | 1000/1000 | 2/2 | 257.8 | 9.02071241352e-15 |  |
| [TypeScript](languages/typescript.md) | mixed_1000 | passed | 8,908.7 | -396.44 | 18,213.8 | 1,000 | 1000/1000 | 2/2 | 70.31 | 8.881784197e-16 |  |
| [V](languages/v.md) | mixed_1000 | passed | 11,776.9 | 9,020.1 | 14,533.7 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [VB.NET](languages/vbnet.md) | mixed_1000 | passed | 11,979.3 | 4,905.8 | 19,052.8 | 1,000 | 1000/1000 | 2/2 | 15.62 | 8.881784197e-16 |  |
| [VBScript](languages/vbscript.md) | mixed_1000 | passed | 10,830.5 | 6,434.5 | 15,226.4 | 1,000 | 1000/1000 | 2/2 | 54.69 | 8.67376193608e-15 |  |
| [Zig](languages/zig.md) | mixed_1000 | passed | 17,315.8 | 13,444.3 | 21,187.2 | 1,000 | 1000/1000 | 2/2 | 0.000 | 8.881784197e-16 |  |
| [C#](languages/csharp.md) | nested_100 | passed | 1,898.0 | 1,460.8 | 2,335.3 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [C++](languages/cpp.md) | nested_100 | passed | 3,492.9 | 3,437.6 | 3,548.1 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [C](languages/c.md) | nested_100 | passed | 3,802.1 | 3,070.7 | 4,533.6 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Clojure](languages/clojure.md) | nested_100 | passed | 3,048.9 | 2,354.2 | 3,743.7 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | nested_100 | passed | 1,740.5 | 868.51 | 2,612.4 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [D](languages/d.md) | nested_100 | passed | 2,615.3 | 1,328.8 | 3,901.9 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Dart](languages/dart.md) | nested_100 | passed | 3,970.2 | 2,973.4 | 4,967.0 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Elixir](languages/elixir.md) | nested_100 | passed | 148.73 | -25.52 | 322.99 | 100 | 100/100 | 2/2 | 2,648.4 | 7.1054273576e-16 |  |
| [Erlang](languages/erlang.md) | nested_100 | passed | 277.50 | 224.61 | 330.39 | 100 | 100/100 | 2/2 | 1,484.4 | 7.1054273576e-16 |  |
| [F#](languages/fsharp.md) | nested_100 | passed | 1,410.1 | 1,262.6 | 1,557.6 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [Fortran](languages/fortran.md) | nested_100 | passed | 3,857.4 | 105.36 | 7,609.4 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Gleam](languages/gleam.md) | nested_100 | passed | 1,081.1 | 535.20 | 1,627.0 | 100 | 100/100 | 2/2 | 46.88 | 7.1054273576e-16 |  |
| [Go](languages/go.md) | nested_100 | passed | 3,614.9 | 1,744.2 | 5,485.7 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Groovy](languages/groovy.md) | nested_100 | passed | 41.66 | 19.10 | 64.22 | 100 | 100/100 | 2/2 | 9,296.9 | 7.1054273576e-16 |  |
| [Java](languages/java.md) | nested_100 | passed | 1,141.1 | -1,692.3 | 3,974.6 | 100 | 100/100 | 2/2 | 62.50 | 7.1054273576e-16 |  |
| [JavaScript](languages/javascript.md) | nested_100 | passed | 1,833.8 | 1,727.7 | 1,940.0 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [Julia](languages/julia.md) | nested_100 | passed | 146.53 | 129.67 | 163.39 | 100 | 100/100 | 2/2 | 648.4 | 7.1054273576e-16 |  |
| [Kotlin](languages/kotlin.md) | nested_100 | passed | 812.94 | 714.02 | 911.87 | 100 | 100/100 | 2/2 | 140.6 | 7.1054273576e-16 |  |
| [Lua](languages/lua.md) | nested_100 | passed | 3,301.7 | 614.34 | 5,989.0 | 100 | 100/100 | 2/2 | — | 4.44870120262e-15 |  |
| [Nim](languages/nim.md) | nested_100 | passed | 3,738.1 | 2,000.1 | 5,476.1 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Odin](languages/odin.md) | nested_100 | passed | 4,055.2 | 3,487.8 | 4,622.7 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Pascal](languages/pascal.md) | nested_100 | passed | 2,575.2 | -7,874.1 | 13,024.5 | 100 | 100/100 | 2/2 | 0.000 | 7.1054273576e-16 |  |
| [Perl](languages/perl.md) | nested_100 | passed | 2,229.4 | -3,025.0 | 7,483.8 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [PHP](languages/php.md) | nested_100 | passed | 1,776.7 | 1,756.2 | 1,797.2 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [PowerShell](languages/powershell.md) | nested_100 | passed | 167.85 | 106.07 | 229.64 | 100 | 100/100 | 2/2 | 1,117.2 | 7.1054273576e-16 |  |
| [Prolog](languages/prolog.md) | nested_100 | passed | 1,198.4 | 435.25 | 1,961.5 | 100 | 100/100 | 2/2 | 23.44 | 7.1054273576e-16 |  |
| [Python](languages/python.md) | nested_100 | passed | 1,494.9 | 1,403.0 | 1,586.8 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [R](languages/r.md) | nested_100 | passed | 304.83 | 161.89 | 447.77 | 100 | 100/100 | 2/2 | 234.4 | 7.1054273576e-16 |  |
| [Raku](languages/raku.md) | nested_100 | passed | 91.45 | 50.30 | 132.60 | 100 | 100/100 | 2/2 | 1,359.4 | 7.47939721853e-16 |  |
| [Ruby](languages/ruby.md) | nested_100 | passed | 587.21 | 329.16 | 845.27 | 100 | 100/100 | 2/2 | 125.0 | 7.1054273576e-16 |  |
| [Rust](languages/rust.md) | nested_100 | passed | 4,445.7 | -4,606.0 | 13,497.5 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [Scala](languages/scala.md) | nested_100 | passed | 506.15 | 496.73 | 515.57 | 100 | 100/100 | 2/2 | 250.0 | 7.1054273576e-16 |  |
| [TypeScript](languages/typescript.md) | nested_100 | passed | 1,224.2 | 1,075.9 | 1,372.4 | 100 | 100/100 | 2/2 | 15.62 | 7.1054273576e-16 |  |
| [V](languages/v.md) | nested_100 | passed | 3,452.3 | 1,636.3 | 5,268.3 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [VB.NET](languages/vbnet.md) | nested_100 | passed | 1,273.0 | -809.27 | 3,355.3 | 100 | 100/100 | 2/2 | 7.81 | 7.1054273576e-16 |  |
| [VBScript](languages/vbscript.md) | nested_100 | passed | 1,830.0 | 983.24 | 2,676.9 | 100 | 100/100 | 2/2 | 7.81 | 4.44870120262e-15 |  |
| [Zig](languages/zig.md) | nested_100 | passed | 3,969.6 | 1,927.2 | 6,012.1 | 100 | 100/100 | 2/2 | — | 7.1054273576e-16 |  |
| [C#](languages/csharp.md) | precision_50 | passed | 966.26 | 868.46 | 1,064.0 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [C++](languages/cpp.md) | precision_50 | passed | 1,726.5 | -61.29 | 3,514.2 | 50 | 50/50 | 2/2 | 0.000 | 2.22044604925e-16 |  |
| [C](languages/c.md) | precision_50 | passed | 2,014.8 | 624.30 | 3,405.3 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Clojure](languages/clojure.md) | precision_50 | passed | 1,272.9 | -237.87 | 2,783.7 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [CoffeeScript](languages/coffeescript.md) | precision_50 | passed | 887.35 | 647.90 | 1,126.8 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [D](languages/d.md) | precision_50 | passed | 2,100.5 | 962.57 | 3,238.5 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Dart](languages/dart.md) | precision_50 | passed | 1,339.1 | 1,183.9 | 1,494.3 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [Elixir](languages/elixir.md) | precision_50 | passed | 82.20 | 51.38 | 113.03 | 50 | 50/50 | 2/2 | 2,859.4 | 2.22044604925e-16 |  |
| [Erlang](languages/erlang.md) | precision_50 | passed | 137.58 | 125.79 | 149.37 | 50 | 50/50 | 2/2 | 1,562.5 | 2.22044604925e-16 |  |
| [F#](languages/fsharp.md) | precision_50 | passed | 664.86 | 173.01 | 1,156.7 | 50 | 50/50 | 2/2 | 23.44 | 2.22044604925e-16 |  |
| [Fortran](languages/fortran.md) | precision_50 | passed | 1,857.8 | 870.96 | 2,844.7 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Gleam](languages/gleam.md) | precision_50 | passed | 575.22 | 527.92 | 622.51 | 50 | 50/50 | 2/2 | 46.88 | 2.22044604925e-16 |  |
| [Go](languages/go.md) | precision_50 | passed | 1,962.8 | 1,505.8 | 2,419.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Groovy](languages/groovy.md) | precision_50 | passed | 22.12 | 21.49 | 22.76 | 50 | 50/50 | 2/2 | 8,585.9 | 2.22044604925e-16 |  |
| [Java](languages/java.md) | precision_50 | passed | 628.80 | -405.55 | 1,663.2 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [JavaScript](languages/javascript.md) | precision_50 | passed | 927.27 | 695.25 | 1,159.3 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [Julia](languages/julia.md) | precision_50 | passed | 71.18 | 50.64 | 91.72 | 50 | 50/50 | 2/2 | 671.9 | 2.22044604925e-16 |  |
| [Kotlin](languages/kotlin.md) | precision_50 | passed | 493.70 | -111.25 | 1,098.6 | 50 | 50/50 | 2/2 | 62.50 | 2.22044604925e-16 |  |
| [Lua](languages/lua.md) | precision_50 | passed | 1,575.8 | 290.68 | 2,861.0 | 50 | 50/50 | 2/2 | — | 3.4542034091e-15 |  |
| [Nim](languages/nim.md) | precision_50 | passed | 1,784.0 | 157.31 | 3,410.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Odin](languages/odin.md) | precision_50 | passed | 1,892.7 | 1,844.7 | 1,940.8 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Pascal](languages/pascal.md) | precision_50 | passed | 2,158.3 | 692.60 | 3,624.0 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Perl](languages/perl.md) | precision_50 | passed | 1,193.1 | -0.86 | 2,387.1 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [PHP](languages/php.md) | precision_50 | passed | 748.32 | -287.10 | 1,783.7 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [PowerShell](languages/powershell.md) | precision_50 | passed | 131.04 | 78.81 | 183.26 | 50 | 50/50 | 2/2 | 796.9 | 2.22044604925e-16 |  |
| [Prolog](languages/prolog.md) | precision_50 | passed | 675.13 | -372.25 | 1,722.5 | 50 | 50/50 | 2/2 | 39.06 | 2.22044604925e-16 |  |
| [Python](languages/python.md) | precision_50 | passed | 795.18 | 323.44 | 1,266.9 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [R](languages/r.md) | precision_50 | passed | 158.08 | -1.51 | 317.67 | 50 | 50/50 | 2/2 | 265.6 | 2.22044604925e-16 |  |
| [Raku](languages/raku.md) | precision_50 | passed | 49.74 | 39.74 | 59.73 | 50 | 50/50 | 2/2 | 1,265.6 | 2.22044604925e-16 |  |
| [Ruby](languages/ruby.md) | precision_50 | passed | 316.33 | 62.22 | 570.43 | 50 | 50/50 | 2/2 | 101.6 | 2.22044604925e-16 |  |
| [Rust](languages/rust.md) | precision_50 | passed | 3,604.4 | -17,329.8 | 24,538.6 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [Scala](languages/scala.md) | precision_50 | passed | 278.67 | 5.35 | 551.99 | 50 | 50/50 | 2/2 | 148.4 | 2.22044604925e-16 |  |
| [TypeScript](languages/typescript.md) | precision_50 | passed | 601.18 | 511.25 | 691.11 | 50 | 50/50 | 2/2 | 31.25 | 2.22044604925e-16 |  |
| [V](languages/v.md) | precision_50 | passed | 1,523.5 | -1,820.6 | 4,867.7 | 50 | 50/50 | 2/2 | 15.62 | 2.22044604925e-16 |  |
| [VB.NET](languages/vbnet.md) | precision_50 | passed | 843.64 | 670.72 | 1,016.6 | 50 | 50/50 | 2/2 | 7.81 | 2.22044604925e-16 |  |
| [VBScript](languages/vbscript.md) | precision_50 | passed | 1,083.5 | 401.04 | 1,766.0 | 50 | 50/50 | 2/2 | 23.44 | 3.4542034091e-15 |  |
| [Zig](languages/zig.md) | precision_50 | passed | 2,170.9 | -3,174.1 | 7,515.9 | 50 | 50/50 | 2/2 | — | 2.22044604925e-16 |  |
| [C#](languages/csharp.md) | single | passed | 18.24 | 16.90 | 19.58 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [C++](languages/cpp.md) | single | passed | 36.22 | 12.98 | 59.47 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [C](languages/c.md) | single | passed | 33.53 | 31.34 | 35.73 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Clojure](languages/clojure.md) | single | passed | 33.40 | -34.80 | 101.61 | 1 | 1/1 | 2/2 | 23.44 | 0.0 |  |
| [CoffeeScript](languages/coffeescript.md) | single | passed | 16.93 | 12.02 | 21.85 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [D](languages/d.md) | single | passed | 38.70 | -25.71 | 103.11 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Dart](languages/dart.md) | single | passed | 28.42 | -3.25 | 60.10 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [Elixir](languages/elixir.md) | single | passed | 1.57 | 0.88 | 2.25 | 1 | 1/1 | 2/2 | 2,085.9 | 0.0 |  |
| [Erlang](languages/erlang.md) | single | passed | 2.60 | 1.01 | 4.19 | 1 | 1/1 | 2/2 | 1,773.4 | 0.0 |  |
| [F#](languages/fsharp.md) | single | passed | 16.89 | 16.63 | 17.15 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [Fortran](languages/fortran.md) | single | passed | 31.21 | -2.38 | 64.80 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Gleam](languages/gleam.md) | single | passed | 10.84 | 5.71 | 15.97 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Go](languages/go.md) | single | passed | 28.37 | -51.98 | 108.72 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Groovy](languages/groovy.md) | single | passed | 0.47 | 0.38 | 0.56 | 1 | 1/1 | 2/2 | 7,984.4 | 0.0 |  |
| [Java](languages/java.md) | single | passed | 13.43 | -14.70 | 41.57 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [JavaScript](languages/javascript.md) | single | passed | 18.58 | 15.49 | 21.67 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [Julia](languages/julia.md) | single | passed | 1.49 | 1.47 | 1.50 | 1 | 1/1 | 2/2 | 617.2 | 0.0 |  |
| [Kotlin](languages/kotlin.md) | single | passed | 10.15 | 9.74 | 10.55 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [Lua](languages/lua.md) | single | passed | 34.36 | 32.20 | 36.51 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Nim](languages/nim.md) | single | passed | 28.59 | 12.48 | 44.69 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Odin](languages/odin.md) | single | passed | 32.42 | 31.54 | 33.31 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Pascal](languages/pascal.md) | single | passed | 28.03 | -9.29 | 65.35 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Perl](languages/perl.md) | single | passed | 25.94 | 19.73 | 32.14 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [PHP](languages/php.md) | single | passed | 13.48 | -15.79 | 42.74 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [PowerShell](languages/powershell.md) | single | passed | 3.43 | 0.02 | 6.84 | 1 | 1/1 | 2/2 | 328.1 | 0.0 |  |
| [Prolog](languages/prolog.md) | single | passed | 10.21 | -6.66 | 27.08 | 1 | 1/1 | 2/2 | 31.25 | 0.0 |  |
| [Python](languages/python.md) | single | passed | 17.70 | 7.54 | 27.86 | 1 | 1/1 | 2/2 | 7.81 | 0.0 |  |
| [R](languages/r.md) | single | passed | 3.68 | 3.40 | 3.96 | 1 | 1/1 | 2/2 | 187.5 | 0.0 |  |
| [Raku](languages/raku.md) | single | passed | 1.17 | 1.09 | 1.24 | 1 | 1/1 | 2/2 | 1,195.3 | 0.0 |  |
| [Ruby](languages/ruby.md) | single | passed | 5.46 | 3.57 | 7.34 | 1 | 1/1 | 2/2 | 125.0 | 0.0 |  |
| [Rust](languages/rust.md) | single | passed | 34.50 | 19.54 | 49.46 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [Scala](languages/scala.md) | single | passed | 5.83 | 3.42 | 8.24 | 1 | 1/1 | 2/2 | 187.5 | 0.0 |  |
| [TypeScript](languages/typescript.md) | single | passed | 11.61 | 6.18 | 17.04 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [V](languages/v.md) | single | passed | 35.50 | 14.88 | 56.12 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [VB.NET](languages/vbnet.md) | single | passed | 16.52 | 8.30 | 24.74 | 1 | 1/1 | 2/2 | 39.06 | 0.0 |  |
| [VBScript](languages/vbscript.md) | single | passed | 23.35 | 10.12 | 36.59 | 1 | 1/1 | 2/2 | 15.62 | 0.0 |  |
| [Zig](languages/zig.md) | single | passed | 40.21 | -52.77 | 133.19 | 1 | 1/1 | 2/2 | — | 0.0 |  |
| [C#](languages/csharp.md) | trig_100 | passed | 1,863.6 | 1,660.5 | 2,066.7 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [C++](languages/cpp.md) | trig_100 | passed | 3,278.2 | 789.43 | 5,767.0 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [C](languages/c.md) | trig_100 | passed | 4,229.6 | 3,668.5 | 4,790.6 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Clojure](languages/clojure.md) | trig_100 | passed | 2,503.5 | 611.75 | 4,395.3 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [CoffeeScript](languages/coffeescript.md) | trig_100 | passed | 1,697.9 | 1,581.3 | 1,814.6 | 100 | 100/100 | 2/2 | 7.81 | 2.11877655631e-15 |  |
| [D](languages/d.md) | trig_100 | passed | 2,053.9 | -1,830.6 | 5,938.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Dart](languages/dart.md) | trig_100 | passed | 3,255.3 | -5,594.9 | 12,105.6 | 100 | 100/100 | 2/2 | 0.000 | 2.11877655631e-15 |  |
| [Elixir](languages/elixir.md) | trig_100 | passed | 144.89 | 26.35 | 263.43 | 100 | 100/100 | 2/2 | 3,273.4 | 2.11877655631e-15 |  |
| [Erlang](languages/erlang.md) | trig_100 | passed | 262.59 | 261.02 | 264.15 | 100 | 100/100 | 2/2 | 1,835.9 | 2.11877655631e-15 |  |
| [F#](languages/fsharp.md) | trig_100 | passed | 1,457.9 | -2,248.5 | 5,164.3 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [Fortran](languages/fortran.md) | trig_100 | passed | 3,100.7 | -3,272.9 | 9,474.4 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Gleam](languages/gleam.md) | trig_100 | passed | 1,190.2 | 977.19 | 1,403.2 | 100 | 100/100 | 2/2 | 70.31 | 2.11877655631e-15 |  |
| [Go](languages/go.md) | trig_100 | passed | 3,764.6 | 3,641.3 | 3,887.8 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Groovy](languages/groovy.md) | trig_100 | passed | 43.93 | 31.63 | 56.22 | 100 | 100/100 | 2/2 | 8,640.6 | 2.11877655631e-15 |  |
| [Java](languages/java.md) | trig_100 | passed | 1,379.2 | 916.49 | 1,841.9 | 100 | 100/100 | 2/2 | 46.88 | 2.11877655631e-15 |  |
| [JavaScript](languages/javascript.md) | trig_100 | passed | 1,908.5 | 1,728.2 | 2,088.8 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Julia](languages/julia.md) | trig_100 | passed | 147.72 | 140.91 | 154.52 | 100 | 100/100 | 2/2 | 609.4 | 2.11877655631e-15 |  |
| [Kotlin](languages/kotlin.md) | trig_100 | passed | 1,013.3 | 549.22 | 1,477.5 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [Lua](languages/lua.md) | trig_100 | passed | 3,277.7 | 2,975.9 | 3,579.4 | 100 | 100/100 | 2/2 | — | 2.41194357536e-15 |  |
| [Nim](languages/nim.md) | trig_100 | passed | 3,673.9 | 1,070.2 | 6,277.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Odin](languages/odin.md) | trig_100 | passed | 2,666.0 | -3,469.8 | 8,801.7 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Pascal](languages/pascal.md) | trig_100 | passed | 3,338.3 | 1,800.6 | 4,876.0 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Perl](languages/perl.md) | trig_100 | passed | 2,137.9 | -4,010.5 | 8,286.3 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [PHP](languages/php.md) | trig_100 | passed | 1,569.8 | 1,412.1 | 1,727.4 | 100 | 100/100 | 2/2 | 39.06 | 2.11877655631e-15 |  |
| [PowerShell](languages/powershell.md) | trig_100 | passed | 209.52 | 157.14 | 261.91 | 100 | 100/100 | 2/2 | 1,062.5 | 2.11877655631e-15 |  |
| [Prolog](languages/prolog.md) | trig_100 | passed | 1,227.1 | 634.94 | 1,819.3 | 100 | 100/100 | 2/2 | 23.44 | 2.11877655631e-15 |  |
| [Python](languages/python.md) | trig_100 | passed | 1,493.3 | 1,285.3 | 1,701.3 | 100 | 100/100 | 2/2 | 31.25 | 2.11877655631e-15 |  |
| [R](languages/r.md) | trig_100 | passed | 328.56 | 318.77 | 338.36 | 100 | 100/100 | 2/2 | 234.4 | 2.11877655631e-15 |  |
| [Raku](languages/raku.md) | trig_100 | passed | 88.74 | 73.50 | 103.98 | 100 | 100/100 | 2/2 | 1,289.1 | 2.11877655631e-15 |  |
| [Ruby](languages/ruby.md) | trig_100 | passed | 591.00 | 164.81 | 1,017.2 | 100 | 100/100 | 2/2 | 117.2 | 2.11877655631e-15 |  |
| [Rust](languages/rust.md) | trig_100 | passed | 3,728.7 | 2,693.5 | 4,763.8 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [Scala](languages/scala.md) | trig_100 | passed | 572.45 | 344.71 | 800.19 | 100 | 100/100 | 2/2 | 218.8 | 2.11877655631e-15 |  |
| [TypeScript](languages/typescript.md) | trig_100 | passed | 1,067.6 | -82.20 | 2,217.3 | 100 | 100/100 | 2/2 | 85.94 | 2.11877655631e-15 |  |
| [V](languages/v.md) | trig_100 | passed | 3,526.0 | 2,477.1 | 4,574.9 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |
| [VB.NET](languages/vbnet.md) | trig_100 | passed | 1,900.1 | 1,463.2 | 2,336.9 | 100 | 100/100 | 2/2 | 15.62 | 2.11877655631e-15 |  |
| [VBScript](languages/vbscript.md) | trig_100 | passed | 1,991.1 | -4,802.8 | 8,784.9 | 100 | 100/100 | 2/2 | 31.25 | 2.41194357536e-15 |  |
| [Zig](languages/zig.md) | trig_100 | passed | 3,744.7 | 227.05 | 7,262.4 | 100 | 100/100 | 2/2 | — | 2.11877655631e-15 |  |

## Excluded from throughput ranking

_No rows._

## Notes

- Workloads differ in expression complexity; compare the same workload id across languages and treat the representative workload as a summary only.
- Batch throughput still includes one process startup per workload, so startup-heavy runtimes are penalized more on small workloads than on large ones.
- Repeats are sequential (never concurrent). Raw repeat summaries (duration, throughput, verified outputs, peak RSS, CPU time, exit code, status) are stored per workload in the JSON and per-language reports.
