# Feature Coverage Report

> **Development-mode results (indicative only).** This run used dev-mode sample counts and is **not an official record**. Rankings in dev mode are development indicators only. Only official-mode runs on documented, dedicated hardware may be cited as official results.

Run `2026-12-29T09:16:42Z` · mode `dev` · engine `1.0.0` · schema `1.0.0` · workloads `workloads.v1` · git `5a94e303c132`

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
| 4 | [F#](languages/fsharp.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 5 | [Go](languages/go.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 6 | [Groovy](languages/groovy.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 7 | [Java](languages/java.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 8 | [JavaScript](languages/javascript.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 9 | [Lua](languages/lua.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 10 | [Perl](languages/perl.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 11 | [PHP](languages/php.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 12 | [PowerShell](languages/powershell.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 13 | [Python](languages/python.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 14 | [Ruby](languages/ruby.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 15 | [Rust](languages/rust.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 16 | [TypeScript](languages/typescript.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |
| 17 | [VB.NET](languages/vbnet.md) | 100.0% | 9/9 | arithmetic, precedence, implicit, postfix, functions, trigonometry, constants, errors, ans |  | 30/35 |

## Other languages (not ranked)

_No rows._

## Supported category matrix

| Language | arithmetic | precedence | implicit | postfix | functions | trigonometry | constants | errors | ans |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [C](languages/c.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [C#](languages/csharp.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [C++](languages/cpp.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [F#](languages/fsharp.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Go](languages/go.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Groovy](languages/groovy.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Java](languages/java.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [JavaScript](languages/javascript.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Lua](languages/lua.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Perl](languages/perl.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [PHP](languages/php.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [PowerShell](languages/powershell.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Python](languages/python.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Ruby](languages/ruby.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [Rust](languages/rust.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [TypeScript](languages/typescript.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [VB.NET](languages/vbnet.md) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

## Notes

- Coverage reflects declared manifest support, not per-case correctness; see the [accuracy report](accuracy.md) and [tests report](tests.md) for verified results.
- Optional out-of-scope features (complex numbers, matrices, units, symbolic math, arbitrary precision) are declared `false` by the current implementations.
