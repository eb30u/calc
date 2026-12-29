# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T10:49:29Z` · mode `dev` · engine `1.1.0` · schema `1.0.0` · workloads `workloads.v1` · git `4255de580729`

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
| 1 | [Odin](languages/odin.md) | 21.58 | 18.44 | 25.84 | 25.63 | 25.98 | 2.89 | 107.8 | 5 |
| 2 | [C](languages/c.md) | 23.19 | 21.92 | 24.76 | 24.42 | 24.43 | 1.33 | 57.88 | 5 |
| 3 | [Rust](languages/rust.md) | 24.05 | 10.63 | 37.05 | 36.42 | 38.26 | 7.67 | 102.5 | 5 |
| 4 | [Go](languages/go.md) | 24.96 | 23.90 | 26.23 | 26.17 | 26.32 | 0.713 | 163.0 | 5 |
| 5 | [Pascal](languages/pascal.md) | 25.47 | 18.12 | 36.04 | 36.75 | 38.69 | 3.74 | 111.2 | 5 |
| 6 | [C++](languages/cpp.md) | 25.85 | 21.97 | 28.79 | 27.89 | 28.03 | 2.41 | 163.6 | 5 |
| 7 | [Zig](languages/zig.md) | 26.53 | 13.42 | 31.30 | 27.86 | 28.09 | 7.22 | 94.51 | 5 |
| 8 | [Dart](languages/dart.md) | 26.59 | 20.48 | 40.11 | 38.91 | 38.95 | 14.69 | 938.2 | 5 |
| 9 | [Fortran](languages/fortran.md) | 26.91 | 20.91 | 34.40 | 34.88 | 36.20 | 4.72 | 333.2 | 5 |
| 10 | [Nim](languages/nim.md) | 28.34 | 24.87 | 31.10 | 31.02 | 31.45 | 3.26 | 103.3 | 5 |
| 11 | [V](languages/v.md) | 29.66 | 26.46 | 30.64 | 29.87 | 29.91 | 2.43 | 183.1 | 5 |
| 12 | [Lua](languages/lua.md) | 32.76 | 30.73 | 37.13 | 37.08 | 37.31 | 3.57 | 32.39 | 5 |
| 13 | [Perl](languages/perl.md) | 36.03 | 34.52 | 39.26 | 39.52 | 40.03 | 1.18 | 66.67 | 5 |
| 14 | [Clojure](languages/clojure.md) | 36.83 | 26.48 | 63.33 | 65.42 | 69.25 | 10.41 | 69.48 | 5 |
| 15 | [D](languages/d.md) | 44.07 | 31.22 | 64.74 | 65.77 | 69.34 | 4.03 | 1,432.6 | 5 |
| 16 | [VBScript](languages/vbscript.md) | 44.35 | 37.69 | 50.31 | 50.38 | 51.44 | 4.81 | 44.06 | 5 |
| 17 | [PHP](languages/php.md) | 45.51 | 38.24 | 51.26 | 49.74 | 49.98 | 5.54 | 81.00 | 5 |
| 18 | [JavaScript](languages/javascript.md) | 48.52 | 33.49 | 64.07 | 63.41 | 64.84 | 18.54 | 48.96 | 5 |
| 19 | [Python](languages/python.md) | 50.75 | 48.22 | 54.23 | 53.77 | 53.78 | 4.31 | 67.97 | 5 |
| 20 | [VB.NET](languages/vbnet.md) | 57.71 | 54.93 | 64.65 | 65.06 | 65.85 | 3.54 | 50.51 | 5 |
| 21 | [C#](languages/csharp.md) | 59.97 | 57.21 | 61.91 | 61.50 | 61.76 | 0.994 | 61.08 | 5 |
| 22 | [CoffeeScript](languages/coffeescript.md) | 66.14 | 57.41 | 71.56 | 69.47 | 70.12 | 1.40 | 71.36 | 5 |
| 23 | [TypeScript](languages/typescript.md) | 71.40 | 61.94 | 102.4 | 103.0 | 104.9 | 22.32 | 99.15 | 5 |
| 24 | [F#](languages/fsharp.md) | 72.26 | 69.87 | 77.35 | 77.51 | 78.00 | 2.92 | 79.68 | 5 |
| 25 | [Java](languages/java.md) | 76.78 | 69.81 | 83.91 | 82.23 | 82.39 | 5.92 | 55.13 | 5 |
| 26 | [Gleam](languages/gleam.md) | 78.23 | 73.41 | 90.50 | 91.24 | 92.60 | 6.71 | 106.7 | 5 |
| 27 | [Prolog](languages/prolog.md) | 78.94 | 75.04 | 81.81 | 81.12 | 81.49 | 1.04 | 103.5 | 5 |
| 28 | [Kotlin](languages/kotlin.md) | 91.34 | 75.08 | 114.5 | 115.9 | 120.8 | 2.75 | 105.8 | 5 |
| 29 | [Ruby](languages/ruby.md) | 162.9 | 157.1 | 175.7 | 175.9 | 176.9 | 8.26 | 172.6 | 5 |
| 30 | [Scala](languages/scala.md) | 172.9 | 154.8 | 179.3 | 174.6 | 174.9 | 11.64 | 172.0 | 5 |
| 31 | [R](languages/r.md) | 255.7 | 245.1 | 271.8 | 271.1 | 271.9 | 16.80 | 274.2 | 5 |
| 32 | [PowerShell](languages/powershell.md) | 271.5 | 267.4 | 280.4 | 279.8 | 280.0 | 7.64 | 301.4 | 5 |
| 33 | [Erlang](languages/erlang.md) | 383.9 | 366.1 | 396.3 | 395.8 | 398.2 | 14.13 | 436.9 | 5 |
| 34 | [Julia](languages/julia.md) | 669.0 | 660.7 | 677.5 | 677.0 | 677.9 | 7.44 | 863.8 | 5 |
| 35 | [Elixir](languages/elixir.md) | 694.0 | 635.2 | 731.6 | 723.2 | 726.6 | 45.63 | 1,615.4 | 5 |
| 36 | [Raku](languages/raku.md) | 865.5 | 855.0 | 882.3 | 883.0 | 884.8 | 12.46 | 887.0 | 5 |
| 37 | [Groovy](languages/groovy.md) | 1,933.2 | 1,861.5 | 1,966.4 | 1,954.7 | 1,958.0 | 58.96 | 2,048.7 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) | Warm CI95 low (ms) | Warm CI95 high (ms) |
| --- | --- | --- | --- | --- | --- |
| 1 | [Lua](languages/lua.md) | 32.39 | 32.76 | 30.73 | 37.13 |
| 2 | [VBScript](languages/vbscript.md) | 44.06 | 44.35 | 37.69 | 50.31 |
| 3 | [JavaScript](languages/javascript.md) | 48.96 | 48.52 | 33.49 | 64.07 |
| 4 | [VB.NET](languages/vbnet.md) | 50.51 | 57.71 | 54.93 | 64.65 |
| 5 | [Java](languages/java.md) | 55.13 | 76.78 | 69.81 | 83.91 |
| 6 | [C](languages/c.md) | 57.88 | 23.19 | 21.92 | 24.76 |
| 7 | [C#](languages/csharp.md) | 61.08 | 59.97 | 57.21 | 61.91 |
| 8 | [Perl](languages/perl.md) | 66.67 | 36.03 | 34.52 | 39.26 |
| 9 | [Python](languages/python.md) | 67.97 | 50.75 | 48.22 | 54.23 |
| 10 | [Clojure](languages/clojure.md) | 69.48 | 36.83 | 26.48 | 63.33 |
| 11 | [CoffeeScript](languages/coffeescript.md) | 71.36 | 66.14 | 57.41 | 71.56 |
| 12 | [F#](languages/fsharp.md) | 79.68 | 72.26 | 69.87 | 77.35 |
| 13 | [PHP](languages/php.md) | 81.00 | 45.51 | 38.24 | 51.26 |
| 14 | [Zig](languages/zig.md) | 94.51 | 26.53 | 13.42 | 31.30 |
| 15 | [TypeScript](languages/typescript.md) | 99.15 | 71.40 | 61.94 | 102.4 |
| 16 | [Rust](languages/rust.md) | 102.5 | 24.05 | 10.63 | 37.05 |
| 17 | [Nim](languages/nim.md) | 103.3 | 28.34 | 24.87 | 31.10 |
| 18 | [Prolog](languages/prolog.md) | 103.5 | 78.94 | 75.04 | 81.81 |
| 19 | [Kotlin](languages/kotlin.md) | 105.8 | 91.34 | 75.08 | 114.5 |
| 20 | [Gleam](languages/gleam.md) | 106.7 | 78.23 | 73.41 | 90.50 |
| 21 | [Odin](languages/odin.md) | 107.8 | 21.58 | 18.44 | 25.84 |
| 22 | [Pascal](languages/pascal.md) | 111.2 | 25.47 | 18.12 | 36.04 |
| 23 | [Go](languages/go.md) | 163.0 | 24.96 | 23.90 | 26.23 |
| 24 | [C++](languages/cpp.md) | 163.6 | 25.85 | 21.97 | 28.79 |
| 25 | [Scala](languages/scala.md) | 172.0 | 172.9 | 154.8 | 179.3 |
| 26 | [Ruby](languages/ruby.md) | 172.6 | 162.9 | 157.1 | 175.7 |
| 27 | [V](languages/v.md) | 183.1 | 29.66 | 26.46 | 30.64 |
| 28 | [R](languages/r.md) | 274.2 | 255.7 | 245.1 | 271.8 |
| 29 | [PowerShell](languages/powershell.md) | 301.4 | 271.5 | 267.4 | 280.4 |
| 30 | [Fortran](languages/fortran.md) | 333.2 | 26.91 | 20.91 | 34.40 |
| 31 | [Erlang](languages/erlang.md) | 436.9 | 383.9 | 366.1 | 396.3 |
| 32 | [Julia](languages/julia.md) | 863.8 | 669.0 | 660.7 | 677.5 |
| 33 | [Raku](languages/raku.md) | 887.0 | 865.5 | 855.0 | 882.3 |
| 34 | [Dart](languages/dart.md) | 938.2 | 26.59 | 20.48 | 40.11 |
| 35 | [D](languages/d.md) | 1,432.6 | 44.07 | 31.22 | 64.74 |
| 36 | [Elixir](languages/elixir.md) | 1,615.4 | 694.0 | 635.2 | 731.6 |
| 37 | [Groovy](languages/groovy.md) | 2,048.7 | 1,933.2 | 1,861.5 | 1,966.4 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles and confidence intervals are coarse and indicative only.
- CPU time is a lower bound sampled from the psutil process tree (~5 ms polling); it is reported per language in the detailed reports.
