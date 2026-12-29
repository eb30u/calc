# Latency Ranking

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Cold startup (ms):** first process launch + evaluation of `2 + 3 * 4` after the build step (one sample). Includes runtime startup; OS caches are not forcibly flushed.
- **Warm e2e single (ms):** subsequent separate process launches + evaluation of `2 + 3 * 4`. Headline aggregate is p50; p95/p99 come from the raw samples (linear interpolation).
- Neither metric is pure computation: both include process spawn, runtime startup, and I/O.
- Only languages with overall status `passed` and a `passed` metric are ranked. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Warm single-expression end-to-end latency (p50, lower is better)

| Rank | Language | Warm p50 (ms) | p95 (ms) | p99 (ms) | Cold startup (ms) | Samples (warm) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 4.20 | 4.29 | 4.29 | 63.02 | 5 |
| 2 | [C++](languages/cpp.md) | 6.25 | 16.39 | 18.05 | 114.5 | 5 |
| 3 | [Go](languages/go.md) | 7.99 | 9.33 | 9.39 | 22.68 | 5 |
| 4 | [Rust](languages/rust.md) | 8.14 | 10.15 | 10.20 | 82.52 | 5 |
| 5 | [Lua](languages/lua.md) | 14.44 | 18.48 | 18.64 | 15.85 | 5 |
| 6 | [Perl](languages/perl.md) | 33.34 | 45.78 | 48.01 | 42.80 | 5 |
| 7 | [JavaScript](languages/javascript.md) | 37.18 | 71.50 | 74.30 | 35.13 | 5 |
| 8 | [C#](languages/csharp.md) | 41.64 | 55.90 | 58.56 | 41.88 | 5 |
| 9 | [Python](languages/python.md) | 51.49 | 57.84 | 58.18 | 54.29 | 5 |
| 10 | [VB.NET](languages/vbnet.md) | 57.60 | 64.70 | 65.81 | 61.36 | 5 |
| 11 | [PHP](languages/php.md) | 61.15 | 70.22 | 71.04 | 57.60 | 5 |
| 12 | [TypeScript](languages/typescript.md) | 65.04 | 87.90 | 88.25 | 93.43 | 5 |
| 13 | [F#](languages/fsharp.md) | 68.93 | 71.16 | 71.17 | 75.41 | 5 |
| 14 | [Java](languages/java.md) | 76.60 | 89.17 | 91.21 | 77.91 | 5 |
| 15 | [Ruby](languages/ruby.md) | 152.2 | 160.5 | 161.9 | 159.5 | 5 |
| 16 | [PowerShell](languages/powershell.md) | 262.8 | 278.5 | 280.9 | 281.8 | 5 |
| 17 | [Groovy](languages/groovy.md) | 1,886.0 | 1,980.5 | 1,989.9 | 1,940.8 | 5 |

## Cold startup latency (ms, lower is better)

| Rank | Language | Cold startup (ms) | Warm p50 (ms) |
| --- | --- | --- | --- |
| 1 | [Lua](languages/lua.md) | 15.85 | 14.44 |
| 2 | [Go](languages/go.md) | 22.68 | 7.99 |
| 3 | [JavaScript](languages/javascript.md) | 35.13 | 37.18 |
| 4 | [C#](languages/csharp.md) | 41.88 | 41.64 |
| 5 | [Perl](languages/perl.md) | 42.80 | 33.34 |
| 6 | [Python](languages/python.md) | 54.29 | 51.49 |
| 7 | [PHP](languages/php.md) | 57.60 | 61.15 |
| 8 | [VB.NET](languages/vbnet.md) | 61.36 | 57.60 |
| 9 | [C](languages/c.md) | 63.02 | 4.20 |
| 10 | [F#](languages/fsharp.md) | 75.41 | 68.93 |
| 11 | [Java](languages/java.md) | 77.91 | 76.60 |
| 12 | [Rust](languages/rust.md) | 82.52 | 8.14 |
| 13 | [TypeScript](languages/typescript.md) | 93.43 | 65.04 |
| 14 | [C++](languages/cpp.md) | 114.5 | 6.25 |
| 15 | [Ruby](languages/ruby.md) | 159.5 | 152.2 |
| 16 | [PowerShell](languages/powershell.md) | 281.8 | 262.8 |
| 17 | [Groovy](languages/groovy.md) | 1,940.8 | 1,886.0 |

## Excluded from latency ranking

_No rows._

## Notes

- Single-shot timings are dominated by interpreter/runtime startup for several languages; batch throughput is the metric that amortizes startup.
- Dev-mode sample counts are small; percentiles are coarse and indicative only.
