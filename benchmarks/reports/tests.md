# Shared Correctness Tests Report

Source: `../results/correctness.json`

[Back to overview](../README.md) · [Accuracy report](accuracy.md) · [Latest JSON](../results/latest.json) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md)

Generated at `2026-12-29T07:55:18Z` · engine `1.0.0` · schema `1.0.0` · git `5732837eae12` · seed `20261229` · random cases `50`

## Summary

| Language | Status | Passed | Failed | Skipped | Timeouts | Total | Pass rate | Categories supported | Failures listed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C](languages/c.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [C#](languages/csharp.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [C++](languages/cpp.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [Java](languages/java.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [JavaScript](languages/javascript.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [PowerShell](languages/powershell.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [Python](languages/python.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [Rust](languages/rust.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |
| [TypeScript](languages/typescript.md) | passed | 186 | 0 | 0 | 0 | 186 | 100.0% | 10/10 | 0 |

### Overall summary fields

| Field | Value |
| --- | --- |
| languages_total | 9 |
| runnable | 9 |
| passed_languages | 9 |
| failed_languages | 0 |
| unavailable | 0 |
| not_implemented | 0 |
| tests_total | 1674 |
| passed | 1674 |
| failed | 0 |
| skipped | 0 |
| timeouts | 0 |

## Per-language category results

### C (`c`)

- Status: `passed` · implementation version `1.0.0` · command `C:\Users\LENOVO\Documents\Default Project\implementations\c\calc.exe` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### C# (`csharp`)

- Status: `passed` · implementation version `1.0.0` · command `dotnet out/calc.dll` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### C++ (`cpp`)

- Status: `passed` · implementation version `1.0.0` · command `C:\Users\LENOVO\Documents\Default Project\implementations\cpp\calc.exe` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### Java (`java`)

- Status: `passed` · implementation version `1.0.0` · command `java -cp . Calc` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### JavaScript (`javascript`)

- Status: `passed` · implementation version `1.0.0` · command `node calc.js` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### PowerShell (`powershell`)

- Status: `passed` · implementation version `1.0.0` · command `powershell -NoProfile -ExecutionPolicy Bypass -File calc.ps1` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### Python (`python`)

- Status: `passed` · implementation version `1.0.0` · command `py -3 calc.py` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### Rust (`rust`)

- Status: `passed` · implementation version `1.0.0` · command `C:\Users\LENOVO\Documents\Default Project\implementations\rust\calc.exe` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

### TypeScript (`typescript`)

- Status: `passed` · implementation version `1.0.0` · command `node calc.ts` · feature coverage `1.0`

| Category | Supported | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- | --- |
| arithmetic | yes | 16 | 16 | 0 | 0 |
| precedence | yes | 14 | 14 | 0 | 0 |
| implicit | yes | 10 | 10 | 0 | 0 |
| postfix | yes | 9 | 9 | 0 | 0 |
| functions | yes | 28 | 28 | 0 | 0 |
| trigonometry | yes | 17 | 17 | 0 | 0 |
| constants | yes | 7 | 7 | 0 | 0 |
| errors | yes | 29 | 29 | 0 | 0 |
| ans | yes | 6 | 6 | 0 | 0 |
| randomized | yes | 50 | 50 | 0 | 0 |

No failures recorded.

## Notes

- This report is generated from `benchmarks/results/correctness.json`; it does not run tests itself. `tests/engine.py` owns that file.
- Skipped tests are categories not claimed in the manifest `supported` list; pass rate is computed over executed tests (passed / (passed + failed + timeouts)).
