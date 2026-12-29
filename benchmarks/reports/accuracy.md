# Accuracy Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Benchmark verification:** every benchmark workload output is compared to the high-precision reference with tolerance `1e-9` (`abs(actual - expected) <= 1e-9 * max(1, abs(expected))`); error cases must print exactly `Error: <kind>`. Stdin mode must exit 0 and print one line per expression.
- A language with wrong benchmark outputs gets overall status `failed` and is excluded from latency/throughput rankings.
- **Shared tests pass rate** comes from `benchmarks/results/correctness.json` (the shared test vectors + optional randomized tests).

## Verified benchmark accuracy ranking

| Rank | Language | Status | Workload outputs verified | Pass rate | Cold single | Warm single | Shared tests pass rate | Error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 2 | [C#](languages/csharp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 3 | [C++](languages/cpp.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 4 | [Java](languages/java.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 5 | [JavaScript](languages/javascript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 6 | [PowerShell](languages/powershell.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 7 | [Python](languages/python.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 8 | [Rust](languages/rust.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |
| 9 | [TypeScript](languages/typescript.md) | passed | 1401/1401 | 100.0% | 1/1 | 5/5 | 100.0% |  |

## Languages not ranked (failed or unverified)

_No rows._

## Shared correctness tests

| Language | Status | Passed / total | Pass rate | Failed | Skipped | Timeouts |
| --- | --- | --- | --- | --- | --- | --- |
| [C](languages/c.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C#](languages/csharp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [C++](languages/cpp.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Java](languages/java.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [JavaScript](languages/javascript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [PowerShell](languages/powershell.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Python](languages/python.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [Rust](languages/rust.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |
| [TypeScript](languages/typescript.md) | passed | 186/186 | 100.0% | 0 | 0 | 0 |

## Notes

- Workload correctness in this report is computed by the benchmark engine at run time; shared-test results are refreshed independently by `tests/engine.py`.
- If the two sources disagree, the raw correctness report is the authority for shared test vectors.
