# calc — x86-64 assembly calculator (Windows console)

A small interactive calculator written entirely in NASM assembly for Windows
x86-64. No C runtime, no high-level language: it talks to `kernel32.dll`
directly (`GetStdHandle`, `ReadFile`, `WriteFile`, `ExitProcess`).

## Build

```powershell
.\build.ps1
```

If NASM and GoLink are not on `PATH`, the script downloads portable copies into
`.tools\` (requires internet on first run). Output is `calc.exe`.

Manual build:

```powershell
nasm -f win64 calc.asm -o calc.obj
GoLink /console /entry main calc.obj kernel32.dll
```

## Run

```powershell
.\calc.exe
> 2 + 3 * 4
14
> (1 + 2) * (3 + 4)
21
> -7 / 2
-3
```

- One expression per line; the result is printed on the next line.
- An empty line (or EOF / Ctrl+Z, Ctrl+C) exits.
- Pressing Enter on an empty prompt exits too.

## Expression syntax

```
expr   := term (('+' | '-') term)*
term   := factor (('*' | '/') factor)*
factor := ('-' | '+') factor | number | '(' expr ')'
```

- 64-bit signed integers (range `-9223372036854775808` .. `9223372036854775807`).
- Operators: `+ - * /`, unary `+`/`-`, parentheses, spaces and tabs ignored.
- `/` is truncating integer division (`-7/2` is `-3`).
- Errors: `Error: syntax`, `Error: division by zero`, `Error: overflow`
  (checked on `+`, `-`, `*`, unary minus, and `INT64_MIN / -1`).

## Files

| File        | Purpose                                              |
|-------------|------------------------------------------------------|
| `calc.asm`  | The calculator: parser, evaluator, I/O, int printing |
| `build.ps1` | Assembles and links `calc.exe`                       |
| `test.ps1`  | Runs the expression test cases against `calc.exe`    |

## How it works (quick tour of `calc.asm`)

- `fill` / `getc` / `read_line` — buffered stdin reader built on `ReadFile`.
- `write_str` — `WriteFile` wrapper.
- `skip_ws`, `parse_expr`, `parse_term`, `parse_factor` — recursive-descent
  parser that evaluates as it parses; result in `rax`, status in `err`.
- `print_int` — converts a signed 64-bit integer to decimal without libc.
- `main` — prompt/read/evaluate/print loop.

All Win64 ABI rules are followed (16-byte stack alignment, 32-byte shadow
space, callee-saved `rbx`/`r12` preserved).
