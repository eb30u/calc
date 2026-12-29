# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T14:06:20Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4d80db85a71a`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e single (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`. Headline aggregate is p50; p95/p99 come from the raw samples (linear interpolation). CI95 is mean ± t(0.975, n-1)·SEM for small samples (1.96 normal approximation above n=31; undefined for n=1), so small dev intervals are wide and indicative only.
- Neither metric is pure computation: both include process spawn, runtime startup, and I/O.
- Per-expression single-expression latency (simple/trig/nested plus optional precision/error) is shown in each language report; startup warm-up is shown as `startup_sequence_ms` there.
- Only languages with overall status `passed` and a `passed` metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Warm single-expression end-to-end latency (p50, lower is better)

| Rank | Language | Warm p50 (ms) | CI95 low (ms) | CI95 high (ms) | p95 (ms) | p99 (ms) | IQR (ms) | Cold startup (ms) | Samples (warm) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [V](languages/v.md) | 19.81 | 18.76 | 21.98 | 22.12 | 22.42 | 0.941 | 116.8 | 5 |
| 2 | [Pascal](languages/pascal.md) | 23.23 | 22.35 | 24.28 | 24.34 | 24.52 | 0.677 | 99.83 | 5 |
| 3 | [Go](languages/go.md) | 23.74 | 20.64 | 24.90 | 24.28 | 24.38 | 2.29 | 32.10 | 5 |
| 4 | [Rust](languages/rust.md) | 23.91 | 22.83 | 24.51 | 24.39 | 24.48 | 0.922 | 100.6 | 5 |
| 5 | [Fortran](languages/fortran.md) | 24.01 | 22.18 | 26.03 | 26.11 | 26.51 | 0.800 | 79.54 | 5 |
| 6 | [Odin](languages/odin.md) | 24.15 | 22.04 | 27.83 | 27.83 | 28.10 | 3.30 | 78.11 | 5 |
| 7 | [Janet](languages/janet.md) | 24.26 | 19.05 | 34.31 | 34.35 | 35.08 | 7.79 | 33.40 | 5 |
| 8 | [Dart](languages/dart.md) | 24.30 | 20.02 | 32.10 | 32.71 | 34.26 | 1.77 | 878.7 | 5 |
| 9 | [Nim](languages/nim.md) | 24.63 | 21.19 | 31.52 | 32.00 | 32.92 | 3.63 | 95.41 | 5 |
| 10 | [C](languages/c.md) | 24.81 | 23.61 | 25.86 | 25.84 | 26.04 | 0.533 | 79.72 | 5 |
| 11 | [FreeBASIC](languages/freebasic.md) | 24.83 | 21.21 | 29.31 | 28.62 | 28.63 | 6.45 | 76.38 | 5 |
| 12 | [D](languages/d.md) | 24.89 | 20.61 | 29.86 | 30.02 | 30.89 | 2.10 | 1,322.9 | 5 |
| 13 | [C++](languages/cpp.md) | 25.08 | 21.23 | 30.34 | 30.73 | 31.72 | 2.61 | 57.17 | 5 |
| 14 | [Zig](languages/zig.md) | 25.08 | 6.63 | 63.76 | 66.30 | 74.31 | 1.49 | 74.98 | 5 |
| 15 | [Lua](languages/lua.md) | 29.85 | 28.78 | 31.54 | 31.33 | 31.34 | 1.75 | 27.22 | 5 |
| 16 | [Fennel](languages/fennel.md) | 30.98 | 28.38 | 33.12 | 32.64 | 32.75 | 2.22 | 24.94 | 5 |
| 17 | [Tcl](languages/tcl.md) | 31.61 | 27.99 | 38.05 | 38.48 | 39.82 | 0.283 | 33.08 | 5 |
| 18 | [Perl](languages/perl.md) | 35.01 | 31.56 | 41.57 | 42.02 | 43.37 | 0.332 | 39.94 | 5 |
| 19 | [Clojure](languages/clojure.md) | 35.47 | 34.87 | 36.01 | 35.95 | 35.99 | 0.581 | 50.16 | 5 |
| 20 | [PHP](languages/php.md) | 38.17 | 32.37 | 50.53 | 51.45 | 53.85 | 1.45 | 58.75 | 5 |
| 21 | [JScript](languages/jscript.md) | 38.19 | 30.66 | 51.74 | 52.86 | 55.40 | 4.18 | 49.33 | 5 |
| 22 | [JavaScript](languages/javascript.md) | 41.51 | 35.56 | 56.40 | 57.59 | 59.78 | 5.81 | 40.28 | 5 |
| 23 | [VBScript](languages/vbscript.md) | 42.45 | 35.41 | 54.60 | 54.46 | 55.33 | 9.60 | 36.12 | 5 |
| 24 | [AutoIt](languages/autoit.md) | 45.28 | 35.19 | 64.20 | 63.75 | 64.67 | 19.48 | 45.24 | 5 |
| 25 | [Python](languages/python.md) | 46.46 | 44.53 | 50.90 | 50.86 | 51.08 | 3.87 | 49.75 | 5 |
| 26 | [CoffeeScript](languages/coffeescript.md) | 50.39 | 38.28 | 65.33 | 65.33 | 66.90 | 14.02 | 39.24 | 5 |
| 27 | [VB.NET](languages/vbnet.md) | 52.86 | 49.11 | 58.38 | 57.64 | 57.69 | 5.82 | 55.67 | 5 |
| 28 | [Haxe](languages/haxe.md) | 55.29 | 45.25 | 62.45 | 59.04 | 59.25 | 3.24 | 56.71 | 5 |
| 29 | [C#](languages/csharp.md) | 57.92 | 56.61 | 61.38 | 61.32 | 61.47 | 2.72 | 63.14 | 5 |
| 30 | [J](languages/j.md) | 64.51 | 56.08 | 71.72 | 70.52 | 70.87 | 9.31 | 52.39 | 5 |
| 31 | [F#](languages/fsharp.md) | 67.17 | 60.60 | 70.85 | 69.52 | 69.59 | 7.22 | 121.4 | 5 |
| 32 | [Prolog](languages/prolog.md) | 69.63 | 61.50 | 86.76 | 87.99 | 91.39 | 1.44 | 74.62 | 5 |
| 33 | [TypeScript](languages/typescript.md) | 75.33 | 65.04 | 87.64 | 88.25 | 90.51 | 5.65 | 69.96 | 5 |
| 34 | [Gleam](languages/gleam.md) | 78.25 | 74.86 | 82.47 | 81.62 | 81.66 | 3.77 | 87.30 | 5 |
| 35 | [Java](languages/java.md) | 80.18 | 71.44 | 83.94 | 82.05 | 82.23 | 6.77 | 70.76 | 5 |
| 36 | [Kotlin](languages/kotlin.md) | 101.7 | 87.57 | 113.5 | 111.2 | 111.5 | 19.55 | 117.6 | 5 |
| 37 | [AutoHotkey](languages/autohotkey.md) | 117.0 | 103.2 | 122.6 | 120.2 | 120.8 | 12.12 | 137.8 | 5 |
| 38 | [Ruby](languages/ruby.md) | 169.9 | 156.9 | 177.6 | 174.8 | 175.2 | 8.53 | 188.9 | 5 |
| 39 | [Scala](languages/scala.md) | 171.5 | 166.6 | 173.5 | 172.3 | 172.5 | 2.40 | 183.5 | 5 |
| 40 | [R](languages/r.md) | 253.3 | 249.8 | 255.4 | 254.8 | 255.0 | 2.61 | 270.0 | 5 |
| 41 | [PowerShell](languages/powershell.md) | 256.1 | 250.8 | 264.8 | 263.8 | 264.0 | 8.71 | 271.2 | 5 |
| 42 | [Erlang](languages/erlang.md) | 359.7 | 349.8 | 374.9 | 375.9 | 378.1 | 10.71 | 389.3 | 5 |
| 43 | [Elixir](languages/elixir.md) | 591.1 | 564.6 | 612.2 | 603.7 | 604.3 | 11.45 | 599.3 | 5 |
| 44 | [Julia](languages/julia.md) | 658.9 | 652.0 | 671.3 | 672.0 | 673.7 | 6.71 | 662.8 | 5 |
| 45 | [Wren](languages/wren.md) | 769.2 | 762.3 | 774.8 | 773.3 | 773.5 | 5.61 | 807.4 | 5 |
| 46 | [Raku](languages/raku.md) | 842.4 | 828.8 | 860.2 | 860.8 | 864.3 | 2.34 | 848.7 | 5 |
| 47 | [Groovy](languages/groovy.md) | 1,863.6 | 1,844.5 | 1,898.0 | 1,900.0 | 1,904.5 | 18.04 | 1,915.6 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) | Warm CI95 low (ms) | Warm CI95 high (ms) |
| --- | --- | --- | --- | --- | --- |
| 1 | [Fennel](languages/fennel.md) | 24.94 | 30.98 | 28.38 | 33.12 |
| 2 | [Lua](languages/lua.md) | 27.22 | 29.85 | 28.78 | 31.54 |
| 3 | [Go](languages/go.md) | 32.10 | 23.74 | 20.64 | 24.90 |
| 4 | [Tcl](languages/tcl.md) | 33.08 | 31.61 | 27.99 | 38.05 |
| 5 | [Janet](languages/janet.md) | 33.40 | 24.26 | 19.05 | 34.31 |
| 6 | [VBScript](languages/vbscript.md) | 36.12 | 42.45 | 35.41 | 54.60 |
| 7 | [CoffeeScript](languages/coffeescript.md) | 39.24 | 50.39 | 38.28 | 65.33 |
| 8 | [Perl](languages/perl.md) | 39.94 | 35.01 | 31.56 | 41.57 |
| 9 | [JavaScript](languages/javascript.md) | 40.28 | 41.51 | 35.56 | 56.40 |
| 10 | [AutoIt](languages/autoit.md) | 45.24 | 45.28 | 35.19 | 64.20 |
| 11 | [JScript](languages/jscript.md) | 49.33 | 38.19 | 30.66 | 51.74 |
| 12 | [Python](languages/python.md) | 49.75 | 46.46 | 44.53 | 50.90 |
| 13 | [Clojure](languages/clojure.md) | 50.16 | 35.47 | 34.87 | 36.01 |
| 14 | [J](languages/j.md) | 52.39 | 64.51 | 56.08 | 71.72 |
| 15 | [VB.NET](languages/vbnet.md) | 55.67 | 52.86 | 49.11 | 58.38 |
| 16 | [Haxe](languages/haxe.md) | 56.71 | 55.29 | 45.25 | 62.45 |
| 17 | [C++](languages/cpp.md) | 57.17 | 25.08 | 21.23 | 30.34 |
| 18 | [PHP](languages/php.md) | 58.75 | 38.17 | 32.37 | 50.53 |
| 19 | [C#](languages/csharp.md) | 63.14 | 57.92 | 56.61 | 61.38 |
| 20 | [TypeScript](languages/typescript.md) | 69.96 | 75.33 | 65.04 | 87.64 |
| 21 | [Java](languages/java.md) | 70.76 | 80.18 | 71.44 | 83.94 |
| 22 | [Prolog](languages/prolog.md) | 74.62 | 69.63 | 61.50 | 86.76 |
| 23 | [Zig](languages/zig.md) | 74.98 | 25.08 | 6.63 | 63.76 |
| 24 | [FreeBASIC](languages/freebasic.md) | 76.38 | 24.83 | 21.21 | 29.31 |
| 25 | [Odin](languages/odin.md) | 78.11 | 24.15 | 22.04 | 27.83 |
| 26 | [Fortran](languages/fortran.md) | 79.54 | 24.01 | 22.18 | 26.03 |
| 27 | [C](languages/c.md) | 79.72 | 24.81 | 23.61 | 25.86 |
| 28 | [Gleam](languages/gleam.md) | 87.30 | 78.25 | 74.86 | 82.47 |
| 29 | [Nim](languages/nim.md) | 95.41 | 24.63 | 21.19 | 31.52 |
| 30 | [Pascal](languages/pascal.md) | 99.83 | 23.23 | 22.35 | 24.28 |
| 31 | [Rust](languages/rust.md) | 100.6 | 23.91 | 22.83 | 24.51 |
| 32 | [V](languages/v.md) | 116.8 | 19.81 | 18.76 | 21.98 |
| 33 | [Kotlin](languages/kotlin.md) | 117.6 | 101.7 | 87.57 | 113.5 |
| 34 | [F#](languages/fsharp.md) | 121.4 | 67.17 | 60.60 | 70.85 |
| 35 | [AutoHotkey](languages/autohotkey.md) | 137.8 | 117.0 | 103.2 | 122.6 |
| 36 | [Scala](languages/scala.md) | 183.5 | 171.5 | 166.6 | 173.5 |
| 37 | [Ruby](languages/ruby.md) | 188.9 | 169.9 | 156.9 | 177.6 |
| 38 | [R](languages/r.md) | 270.0 | 253.3 | 249.8 | 255.4 |
| 39 | [PowerShell](languages/powershell.md) | 271.2 | 256.1 | 250.8 | 264.8 |
| 40 | [Erlang](languages/erlang.md) | 389.3 | 359.7 | 349.8 | 374.9 |
| 41 | [Elixir](languages/elixir.md) | 599.3 | 591.1 | 564.6 | 612.2 |
| 42 | [Julia](languages/julia.md) | 662.8 | 658.9 | 652.0 | 671.3 |
| 43 | [Wren](languages/wren.md) | 807.4 | 769.2 | 762.3 | 774.8 |
| 44 | [Raku](languages/raku.md) | 848.7 | 842.4 | 828.8 | 860.2 |
| 45 | [Dart](languages/dart.md) | 878.7 | 24.30 | 20.02 | 32.10 |
| 46 | [D](languages/d.md) | 1,322.9 | 24.89 | 20.61 | 29.86 |
| 47 | [Groovy](languages/groovy.md) | 1,915.6 | 1,863.6 | 1,844.5 | 1,898.0 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles and confidence intervals are coarse and indicative only.
- CPU time is a lower bound sampled from the psutil process tree (~5 ms polling); it is reported per language in the detailed reports.
