# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T15:00:36Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `ffc1c30c2b76`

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
| 1 | [C](languages/c.md) | 7.10 | 0.253 | 21.54 | 22.43 | 25.47 | 0.209 | 57.77 | 5 |
| 2 | [Ada](languages/ada.md) | 7.49 | 2.30 | 18.37 | 19.05 | 21.34 | 0.193 | 10.19 | 5 |
| 3 | [COBOL](languages/cobol.md) | 14.47 | 14.16 | 15.05 | 15.09 | 15.20 | 0.072 | 68.12 | 5 |
| 4 | [FreeBASIC](languages/freebasic.md) | 17.18 | 13.70 | 25.95 | 25.28 | 25.34 | 8.43 | 83.09 | 5 |
| 5 | [Zig](languages/zig.md) | 18.82 | -1.18 | 57.09 | 59.83 | 67.62 | 2.91 | 109.3 | 5 |
| 6 | [C++](languages/cpp.md) | 20.58 | 16.89 | 23.75 | 23.15 | 23.41 | 2.32 | 67.04 | 5 |
| 7 | [Rust](languages/rust.md) | 21.62 | 18.79 | 26.94 | 26.71 | 26.97 | 4.05 | 96.30 | 5 |
| 8 | [Clojure](languages/clojure.md) | 23.19 | 20.64 | 28.96 | 29.24 | 29.81 | 3.89 | 34.81 | 5 |
| 9 | [Go](languages/go.md) | 24.13 | 23.22 | 24.93 | 24.77 | 24.87 | 0.229 | 37.22 | 5 |
| 10 | [V](languages/v.md) | 24.20 | 20.91 | 29.76 | 30.17 | 31.08 | 2.45 | 188.3 | 5 |
| 11 | [Crystal](languages/crystal.md) | 24.25 | 19.68 | 33.83 | 33.18 | 33.33 | 10.14 | 163.5 | 5 |
| 12 | [Nim](languages/nim.md) | 25.39 | 21.28 | 28.61 | 28.41 | 28.84 | 3.81 | 99.07 | 5 |
| 13 | [Fortran](languages/fortran.md) | 25.48 | 17.90 | 34.08 | 34.57 | 36.37 | 3.20 | 83.51 | 5 |
| 14 | [Pascal](languages/pascal.md) | 26.05 | 22.80 | 32.05 | 32.48 | 33.59 | 0.974 | 61.81 | 5 |
| 15 | [Odin](languages/odin.md) | 26.53 | 24.86 | 27.85 | 27.44 | 27.48 | 1.20 | 102.7 | 5 |
| 16 | [Fennel](languages/fennel.md) | 27.39 | 24.19 | 29.49 | 28.81 | 28.87 | 2.87 | 27.93 | 5 |
| 17 | [Dart](languages/dart.md) | 27.94 | 21.01 | 33.03 | 31.66 | 32.10 | 3.35 | 921.4 | 5 |
| 18 | [Lua](languages/lua.md) | 28.89 | 28.13 | 30.70 | 30.82 | 31.04 | 0.910 | 27.17 | 5 |
| 19 | [D](languages/d.md) | 29.06 | 24.97 | 40.51 | 39.64 | 39.69 | 11.14 | 1,412.2 | 5 |
| 20 | [Janet](languages/janet.md) | 30.04 | 23.53 | 34.37 | 33.27 | 33.49 | 6.22 | 35.02 | 5 |
| 21 | [Neko](languages/neko.md) | 30.82 | 29.52 | 32.65 | 32.76 | 33.03 | 1.19 | 32.09 | 5 |
| 22 | [Perl](languages/perl.md) | 32.32 | 29.11 | 35.91 | 35.17 | 35.21 | 3.51 | 37.84 | 5 |
| 23 | [AutoHotkey](languages/autohotkey.md) | 32.89 | 31.31 | 34.98 | 34.83 | 34.94 | 2.00 | 39.74 | 5 |
| 24 | [Tcl](languages/tcl.md) | 33.68 | 29.61 | 36.85 | 36.61 | 37.00 | 3.98 | 40.49 | 5 |
| 25 | [AutoIt](languages/autoit.md) | 34.99 | 28.77 | 37.54 | 36.49 | 36.76 | 5.22 | 36.24 | 5 |
| 26 | [VBScript](languages/vbscript.md) | 36.45 | 33.84 | 40.24 | 40.54 | 41.28 | 1.30 | 67.29 | 5 |
| 27 | [JScript](languages/jscript.md) | 39.66 | 36.68 | 44.99 | 44.74 | 44.93 | 5.60 | 48.39 | 5 |
| 28 | [JavaScript](languages/javascript.md) | 40.79 | 35.45 | 58.65 | 57.56 | 57.73 | 16.13 | 48.64 | 5 |
| 29 | [CoffeeScript](languages/coffeescript.md) | 45.27 | 39.81 | 55.33 | 54.83 | 55.25 | 8.61 | 49.92 | 5 |
| 30 | [PHP](languages/php.md) | 50.66 | 44.70 | 55.50 | 54.54 | 54.68 | 7.84 | 64.45 | 5 |
| 31 | [LiveScript](languages/livescript.md) | 54.78 | 52.00 | 60.08 | 60.04 | 60.40 | 4.14 | 61.49 | 5 |
| 32 | [ReScript](languages/rescript.md) | 55.06 | 44.59 | 60.07 | 58.42 | 58.89 | 9.06 | 43.73 | 5 |
| 33 | [Haxe](languages/haxe.md) | 58.54 | 48.09 | 67.50 | 64.50 | 64.67 | 6.74 | 44.00 | 5 |
| 34 | [J](languages/j.md) | 58.70 | 56.59 | 63.28 | 63.64 | 64.49 | 0.729 | 59.81 | 5 |
| 35 | [Elm](languages/elm.md) | 59.97 | 49.47 | 64.20 | 62.53 | 63.02 | 9.08 | 54.87 | 5 |
| 36 | [C#](languages/csharp.md) | 60.36 | 54.97 | 62.75 | 61.23 | 61.33 | 2.54 | 57.38 | 5 |
| 37 | [Python](languages/python.md) | 61.86 | 48.43 | 70.77 | 68.41 | 68.84 | 12.79 | 67.52 | 5 |
| 38 | [VB.NET](languages/vbnet.md) | 63.57 | 59.54 | 67.40 | 67.34 | 67.99 | 1.98 | 58.58 | 5 |
| 39 | [F#](languages/fsharp.md) | 67.82 | 64.46 | 71.48 | 71.08 | 71.29 | 3.58 | 87.72 | 5 |
| 40 | [Prolog](languages/prolog.md) | 70.72 | 60.87 | 81.04 | 81.34 | 83.15 | 6.30 | 68.87 | 5 |
| 41 | [PureScript](languages/purescript.md) | 72.18 | 67.53 | 80.49 | 80.87 | 81.81 | 5.43 | 83.48 | 5 |
| 42 | [Gleam](languages/gleam.md) | 83.10 | 75.80 | 88.99 | 87.03 | 87.10 | 5.63 | 82.11 | 5 |
| 43 | [Java](languages/java.md) | 85.57 | 72.38 | 105.9 | 105.0 | 106.3 | 16.73 | 75.99 | 5 |
| 44 | [TypeScript](languages/typescript.md) | 91.10 | 71.23 | 98.90 | 94.80 | 95.23 | 17.03 | 79.38 | 5 |
| 45 | [Kotlin](languages/kotlin.md) | 103.1 | 91.76 | 121.8 | 122.8 | 125.3 | 11.67 | 92.42 | 5 |
| 46 | [Ruby](languages/ruby.md) | 167.3 | 156.1 | 184.6 | 185.9 | 188.9 | 6.70 | 176.0 | 5 |
| 47 | [Scala](languages/scala.md) | 176.3 | 163.3 | 186.0 | 184.2 | 185.7 | 3.48 | 169.2 | 5 |
| 48 | [Hy](languages/hy.md) | 218.7 | 200.3 | 281.9 | 281.1 | 283.4 | 51.90 | 314.3 | 5 |
| 49 | [Racket](languages/racket.md) | 236.7 | 226.0 | 250.6 | 251.0 | 253.5 | 3.17 | 306.3 | 5 |
| 50 | [R](languages/r.md) | 254.3 | 249.3 | 264.2 | 264.7 | 265.9 | 6.04 | 258.0 | 5 |
| 51 | [PowerShell](languages/powershell.md) | 270.4 | 258.2 | 275.2 | 272.9 | 273.4 | 9.69 | 297.8 | 5 |
| 52 | [Wren](languages/wren.md) | 298.5 | 287.3 | 309.6 | 307.8 | 308.1 | 14.27 | 324.1 | 5 |
| 53 | [Erlang](languages/erlang.md) | 348.8 | 332.5 | 391.8 | 393.4 | 397.0 | 27.65 | 508.6 | 5 |
| 54 | [Elixir](languages/elixir.md) | 602.6 | 541.4 | 734.2 | 744.9 | 765.0 | 57.97 | 624.1 | 5 |
| 55 | [Julia](languages/julia.md) | 680.8 | 633.0 | 766.2 | 773.2 | 789.6 | 24.68 | 781.5 | 5 |
| 56 | [Raku](languages/raku.md) | 883.4 | 849.8 | 904.7 | 898.6 | 899.8 | 27.03 | 892.6 | 5 |
| 57 | [Groovy](languages/groovy.md) | 1,827.4 | 1,804.0 | 1,840.2 | 1,837.3 | 1,838.7 | 20.50 | 1,841.0 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) | Warm CI95 low (ms) | Warm CI95 high (ms) |
| --- | --- | --- | --- | --- | --- |
| 1 | [Ada](languages/ada.md) | 10.19 | 7.49 | 2.30 | 18.37 |
| 2 | [Lua](languages/lua.md) | 27.17 | 28.89 | 28.13 | 30.70 |
| 3 | [Fennel](languages/fennel.md) | 27.93 | 27.39 | 24.19 | 29.49 |
| 4 | [Neko](languages/neko.md) | 32.09 | 30.82 | 29.52 | 32.65 |
| 5 | [Clojure](languages/clojure.md) | 34.81 | 23.19 | 20.64 | 28.96 |
| 6 | [Janet](languages/janet.md) | 35.02 | 30.04 | 23.53 | 34.37 |
| 7 | [AutoIt](languages/autoit.md) | 36.24 | 34.99 | 28.77 | 37.54 |
| 8 | [Go](languages/go.md) | 37.22 | 24.13 | 23.22 | 24.93 |
| 9 | [Perl](languages/perl.md) | 37.84 | 32.32 | 29.11 | 35.91 |
| 10 | [AutoHotkey](languages/autohotkey.md) | 39.74 | 32.89 | 31.31 | 34.98 |
| 11 | [Tcl](languages/tcl.md) | 40.49 | 33.68 | 29.61 | 36.85 |
| 12 | [ReScript](languages/rescript.md) | 43.73 | 55.06 | 44.59 | 60.07 |
| 13 | [Haxe](languages/haxe.md) | 44.00 | 58.54 | 48.09 | 67.50 |
| 14 | [JScript](languages/jscript.md) | 48.39 | 39.66 | 36.68 | 44.99 |
| 15 | [JavaScript](languages/javascript.md) | 48.64 | 40.79 | 35.45 | 58.65 |
| 16 | [CoffeeScript](languages/coffeescript.md) | 49.92 | 45.27 | 39.81 | 55.33 |
| 17 | [Elm](languages/elm.md) | 54.87 | 59.97 | 49.47 | 64.20 |
| 18 | [C#](languages/csharp.md) | 57.38 | 60.36 | 54.97 | 62.75 |
| 19 | [C](languages/c.md) | 57.77 | 7.10 | 0.253 | 21.54 |
| 20 | [VB.NET](languages/vbnet.md) | 58.58 | 63.57 | 59.54 | 67.40 |
| 21 | [J](languages/j.md) | 59.81 | 58.70 | 56.59 | 63.28 |
| 22 | [LiveScript](languages/livescript.md) | 61.49 | 54.78 | 52.00 | 60.08 |
| 23 | [Pascal](languages/pascal.md) | 61.81 | 26.05 | 22.80 | 32.05 |
| 24 | [PHP](languages/php.md) | 64.45 | 50.66 | 44.70 | 55.50 |
| 25 | [C++](languages/cpp.md) | 67.04 | 20.58 | 16.89 | 23.75 |
| 26 | [VBScript](languages/vbscript.md) | 67.29 | 36.45 | 33.84 | 40.24 |
| 27 | [Python](languages/python.md) | 67.52 | 61.86 | 48.43 | 70.77 |
| 28 | [COBOL](languages/cobol.md) | 68.12 | 14.47 | 14.16 | 15.05 |
| 29 | [Prolog](languages/prolog.md) | 68.87 | 70.72 | 60.87 | 81.04 |
| 30 | [Java](languages/java.md) | 75.99 | 85.57 | 72.38 | 105.9 |
| 31 | [TypeScript](languages/typescript.md) | 79.38 | 91.10 | 71.23 | 98.90 |
| 32 | [Gleam](languages/gleam.md) | 82.11 | 83.10 | 75.80 | 88.99 |
| 33 | [FreeBASIC](languages/freebasic.md) | 83.09 | 17.18 | 13.70 | 25.95 |
| 34 | [PureScript](languages/purescript.md) | 83.48 | 72.18 | 67.53 | 80.49 |
| 35 | [Fortran](languages/fortran.md) | 83.51 | 25.48 | 17.90 | 34.08 |
| 36 | [F#](languages/fsharp.md) | 87.72 | 67.82 | 64.46 | 71.48 |
| 37 | [Kotlin](languages/kotlin.md) | 92.42 | 103.1 | 91.76 | 121.8 |
| 38 | [Rust](languages/rust.md) | 96.30 | 21.62 | 18.79 | 26.94 |
| 39 | [Nim](languages/nim.md) | 99.07 | 25.39 | 21.28 | 28.61 |
| 40 | [Odin](languages/odin.md) | 102.7 | 26.53 | 24.86 | 27.85 |
| 41 | [Zig](languages/zig.md) | 109.3 | 18.82 | -1.18 | 57.09 |
| 42 | [Crystal](languages/crystal.md) | 163.5 | 24.25 | 19.68 | 33.83 |
| 43 | [Scala](languages/scala.md) | 169.2 | 176.3 | 163.3 | 186.0 |
| 44 | [Ruby](languages/ruby.md) | 176.0 | 167.3 | 156.1 | 184.6 |
| 45 | [V](languages/v.md) | 188.3 | 24.20 | 20.91 | 29.76 |
| 46 | [R](languages/r.md) | 258.0 | 254.3 | 249.3 | 264.2 |
| 47 | [PowerShell](languages/powershell.md) | 297.8 | 270.4 | 258.2 | 275.2 |
| 48 | [Racket](languages/racket.md) | 306.3 | 236.7 | 226.0 | 250.6 |
| 49 | [Hy](languages/hy.md) | 314.3 | 218.7 | 200.3 | 281.9 |
| 50 | [Wren](languages/wren.md) | 324.1 | 298.5 | 287.3 | 309.6 |
| 51 | [Erlang](languages/erlang.md) | 508.6 | 348.8 | 332.5 | 391.8 |
| 52 | [Elixir](languages/elixir.md) | 624.1 | 602.6 | 541.4 | 734.2 |
| 53 | [Julia](languages/julia.md) | 781.5 | 680.8 | 633.0 | 766.2 |
| 54 | [Raku](languages/raku.md) | 892.6 | 883.4 | 849.8 | 904.7 |
| 55 | [Dart](languages/dart.md) | 921.4 | 27.94 | 21.01 | 33.03 |
| 56 | [D](languages/d.md) | 1,412.2 | 29.06 | 24.97 | 40.51 |
| 57 | [Groovy](languages/groovy.md) | 1,841.0 | 1,827.4 | 1,804.0 | 1,840.2 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles and confidence intervals are coarse and indicative only.
- CPU time is a lower bound sampled from the psutil process tree (~5 ms polling); it is reported per language in the detailed reports.
