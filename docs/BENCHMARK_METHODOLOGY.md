# Benchmark Methodology

This document describes how Polycalc measures implementations and how to read
the results. The implementation lives in `benchmarks/runner/bench.py`, with
reporting in `benchmarks/runner/report.py` and reference values in
`benchmarks/runner/reference.py`.

## Goals

- Comparable, reproducible measurements across languages.
- Raw samples preserved alongside aggregates so results can be audited.
- Explicit statuses instead of invented numbers.
- Clear separation between developer measurements and official records.

## Workloads

- Versioned under `benchmarks/workloads/v1/`; the version is recorded with
  every result. Changing a workload requires a new version.
- Workloads are deterministic: expressions are generated from fixed definitions
  and a fixed seed, so every language receives the same inputs in the same
  order.
- Workloads are derived from the v1 spec subset (arithmetic, functions, trig,
  etc.) and avoid undefined edge cases such as `tan(90°)`.

## Correctness verification during benchmarks

Before timing, the engine verifies outputs against expected values from the
independent high-precision reference (`benchmarks/runner/reference.py`) with
the spec tolerance (`1e-9`, relative/absolute as defined in `spec/SPEC.md`).
A language that returns wrong answers is marked `failed` for accuracy rather
than having fast-but-wrong numbers ranked as valid. Accuracy and coverage are
recorded alongside timings.

## Metrics

- **Cold startup**: first invocation of a fresh process, including interpreter
  or runtime startup. Reported per-sample and aggregated.
- **Warm single-expression end-to-end**: spawning the implementation with a
  single expression (or stdin session) after warm-up, measuring wall-clock time
  from spawn to exit.
- **Batch throughput**: one process evaluates a batch of expressions via the
  stdin protocol; throughput is expressions per second, amortizing startup.
- **Build time**: wall-clock time around the manifest `build` command, when
  present. `null`/not applicable for interpreted languages.
- **Memory**: peak RSS sampled with `psutil` while the process runs. Polling
  cannot catch peaks between samples, so values are lower bounds; metrics are
  `unavailable` when they cannot be sampled reliably (see
  `docs/LIMITATIONS.md`).
- **Artifact and source metrics**: built artifact size (where applicable),
  source file bytes and lines of code.
- **Accuracy/coverage**: pass rate over verified cases and supported category
  coverage from correctness data.

In-process parsing and computation latency cannot be isolated for CLI
implementations and is reported as `unavailable`.

## Timing and statistics

- Wall-clock timing uses a monotonic high-resolution clock.
- Each metric records raw samples and aggregates (count, min, median, mean,
  p95/p99 as produced by the engine). Percentiles are computed from the raw
  samples; with small dev sample counts percentiles are coarse and should be
  read as indicative.
- Warm-up runs are discarded before timed samples.
- Timed execution includes process spawn and I/O; that is the point of
  end-to-end measurement, and it means interpreter startup dominates
  single-expression numbers for slow-starting runtimes.

## Execution environment and hygiene

- Each subprocess runs with a timeout from `runtimes/policy.json`
  (build 120 s, test 20 s, benchmark 20 s) and an output cap
  (`max_output_bytes`, 1 MiB).
- Environment variables are sanitized using the allowlist/denylist in
  `runtimes/policy.json`: only allowlisted variables are passed through, and
  anything matching secret patterns (`*TOKEN*`, `*KEY*`, `*SECRET*`,
  `*PASSWORD*`, `GITHUB_TOKEN`, `AWS_*`, etc.) is dropped.
- Working directory is the language's implementation directory (or a
  temporary directory where the engine requires isolation); no network access
  is intended by policy, but OS-level network isolation is not enforced on
  Windows by default (see `docs/SECURITY.md`).
- Results record environment metadata (OS, architecture, Python version,
  toolchain versions where available, timestamp, workload version, mode,
  sample counts). Hardware identification is limited to what the machine
  reports; shared runners may hide or vary hardware.
- Timeouts produce status `timed_out` with no fabricated timing value.
- Failed runs produce `failed`; missing implementations produce
  `not_implemented`; inapplicable metrics produce `unsupported` or
  `unavailable`.

## Statuses

Every metric/result uses one of: `passed`, `failed`, `unsupported`,
`unavailable`, `timed_out`, `not_implemented`. Aggregates must never silently
drop non-passed statuses; reports show them explicitly.

## Modes and sample counts

- **dev** (default for local work and CI smoke): small sample counts, intended
  for correctness/regression feedback. Clearly labeled dev and excluded from
  official rankings.
- **official**: larger, fixed sample counts on a dedicated, quiet machine with
  documented environment metadata. Only official-mode runs on approved
  environments may be called official records.
- `--quick` reduces samples further for fast smoke checks.

## CI numbers

GitHub Actions shared runners vary in CPU, load, and virtualization. CI
benchmarks are smoke tests that answer "did it run and pass?"; their timings
are indicative only and must not be compared as official rankings.

## Reproducing

```powershell
# Validate manifests
py scripts/validate_manifests.py

# Correctness for one language / all languages
py tests/engine.py --lang python
py tests/engine.py --all

# Dev benchmark for one language / all languages
py benchmarks/runner/bench.py --lang python --mode dev
py benchmarks/runner/bench.py --all --mode dev

# Quick smoke
py benchmarks/runner/bench.py --lang python --mode dev --quick

# Regenerate reports and registry
py benchmarks/runner/report.py
py scripts/update_progress.py
```

Results are written under `benchmarks/results/` (JSON and CSV), with the
latest summary at `benchmarks/results/latest.json` and correctness at
`benchmarks/results/correctness.json`. Do not edit generated files by hand.
