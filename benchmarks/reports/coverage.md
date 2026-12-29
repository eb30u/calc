# Feature Coverage Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T07:52:32Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `e89f3fe44fe4`

[Back to overview](../README.md) · [Methodology](../../docs/BENCHMARK_METHODOLOGY.md) · [Limitations](../../docs/LIMITATIONS.md) · [Security model](../../docs/SECURITY.md) · [Latest JSON](../results/latest.json) · [Correctness JSON](../results/correctness.json)

## How to read

- **Feature coverage** is the fraction of the 9 v1 spec test categories declared in the implementation manifest's `supported` list: `arithmetic`, `precedence`, `implicit`, `postfix`, `functions`, `trigonometry`, `constants`, `errors`, `ans`.
- `features` counts true entries in the manifest `features` map versus the total declared feature ids (informational; mandatory features must be true for `done` manifests).
- Only languages with overall benchmark status `passed` are ranked; others are listed separately. **Dev mode:** the ordering below is indicative/development data, not an official ranking.

## Coverage ranking

| Rank | Language | Coverage | Supported categories | Covered categories | Missing categories | Features true/total |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [C](languages/c.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 2 | [C#](languages/csharp.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 3 | [C++](languages/cpp.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 4 | [Java](languages/java.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 5 | [JavaScript](languages/javascript.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 6 | [PowerShell](languages/powershell.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 7 | [Python](languages/python.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 8 | [Rust](languages/rust.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 9 | [TypeScript](languages/typescript.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |

## Other languages (not ranked)

_No rows._

## Supported category matrix

| Language | arithmetic | precedence | implicit | postfix | functions | trigonometry | constants | errors | ans |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C](languages/c.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [C#](languages/csharp.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [C++](languages/cpp.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Java](languages/java.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [JavaScript](languages/javascript.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [PowerShell](languages/powershell.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Python](languages/python.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Rust](languages/rust.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [TypeScript](languages/typescript.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

## Notes

- Coverage reflects declared manifest support, not per-case correctness; see the [accuracy report](accuracy.md) and [tests report](tests.md) for verified results.
- Optional out-of-scope features (complex numbers, matrices, units, symbolic math, arbitrary precision) are declared `false` by the current implementations.
