# Polycalc · Calculator1500

One engineering calculator, many independent implementations. Choose a language, run an expression and compare the code behind the result. The long-term goal is **1,500 distinct programming languages** tested against the same specification.

[Web playground](#web-playground) · [Shared tests](tests/vectors/) · [Calculator spec](spec/SPEC.md) · [Language registry](registry/README.md) · [Architecture](docs/ARCHITECTURE.md) · [Benchmarks](benchmarks/README.md)

<img src="docs/images/python-playground.png" width="100%" alt="Python playground showing sqrt(3^2 + 4^2) evaluated to 5 alongside the implementation">

## Try the same expression in two languages

1. Open [website/index.html](website/index.html) in a browser and select **Python**.
2. Enter `sqrt(3^2 + 4^2)` and choose **Evaluate**. The result is **5**.
3. Pick a second runnable language. Compare the implementation on the right and run the expression again.

The example above ran with a local test adapter connected to the Python implementation. Evaluation requires a working execution service. See [Web playground](#web-playground) for runtime options and availability.

The original x86-64 assembly calculator (`calc.asm`, `build.ps1`, `test.ps1`)
still lives at the repository root and is left untouched for now. It can later
be registered as one more language under `implementations/`.

## Self-contained local environment (`D:\Polycalc`)

The project and its toolchains/caches are kept together in one folder. To work
without touching global Windows `PATH`, npm or Python package installs, run
**`start.cmd`** (double-click) or dot-source **`env.ps1`** (` . .\env.ps1 `) and
then run the test/benchmark commands. See [`ENVIRONMENT.md`](ENVIRONMENT.md).

## The shared calculator spec

Every implementation targets the contract in [`spec/SPEC.md`](spec/SPEC.md);
the shared static test vectors in [`tests/vectors/`](tests/vectors/) are
normative alongside it.

- **Expression language:** decimal numbers with exponent, `+ - * / mod ^`,
  unary `+ -`, postfix `!` (factorial) and `%` (percent), implicit
  multiplication, parentheses, right-associative `^`.
- **Constants:** `pi`, `e`, `tau`, `phi`.
- **Functions:** `sqrt`, `cbrt`, `abs`, `ln`, `log` (base 10), `log2`, `exp`,
  `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sinh`, `cosh`, `tanh`,
  `asinh`, `acosh`, `atanh`, `floor`, `ceil`, `round`.
- **Modes and state:** RAD by default, DEG mode (`--deg`), `ans` (`--ans`).
- **Errors:** `Error: syntax`, `Error: division by zero`, `Error: domain`,
  `Error: overflow` (stderr + exit 1 in single-shot mode).
- **CLI + stdin protocol:** `<run> "<expr>"`, flags before/after, and stdin
  mode with `#deg` / `#rad` / `#ans <n>` directives used by the web playground
  and benchmark engine.
- **Feature tiers:** mandatory core features vs optional advanced features
  (complex numbers, matrix/unit/symbolic/arbitrary-precision are declared
  unsupported where not implemented — never falsely reported).

## Repository layout

```
implementations/<slug>/   # independent calculator implementations + meta.json manifest
spec/                     # SPEC.md, manifest.schema.json, execution protocol
tests/                    # universal correctness engine + vectors/
benchmarks/
  runner/                 # benchmark engine, reference evaluator, report generator
  workloads/              # deterministic versioned workloads
  results/                # raw benchmark + correctness results (JSON/CSV)
  reports/                # generated rankings, comparisons, per-language reports
  README.md               # generated benchmark overview
registry/                 # language registry, classification policy, progress.json
runtimes/                 # runtime isolation policy and container configuration
website/                  # static playground (calculator UI + live source/output)
scripts/                  # validation, progress and CI automation utilities
docs/                     # architecture, decisions, methodology, limitations, security
.github/workflows/        # automated validation, tests, benchmarks, reports
tools/run_tests.py        # thin wrapper around tests/engine.py
calc.asm, build.ps1, test.ps1   # original x86-64 assembly calculator
```

## Languages implemented so far

Each language lives in `implementations/<slug>/` with its source and a
versioned `meta.json` manifest (schema v1.0.0, validated by
`scripts/validate_manifests.py`). All implementations below pass every static
vector (136/136) plus deterministic randomized tests.

| Language | Folder | Entry point |
|----------|--------|-------------|
| Python | `implementations/python/` | `calc.py` |
| Rust | `implementations/rust/` | `calc.rs` |
| C | `implementations/c/` | `calc.c` (+ `build.cmd`) |
| C++ | `implementations/cpp/` | `calc.cpp` (+ `build.cmd`) |
| C# | `implementations/csharp/` | `Program.cs` (`calc.csproj`) |
| Java | `implementations/java/` | `Calc.java` |
| JavaScript | `implementations/javascript/` | `calc.js` |
| TypeScript | `implementations/typescript/` | `calc.ts` |
| PowerShell | `implementations/powershell/` | `calc.ps1` |
| Go | `implementations/go/` | `calc.go` |
| Ruby | `implementations/ruby/` | `calc.rb` |
| Lua | `implementations/lua/` | `calc.lua` |
| PHP | `implementations/php/` | `calc.php` |
| Perl | `implementations/perl/` | `calc.pl` |
| Groovy | `implementations/groovy/` | `calc.groovy` |
| F# | `implementations/fsharp/` | `Calc.fs` (`calc.fsproj`) |
| VB.NET | `implementations/vbnet/` | `Program.vb` (`calc.vbproj`) |
| Julia | `implementations/julia/` | `calc.jl` |
| Dart | `implementations/dart/` | `calc.dart` |
| Scala | `implementations/scala/` | `calc.scala` |
| Pascal | `implementations/pascal/` | `calc.pas` |
| Fortran | `implementations/fortran/` | `calc.f90` |
| Elixir | `implementations/elixir/` | `calc.exs` |
| Gleam | `implementations/gleam/` | `src/calc.gleam` |
| Clojure | `implementations/clojure/` | `calc.clj` |
| Kotlin | `implementations/kotlin/` | `Calc.kt` |
| Zig | `implementations/zig/` | `calc.zig` |
| Odin | `implementations/odin/` | `calc.odin` |
| CoffeeScript | `implementations/coffeescript/` | `calc.coffee` |
| Erlang | `implementations/erlang/` | `calc.escript` |
| VBScript | `implementations/vbscript/` | `calc.vbs` |
| Nim | `implementations/nim/` | `calc.nim` |
| V | `implementations/v/` | `calc.v` |
| Prolog | `implementations/prolog/` | `calc.pl` |
| R | `implementations/r/` | `calc.R` |
| Raku | `implementations/raku/` | `calc.raku` |
| D | `implementations/d/` | `calc.d` |
| Wren | `implementations/wren/` | `calc.wren` |
| Janet | `implementations/janet/` | `calc.janet` |
| Haxe | `implementations/haxe/` | `src/Main.hx` |
| Fennel | `implementations/fennel/` | `calc.fnl` |
| FreeBASIC | `implementations/freebasic/` | `calc.bas` |
| Tcl | `implementations/tcl/` | `calc.tcl` |
| AutoIt | `implementations/autoit/` | `calc.au3` |
| J | `implementations/j/` | `calc.ijs` |
| JScript | `implementations/jscript/` | `calc.js` |
| AutoHotkey | `implementations/autohotkey/` | `calc.ahk` |
| LiveScript | `implementations/livescript/` | `calc.ls` |
| ReScript | `implementations/rescript/` | `src/Main.res` |
| Racket | `implementations/racket/` | `calc.rkt` |
| Elm | `implementations/elm/` | `src/Main.elm` |
| PureScript | `implementations/purescript/` | `src/Main.purs` |
| Hy | `implementations/hy/` | `calc.hy` |
| Ada | `implementations/ada/` | `calc.adb` |
| Crystal | `implementations/crystal/` | `calc.cr` |
| Neko | `implementations/neko/` | `calc.neko` |
| COBOL | `implementations/cobol/` | `calc.cob` |
| Haskell | `implementations/haskell/` | `calc.hs` |
| AWK | `implementations/awk/` | `calc.awk` |
| Civet | `implementations/civet/` | `calc.civet` |

Progress toward 1,500 languages is tracked in
[`registry/progress.json`](registry/progress.json) (discovered, implemented,
executable, test-verified, benchmarked, failed, awaiting runtime).

## Running correctness tests

The centralized test engine is Python 3 (stdlib only; `py` on Windows,
`python3` elsewhere). It runs the static vectors in supported categories plus
deterministic randomized tests validated against an independent high-precision
`decimal` reference implementation, and writes a structured report to
`benchmarks/results/correctness.json`.

```powershell
py tests/engine.py                    # all languages, 50 random cases
py tests/engine.py --lang python      # one language (repeatable)
py tests/engine.py --random 200 --seed 20261229
py tests/engine.py --no-gallery --no-report
py tools/run_tests.py                 # compatibility wrapper
```

Statuses: `passed`, `failed`, `unavailable` (missing toolchain/build failure),
`not_implemented`. Compilation alone is never enough — every implementation
must execute and pass its correctness tests.

## Benchmarks

The centralized benchmark engine discovers implementations from the registry /
manifests, builds them, verifies outputs against the reference, and measures
cold startup, warm single-expression end-to-end latency, batch throughput,
percentiles (p50/p95/p99), build time, peak memory, artifact/source size, LOC,
accuracy, coverage and test pass rate. Raw samples are stored alongside
aggregates; unavailable metrics are explicit statuses, never zero. In-process
computation and parsing latency are marked unavailable for CLI implementations
because they cannot be separated from process overhead.

```powershell
py benchmarks/runner/bench.py --mode dev --quick
py benchmarks/runner/bench.py --lang python --mode dev
py benchmarks/runner/report.py
py scripts/update_progress.py
```

See [`benchmarks/README.md`](benchmarks/README.md) for the latest generated
tables and [`docs/BENCHMARK_METHODOLOGY.md`](docs/BENCHMARK_METHODOLOGY.md) for
methodology. Dev measurements are indicative; official rankings require
controlled hardware and `--mode official`.

## Adding a new language

1. Create `implementations/<slug>/` and implement the calculator there (no
   delegation to another language or shared engine).
2. Add `implementations/<slug>/meta.json` following
   [`spec/manifest.schema.json`](spec/manifest.schema.json) (see
   [`docs/MANIFEST.md`](docs/MANIFEST.md) and `spec/SPEC.md` for the full
   schema). Existing `meta.json` files are the reference examples.
3. Run `py scripts/validate_manifests.py` and
   `py tests/engine.py --lang <slug>`; then register the language in
   `registry/languages.json` (see [`registry/POLICY.md`](registry/POLICY.md)).
4. Run `py scripts/update_progress.py` to refresh progress tracking.

## Web playground

`website/` is a static site with no build step and no dependencies. Open
`website/index.html` directly or serve the folder with any static host.

- **Left:** engineering calculator UI — display, expression input, keypad,
  DEG/RAD toggle, engineering-notation toggle, `ans`, and history.
- **Right:** the real source code of the selected language's implementation
  (not a reimplementation) plus a live output log showing each expression sent
  and the raw result returned by that language's code.
- **Execution adapters (`website/runner.js`):** `piston` (public instance
  currently whitelist-only; point `pistonBase` at a self-hosted Piston),
  `tio` (live fallback), `local` (future own server: `POST <apiBase>/run`),
  `browser` (WASM/Pyodide where available). No shared JS fallback pretends to
  run another language.
- **Security:** the public playground and benchmark execution are kept
  separate; do not expose an unrestricted public execution API. See
  [`docs/SECURITY.md`](docs/SECURITY.md) and [`runtimes/`](runtimes/README.md).

## More documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Architectural decisions](docs/DECISIONS.md)
- [Benchmark methodology](docs/BENCHMARK_METHODOLOGY.md)
- [Manifest reference](docs/MANIFEST.md)
- [Limitations](docs/LIMITATIONS.md)
- [Security & runtime isolation](docs/SECURITY.md)
- [Future AI benchmark compatibility](docs/AI_BENCHMARK.md)
