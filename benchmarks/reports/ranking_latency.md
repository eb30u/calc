# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T18:31:30Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `c297b116d1a3`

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
| 1 | [Ada](languages/ada.md) | 6.55 | 6.35 | 6.66 | 6.63 | 6.63 | 0.195 | 8.97 | 5 |
| 2 | [C](languages/c.md) | 6.55 | 6.39 | 6.70 | 6.69 | 6.71 | 0.145 | 73.60 | 5 |
| 3 | [Go](languages/go.md) | 6.56 | 6.31 | 7.13 | 7.17 | 7.26 | 0.197 | 14.22 | 5 |
| 4 | [Nim](languages/nim.md) | 6.65 | 6.33 | 7.10 | 7.11 | 7.16 | 0.370 | 106.9 | 5 |
| 5 | [Zig](languages/zig.md) | 6.87 | -9.38 | 50.32 | 53.78 | 60.46 | 13.72 | 49.25 | 5 |
| 6 | [C++](languages/cpp.md) | 6.88 | 6.29 | 8.19 | 8.24 | 8.36 | 0.932 | 84.59 | 5 |
| 7 | [FreeBASIC](languages/freebasic.md) | 6.88 | 6.42 | 7.05 | 6.90 | 6.90 | 0.234 | 49.91 | 5 |
| 8 | [Lua](languages/lua.md) | 6.89 | 3.12 | 17.73 | 18.53 | 19.94 | 4.67 | 7.21 | 5 |
| 9 | [Rust](languages/rust.md) | 6.96 | 6.33 | 8.26 | 8.36 | 8.57 | 0.426 | 82.18 | 5 |
| 10 | [Fennel](languages/fennel.md) | 7.11 | 5.12 | 10.87 | 11.17 | 11.85 | 0.983 | 23.01 | 5 |
| 11 | [V](languages/v.md) | 8.04 | 2.07 | 20.92 | 21.79 | 24.41 | 0.857 | 158.6 | 5 |
| 12 | [Odin](languages/odin.md) | 8.11 | 1.80 | 21.66 | 22.66 | 25.30 | 1.54 | 84.70 | 5 |
| 13 | [Pascal](languages/pascal.md) | 9.45 | 7.06 | 14.55 | 14.95 | 15.90 | 0.870 | 78.53 | 5 |
| 14 | [Fortran](languages/fortran.md) | 9.91 | 7.85 | 15.99 | 16.19 | 16.64 | 4.16 | 90.41 | 5 |
| 15 | [Haskell](languages/haskell.md) | 10.49 | 8.81 | 14.43 | 14.74 | 15.30 | 1.77 | 14.50 | 5 |
| 16 | [Janet](languages/janet.md) | 10.91 | 10.19 | 11.91 | 11.97 | 12.16 | 0.401 | 17.00 | 5 |
| 17 | [Crystal](languages/crystal.md) | 11.11 | 5.12 | 24.26 | 25.18 | 27.79 | 1.17 | 145.9 | 5 |
| 18 | [D](languages/d.md) | 11.82 | 9.90 | 15.84 | 16.09 | 16.93 | 0.042 | 1,420.7 | 5 |
| 19 | [Neko](languages/neko.md) | 13.77 | 7.94 | 21.64 | 22.24 | 23.86 | 3.22 | 11.76 | 5 |
| 20 | [Dart](languages/dart.md) | 13.94 | 13.63 | 14.66 | 14.67 | 14.71 | 0.600 | 907.2 | 5 |
| 21 | [COBOL](languages/cobol.md) | 14.97 | 11.47 | 22.45 | 22.95 | 24.47 | 0.477 | 72.62 | 5 |
| 22 | [Tcl](languages/tcl.md) | 16.72 | 10.44 | 29.23 | 30.07 | 32.70 | 0.737 | 17.57 | 5 |
| 23 | [AWK](languages/awk.md) | 19.78 | 13.60 | 27.53 | 28.08 | 29.59 | 4.03 | 20.62 | 5 |
| 24 | [Clojure](languages/clojure.md) | 21.01 | 17.70 | 26.38 | 26.81 | 27.74 | 2.49 | 23.13 | 5 |
| 25 | [PHP](languages/php.md) | 25.88 | 20.05 | 41.66 | 42.91 | 45.28 | 5.17 | 32.19 | 5 |
| 26 | [Perl](languages/perl.md) | 28.22 | 25.28 | 30.37 | 29.96 | 30.10 | 2.87 | 27.30 | 5 |
| 27 | [VBScript](languages/vbscript.md) | 30.03 | 29.94 | 30.30 | 30.30 | 30.32 | 0.216 | 39.61 | 5 |
| 28 | [AutoIt](languages/autoit.md) | 30.23 | 27.60 | 35.51 | 35.84 | 36.96 | 0.073 | 34.24 | 5 |
| 29 | [AutoHotkey](languages/autohotkey.md) | 33.65 | 29.61 | 39.34 | 39.75 | 40.92 | 1.51 | 33.20 | 5 |
| 30 | [JScript](languages/jscript.md) | 34.15 | 31.68 | 38.71 | 38.72 | 39.02 | 4.27 | 51.79 | 5 |
| 31 | [Civet](languages/civet.md) | 35.13 | 34.29 | 36.16 | 36.18 | 36.37 | 0.263 | 42.06 | 5 |
| 32 | [Haxe](languages/haxe.md) | 36.11 | 34.66 | 38.07 | 38.07 | 38.33 | 0.917 | 40.21 | 5 |
| 33 | [ReScript](languages/rescript.md) | 38.25 | 32.72 | 46.81 | 47.47 | 49.27 | 1.84 | 44.38 | 5 |
| 34 | [JavaScript](languages/javascript.md) | 38.37 | 29.85 | 50.53 | 51.47 | 53.80 | 5.25 | 36.37 | 5 |
| 35 | [LiveScript](languages/livescript.md) | 39.82 | 34.50 | 41.82 | 40.68 | 40.75 | 5.15 | 37.76 | 5 |
| 36 | [Elm](languages/elm.md) | 39.83 | 38.12 | 43.30 | 43.56 | 44.09 | 1.36 | 42.85 | 5 |
| 37 | [CoffeeScript](languages/coffeescript.md) | 39.84 | 33.71 | 48.92 | 49.26 | 50.91 | 1.14 | 37.18 | 5 |
| 38 | [C#](languages/csharp.md) | 43.98 | 37.33 | 53.39 | 54.11 | 56.13 | 2.52 | 44.79 | 5 |
| 39 | [Python](languages/python.md) | 45.82 | 39.18 | 59.90 | 59.66 | 60.35 | 12.75 | 52.68 | 5 |
| 40 | [J](languages/j.md) | 47.07 | 43.94 | 52.53 | 52.97 | 53.93 | 1.85 | 48.43 | 5 |
| 41 | [Java](languages/java.md) | 49.84 | 48.10 | 52.64 | 52.74 | 53.08 | 1.76 | 54.09 | 5 |
| 42 | [VB.NET](languages/vbnet.md) | 50.45 | 49.46 | 51.46 | 51.41 | 51.53 | 0.831 | 54.14 | 5 |
| 43 | [F#](languages/fsharp.md) | 58.43 | 52.14 | 69.71 | 70.64 | 72.64 | 4.41 | 79.07 | 5 |
| 44 | [Gleam](languages/gleam.md) | 60.21 | 56.51 | 66.30 | 66.73 | 67.64 | 3.60 | 61.51 | 5 |
| 45 | [PureScript](languages/purescript.md) | 60.39 | 54.41 | 68.42 | 68.72 | 70.29 | 1.06 | 65.55 | 5 |
| 46 | [TypeScript](languages/typescript.md) | 69.06 | 64.22 | 75.03 | 74.82 | 75.29 | 5.97 | 80.56 | 5 |
| 47 | [Prolog](languages/prolog.md) | 71.65 | 65.95 | 83.65 | 84.56 | 86.84 | 1.66 | 73.34 | 5 |
| 48 | [Kotlin](languages/kotlin.md) | 81.62 | 76.38 | 88.90 | 89.33 | 90.73 | 1.75 | 108.4 | 5 |
| 49 | [Scala](languages/scala.md) | 153.2 | 148.4 | 166.8 | 167.8 | 169.5 | 6.16 | 154.1 | 5 |
| 50 | [Ruby](languages/ruby.md) | 163.1 | 156.6 | 173.5 | 172.4 | 172.5 | 11.19 | 175.2 | 5 |
| 51 | [Hy](languages/hy.md) | 220.5 | 202.1 | 240.0 | 239.8 | 242.1 | 17.96 | 311.2 | 5 |
| 52 | [Racket](languages/racket.md) | 231.7 | 226.5 | 234.3 | 233.2 | 233.5 | 2.11 | 224.2 | 5 |
| 53 | [PowerShell](languages/powershell.md) | 242.6 | 240.1 | 244.3 | 243.7 | 243.8 | 0.817 | 266.1 | 5 |
| 54 | [R](languages/r.md) | 244.9 | 235.2 | 253.9 | 253.0 | 253.6 | 12.22 | 237.9 | 5 |
| 55 | [Wren](languages/wren.md) | 255.8 | 249.7 | 261.6 | 261.7 | 262.9 | 2.88 | 259.6 | 5 |
| 56 | [Erlang](languages/erlang.md) | 353.9 | 347.3 | 369.8 | 369.8 | 370.7 | 12.24 | 370.5 | 5 |
| 57 | [Elixir](languages/elixir.md) | 596.1 | 583.5 | 603.8 | 600.6 | 601.2 | 4.76 | 599.2 | 5 |
| 58 | [Julia](languages/julia.md) | 652.7 | 641.2 | 670.0 | 669.5 | 671.1 | 9.55 | 662.2 | 5 |
| 59 | [Raku](languages/raku.md) | 888.6 | 877.9 | 894.1 | 891.4 | 891.8 | 4.56 | 868.6 | 5 |
| 60 | [Groovy](languages/groovy.md) | 1,854.7 | 1,786.7 | 1,923.4 | 1,913.5 | 1,920.8 | 26.72 | 1,844.1 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) | Warm CI95 low (ms) | Warm CI95 high (ms) |
| --- | --- | --- | --- | --- | --- |
| 1 | [Lua](languages/lua.md) | 7.21 | 6.89 | 3.12 | 17.73 |
| 2 | [Ada](languages/ada.md) | 8.97 | 6.55 | 6.35 | 6.66 |
| 3 | [Neko](languages/neko.md) | 11.76 | 13.77 | 7.94 | 21.64 |
| 4 | [Go](languages/go.md) | 14.22 | 6.56 | 6.31 | 7.13 |
| 5 | [Haskell](languages/haskell.md) | 14.50 | 10.49 | 8.81 | 14.43 |
| 6 | [Janet](languages/janet.md) | 17.00 | 10.91 | 10.19 | 11.91 |
| 7 | [Tcl](languages/tcl.md) | 17.57 | 16.72 | 10.44 | 29.23 |
| 8 | [AWK](languages/awk.md) | 20.62 | 19.78 | 13.60 | 27.53 |
| 9 | [Fennel](languages/fennel.md) | 23.01 | 7.11 | 5.12 | 10.87 |
| 10 | [Clojure](languages/clojure.md) | 23.13 | 21.01 | 17.70 | 26.38 |
| 11 | [Perl](languages/perl.md) | 27.30 | 28.22 | 25.28 | 30.37 |
| 12 | [PHP](languages/php.md) | 32.19 | 25.88 | 20.05 | 41.66 |
| 13 | [AutoHotkey](languages/autohotkey.md) | 33.20 | 33.65 | 29.61 | 39.34 |
| 14 | [AutoIt](languages/autoit.md) | 34.24 | 30.23 | 27.60 | 35.51 |
| 15 | [JavaScript](languages/javascript.md) | 36.37 | 38.37 | 29.85 | 50.53 |
| 16 | [CoffeeScript](languages/coffeescript.md) | 37.18 | 39.84 | 33.71 | 48.92 |
| 17 | [LiveScript](languages/livescript.md) | 37.76 | 39.82 | 34.50 | 41.82 |
| 18 | [VBScript](languages/vbscript.md) | 39.61 | 30.03 | 29.94 | 30.30 |
| 19 | [Haxe](languages/haxe.md) | 40.21 | 36.11 | 34.66 | 38.07 |
| 20 | [Civet](languages/civet.md) | 42.06 | 35.13 | 34.29 | 36.16 |
| 21 | [Elm](languages/elm.md) | 42.85 | 39.83 | 38.12 | 43.30 |
| 22 | [ReScript](languages/rescript.md) | 44.38 | 38.25 | 32.72 | 46.81 |
| 23 | [C#](languages/csharp.md) | 44.79 | 43.98 | 37.33 | 53.39 |
| 24 | [J](languages/j.md) | 48.43 | 47.07 | 43.94 | 52.53 |
| 25 | [Zig](languages/zig.md) | 49.25 | 6.87 | -9.38 | 50.32 |
| 26 | [FreeBASIC](languages/freebasic.md) | 49.91 | 6.88 | 6.42 | 7.05 |
| 27 | [JScript](languages/jscript.md) | 51.79 | 34.15 | 31.68 | 38.71 |
| 28 | [Python](languages/python.md) | 52.68 | 45.82 | 39.18 | 59.90 |
| 29 | [Java](languages/java.md) | 54.09 | 49.84 | 48.10 | 52.64 |
| 30 | [VB.NET](languages/vbnet.md) | 54.14 | 50.45 | 49.46 | 51.46 |
| 31 | [Gleam](languages/gleam.md) | 61.51 | 60.21 | 56.51 | 66.30 |
| 32 | [PureScript](languages/purescript.md) | 65.55 | 60.39 | 54.41 | 68.42 |
| 33 | [COBOL](languages/cobol.md) | 72.62 | 14.97 | 11.47 | 22.45 |
| 34 | [Prolog](languages/prolog.md) | 73.34 | 71.65 | 65.95 | 83.65 |
| 35 | [C](languages/c.md) | 73.60 | 6.55 | 6.39 | 6.70 |
| 36 | [Pascal](languages/pascal.md) | 78.53 | 9.45 | 7.06 | 14.55 |
| 37 | [F#](languages/fsharp.md) | 79.07 | 58.43 | 52.14 | 69.71 |
| 38 | [TypeScript](languages/typescript.md) | 80.56 | 69.06 | 64.22 | 75.03 |
| 39 | [Rust](languages/rust.md) | 82.18 | 6.96 | 6.33 | 8.26 |
| 40 | [C++](languages/cpp.md) | 84.59 | 6.88 | 6.29 | 8.19 |
| 41 | [Odin](languages/odin.md) | 84.70 | 8.11 | 1.80 | 21.66 |
| 42 | [Fortran](languages/fortran.md) | 90.41 | 9.91 | 7.85 | 15.99 |
| 43 | [Nim](languages/nim.md) | 106.9 | 6.65 | 6.33 | 7.10 |
| 44 | [Kotlin](languages/kotlin.md) | 108.4 | 81.62 | 76.38 | 88.90 |
| 45 | [Crystal](languages/crystal.md) | 145.9 | 11.11 | 5.12 | 24.26 |
| 46 | [Scala](languages/scala.md) | 154.1 | 153.2 | 148.4 | 166.8 |
| 47 | [V](languages/v.md) | 158.6 | 8.04 | 2.07 | 20.92 |
| 48 | [Ruby](languages/ruby.md) | 175.2 | 163.1 | 156.6 | 173.5 |
| 49 | [Racket](languages/racket.md) | 224.2 | 231.7 | 226.5 | 234.3 |
| 50 | [R](languages/r.md) | 237.9 | 244.9 | 235.2 | 253.9 |
| 51 | [Wren](languages/wren.md) | 259.6 | 255.8 | 249.7 | 261.6 |
| 52 | [PowerShell](languages/powershell.md) | 266.1 | 242.6 | 240.1 | 244.3 |
| 53 | [Hy](languages/hy.md) | 311.2 | 220.5 | 202.1 | 240.0 |
| 54 | [Erlang](languages/erlang.md) | 370.5 | 353.9 | 347.3 | 369.8 |
| 55 | [Elixir](languages/elixir.md) | 599.2 | 596.1 | 583.5 | 603.8 |
| 56 | [Julia](languages/julia.md) | 662.2 | 652.7 | 641.2 | 670.0 |
| 57 | [Raku](languages/raku.md) | 868.6 | 888.6 | 877.9 | 894.1 |
| 58 | [Dart](languages/dart.md) | 907.2 | 13.94 | 13.63 | 14.66 |
| 59 | [D](languages/d.md) | 1,420.7 | 11.82 | 9.90 | 15.84 |
| 60 | [Groovy](languages/groovy.md) | 1,844.1 | 1,854.7 | 1,786.7 | 1,923.4 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles and confidence intervals are coarse and indicative only.
- CPU time is a lower bound sampled from the psutil process tree (~5 ms polling); it is reported per language in the detailed reports.
