#!/usr/bin/env python3
"""Centralized Polycalc benchmark engine (stdlib + psutil).

Measures every implementation discovered under ``implementations/*/meta.json``
with the same deterministic workloads (``benchmarks/workloads/v1``), verifies
outputs against the high-precision reference, and writes raw JSON + flat CSV.

Measurement naming (important):
  * ``cold_startup_ms``  - first process launch + evaluation of "2 + 3 * 4"
    after the build step (one sample). OS caches are not forcibly flushed.
  * ``warm_e2e_ms``      - subsequent separate process launches + evaluation of
    "2 + 3 * 4" (``--samples`` samples, default: quick 3 / dev 5 / official 7).
  * Neither single-expression metric is pure computation: both include process
    spawn, runtime startup and I/O.
  * ``batch_throughput_expr_per_sec`` - ONE process evaluating a whole workload
    through the stdin protocol; includes startup and I/O.
  * In-process parsing/computation latency is NOT separately measurable across
    the CLI process boundary and is reported as ``unavailable``.

Working-directory / environment policy:
  * Subprocesses run in the implementation directory (no temp copy) with a
    sanitized environment: run commands get only the ``runtimes/policy.json``
    allowlist; build commands additionally get a small set of non-secret
    Windows OS/toolchain variables required by MSVC/dotnet/rustc. Denylisted
    secret patterns always win. No OS-level filesystem/network sandbox is
    applied; see docs/SECURITY.md and docs/LIMITATIONS.md.
"""
from __future__ import annotations

import argparse
import csv
import fnmatch
import json
import math
import os
import platform
import shutil
import statistics
import subprocess
import sys
import threading
import time
from datetime import datetime, timezone
from pathlib import Path

try:
    import psutil  # type: ignore
except ImportError:  # pragma: no cover - psutil is expected to be installed
    psutil = None

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

ENGINE_VERSION = "1.0.0"
SCHEMA_VERSION = "1.0.0"
WORKLOAD_VERSION = "workloads.v1"
TOLERANCE = 1e-9
SINGLE_EXPR = "2 + 3 * 4"
SINGLE_EXPECTED = 14.0

WORKLOAD_DIR = ROOT / "benchmarks" / "workloads" / "v1"
RESULTS_DIR = ROOT / "benchmarks" / "results"
RAW_DIR = RESULTS_DIR / "raw"
LATEST_JSON = RESULTS_DIR / "latest.json"
LATEST_CSV = RESULTS_DIR / "latest.csv"
CORRECTNESS_JSON = RESULTS_DIR / "correctness.json"
REPORT_PY = ROOT / "benchmarks" / "runner" / "report.py"
POLICY_PATH = ROOT / "runtimes" / "policy.json"
IMPLEMENTATIONS_DIR = ROOT / "implementations"

CATEGORIES = [
    "arithmetic",
    "precedence",
    "implicit",
    "postfix",
    "functions",
    "trigonometry",
    "constants",
    "errors",
    "ans",
]

DEFAULT_WORKLOADS = [
    "single",
    "mixed_100",
    "mixed_1000",
    "trig_100",
    "nested_100",
    "precision_50",
    "errors_50",
]
QUICK_WORKLOADS = [
    "single",
    "mixed_100",
    "trig_100",
    "nested_100",
    "precision_50",
    "errors_50",
]

DEFAULT_POLICY = {
    "timeouts": {"build_seconds": 120, "test_seconds": 20, "benchmark_seconds": 20},
    "max_output_bytes": 1048576,
    "env_allowlist": [
        "SystemRoot", "PATH", "TEMP", "TMP", "HOME", "USERPROFILE", "LANG", "LC_ALL",
        "DOTNET_CLI_TELEMETRY_OPTOUT", "DOTNET_NOLOGO",
    ],
    "env_denylist": [
        "GITHUB_TOKEN", "GH_TOKEN", "*KEY*", "*SECRET*", "*TOKEN*", "*PASSWORD*",
        "AWS_*", "AZURE_*",
    ],
}

# Non-secret OS/toolchain variables needed by MSVC/dotnet/rustc builds on
# Windows. Only added to the build environment; never include secrets.
ESSENTIAL_BUILD_ENV = [
    "APPDATA", "LOCALAPPDATA", "HOMEDRIVE", "HOMEPATH", "ProgramFiles",
    "ProgramFiles(x86)", "ProgramData", "ComSpec", "PATHEXT", "SystemDrive",
    "windir", "NUMBER_OF_PROCESSORS", "PROCESSOR_ARCHITECTURE", "USERNAME", "OS",
]

CSV_COLUMNS = [
    "language", "slug", "metric", "workload", "status", "value", "unit",
    "p50", "p95", "p99", "samples_n", "notes",
]


# ---------------------------------------------------------------------------
# Small utilities
# ---------------------------------------------------------------------------

def _rel(path: Path | str) -> str:
    try:
        return str(Path(path).resolve().relative_to(ROOT)).replace("\\", "/")
    except Exception:
        return str(path)


def _round6(value):
    if value is None:
        return None
    return round(float(value), 6)


def percentile(sorted_values: list[float], p: float) -> float | None:
    """Percentile with linear interpolation between closest ranks."""
    n = len(sorted_values)
    if n == 0:
        return None
    if n == 1:
        return float(sorted_values[0])
    rank = (n - 1) * (p / 100.0)
    lo = int(math.floor(rank))
    hi = int(math.ceil(rank))
    if lo == hi:
        return float(sorted_values[lo])
    frac = rank - lo
    return float(sorted_values[lo] + (sorted_values[hi] - sorted_values[lo]) * frac)


def compute_stats(samples: list) -> dict | None:
    vals = [float(x) for x in samples]
    n = len(vals)
    if n == 0:
        return None
    ordered = sorted(vals)
    stdev = statistics.stdev(vals) if n >= 2 else 0.0
    return {
        "n": n,
        "mean": _round6(statistics.fmean(vals)),
        "median": _round6(percentile(ordered, 50)),
        "min": _round6(ordered[0]),
        "max": _round6(ordered[-1]),
        "stdev": _round6(stdev),
        "p50": _round6(percentile(ordered, 50)),
        "p95": _round6(percentile(ordered, 95)),
        "p99": _round6(percentile(ordered, 99)),
    }


def _rounded_samples(samples: list) -> list:
    out = []
    for x in samples:
        if isinstance(x, float):
            out.append(_round6(x))
        else:
            out.append(x)
    return out


def metric_problem(status: str, reason: str, unit: str | None = None,
                   samples: list | None = None) -> dict:
    m: dict = {"status": status, "value": None, "reason": reason}
    if unit:
        m["unit"] = unit
    if samples:
        m["samples"] = _rounded_samples(samples)
        st = compute_stats(samples)
        if st:
            m["stats"] = st
    return m


def metric_unavailable(reason: str, unit: str | None = None) -> dict:
    return metric_problem("unavailable", reason, unit)


def metric_unsupported(reason: str, unit: str | None = None) -> dict:
    return metric_problem("unsupported", reason, unit)


def metric_failed(reason: str, unit: str | None = None, samples: list | None = None) -> dict:
    return metric_problem("failed", reason, unit, samples)


def metric_timed_out(reason: str, unit: str | None = None, samples: list | None = None) -> dict:
    return metric_problem("timed_out", reason, unit, samples)


def metric_ok(samples: list, unit: str, aggregate: str = "p50",
              value=None, notes: str | None = None, **extra) -> dict:
    st = compute_stats(samples)
    if value is None and st is not None:
        if aggregate == "max":
            value = st["max"]
        elif aggregate == "min":
            value = st["min"]
        elif aggregate == "mean":
            value = st["mean"]
        else:
            value = st["p50"]
    m: dict = {
        "status": "passed",
        "value": value,
        "unit": unit,
        "aggregate": aggregate,
        "samples": _rounded_samples(samples),
        "stats": st,
    }
    if notes:
        m["notes"] = notes
    m.update(extra)
    return m


# ---------------------------------------------------------------------------
# Policy, environment and command discovery
# ---------------------------------------------------------------------------

def load_policy() -> dict:
    policy = dict(DEFAULT_POLICY)
    try:
        raw = json.loads(POLICY_PATH.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            policy.update(raw)
    except Exception:
        pass
    return policy


def _denied(name: str, patterns: list) -> bool:
    low = name.lower()
    return any(fnmatch.fnmatch(low, str(p).lower()) for p in patterns)


def build_env(policy: dict, purpose: str) -> tuple[dict[str, str], list[str]]:
    """Build a sanitized environment.

    ``purpose`` is "run" (strict policy allowlist) or "build" (allowlist plus
    ESSENTIAL_BUILD_ENV). Denylisted patterns always win.
    """
    allow = {str(x).lower() for x in policy.get("env_allowlist", [])}
    if purpose == "build":
        allow.update(x.lower() for x in ESSENTIAL_BUILD_ENV)
    deny = policy.get("env_denylist", [])
    env: dict[str, str] = {}
    stripped: list[str] = []
    for key, value in os.environ.items():
        if _denied(key, deny):
            stripped.append(key)
            continue
        if key.lower() in allow:
            env[key] = value
    env["DOTNET_CLI_TELEMETRY_OPTOUT"] = "1"
    env["DOTNET_NOLOGO"] = "1"
    return env, sorted(set(stripped))


def _alts(value) -> list[list]:
    if not value:
        return []
    if isinstance(value, list) and value and isinstance(value[0], str):
        return [list(value)]
    if isinstance(value, list):
        return [list(a) for a in value if a]
    return []


def is_available(argv: list, cwd: Path) -> bool:
    if not argv:
        return False
    first = str(argv[0])
    if "/" in first or "\\" in first or first.lower().endswith((".exe", ".bat", ".cmd")):
        candidate = Path(first)
        if not candidate.is_absolute():
            candidate = cwd / candidate
        return candidate.exists()
    return shutil.which(first) is not None


def resolve_command(argv: list, cwd: Path) -> list[str]:
    first = str(argv[0])
    if "/" in first or "\\" in first or first.lower().endswith((".exe", ".bat", ".cmd")):
        candidate = Path(first)
        if not candidate.is_absolute():
            candidate = cwd / candidate
        if candidate.exists():
            return [str(candidate)] + [str(x) for x in argv[1:]]
    return [str(x) for x in argv]


def pick_command(alternatives, cwd: Path) -> list[str] | None:
    for alt in _alts(alternatives):
        if is_available(alt, cwd):
            return resolve_command(alt, cwd)
    return None


def cmd_display(argv: list | None) -> str | None:
    if argv is None:
        return None
    try:
        return subprocess.list2cmdline([str(x) for x in argv])
    except Exception:
        return " ".join(str(x) for x in argv)


# ---------------------------------------------------------------------------
# Subprocess runner: timeout, output cap, psutil memory sampling
# ---------------------------------------------------------------------------

def _sample_tree_rss(root) -> int | None:
    if psutil is None or root is None:
        return None
    try:
        total = int(root.memory_info().rss)
    except Exception:
        return None
    try:
        for child in root.children(recursive=True):
            try:
                total += int(child.memory_info().rss)
            except Exception:
                pass
    except Exception:
        pass
    return total


def _kill_tree(proc: subprocess.Popen, root_proc=None) -> None:
    if psutil is not None:
        try:
            root = root_proc or psutil.Process(proc.pid)
            for child in root.children(recursive=True):
                try:
                    child.kill()
                except Exception:
                    pass
        except Exception:
            pass
    try:
        proc.kill()
    except Exception:
        pass


def run_process(argv: list[str], cwd: Path, env: dict[str, str],
                input_text: str | None = None, timeout: float = 20.0,
                max_output_bytes: int = 1048576, measure_memory: bool = False,
                poll_interval: float = 0.005) -> dict:
    """Run one subprocess with a wall-clock timer, output cap and RSS sampler."""
    result = {
        "returncode": None,
        "stdout": "",
        "stderr": "",
        "duration_ms": 0.0,
        "duration_seconds": 0.0,
        "timed_out": False,
        "launch_error": None,
        "stdout_truncated": False,
        "stderr_truncated": False,
        "peak_rss_bytes": None,
        "memory_polls": 0,
    }
    out_buf = bytearray()
    err_buf = bytearray()
    counts = {"out": 0, "err": 0}
    threads: list[threading.Thread] = []

    start = time.perf_counter()
    try:
        proc = subprocess.Popen(
            [str(x) for x in argv],
            cwd=str(cwd),
            env=env,
            stdin=subprocess.PIPE if input_text is not None else subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
    except OSError as exc:
        elapsed = time.perf_counter() - start
        result["launch_error"] = f"{type(exc).__name__}: {exc}"
        result["duration_seconds"] = elapsed
        result["duration_ms"] = elapsed * 1000.0
        return result

    def reader(stream, buf: bytearray, key: str) -> None:
        try:
            while True:
                chunk = stream.read(4096)
                if not chunk:
                    break
                counts[key] += len(chunk)
                if len(buf) < max_output_bytes:
                    buf.extend(chunk[: max_output_bytes - len(buf)])
        except Exception:
            pass
        finally:
            try:
                stream.close()
            except Exception:
                pass

    def writer(stream, data: bytes) -> None:
        try:
            stream.write(data)
            stream.flush()
        except Exception:
            pass
        finally:
            try:
                stream.close()
            except Exception:
                pass

    t_out = threading.Thread(target=reader, args=(proc.stdout, out_buf, "out"), daemon=True)
    t_err = threading.Thread(target=reader, args=(proc.stderr, err_buf, "err"), daemon=True)
    t_out.start()
    t_err.start()
    threads.extend([t_out, t_err])
    if input_text is not None:
        t_in = threading.Thread(target=writer, args=(proc.stdin, input_text.encode("utf-8")), daemon=True)
        t_in.start()
        threads.append(t_in)

    peak_holder = {"peak": None, "polls": 0}
    stop_event = threading.Event()

    def sampler(root_pid: int) -> None:
        root = None
        if psutil is not None:
            try:
                root = psutil.Process(root_pid)
            except Exception:
                root = None
        while not stop_event.is_set():
            rss = _sample_tree_rss(root)
            if rss is not None:
                peak_holder["polls"] += 1
                if peak_holder["peak"] is None or rss > peak_holder["peak"]:
                    peak_holder["peak"] = rss
            stop_event.wait(poll_interval)

    sampler_thread = None
    if measure_memory and psutil is not None:
        sampler_thread = threading.Thread(target=sampler, args=(proc.pid,), daemon=True)
        sampler_thread.start()

    timed_out = False
    try:
        returncode = proc.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        timed_out = True
        root_proc = None
        if psutil is not None:
            try:
                root_proc = psutil.Process(proc.pid)
            except Exception:
                root_proc = None
        _kill_tree(proc, root_proc)
        try:
            returncode = proc.wait(timeout=5)
        except Exception:
            returncode = proc.poll()
    end = time.perf_counter()
    stop_event.set()
    if sampler_thread is not None:
        sampler_thread.join(timeout=2)
    for t in threads:
        t.join(timeout=5)

    elapsed = end - start
    result["returncode"] = returncode
    result["timed_out"] = timed_out
    result["duration_seconds"] = elapsed
    result["duration_ms"] = elapsed * 1000.0
    result["stdout"] = bytes(out_buf).decode("utf-8", errors="replace")
    result["stderr"] = bytes(err_buf).decode("utf-8", errors="replace")
    result["stdout_truncated"] = counts["out"] > max_output_bytes
    result["stderr_truncated"] = counts["err"] > max_output_bytes
    result["peak_rss_bytes"] = peak_holder["peak"]
    result["memory_polls"] = peak_holder["polls"]
    return result


# ---------------------------------------------------------------------------
# Metadata helpers
# ---------------------------------------------------------------------------

def read_git_commit(root: Path = ROOT) -> str | None:
    """Read the current commit from .git files without invoking git."""
    git = root / ".git"
    try:
        if git.is_dir():
            head = (git / "HEAD").read_text(encoding="utf-8").strip()
            if not head.startswith("ref:"):
                return head or None
            ref = head.split(":", 1)[1].strip()
            ref_file = git / ref
            if ref_file.is_file():
                return ref_file.read_text(encoding="utf-8").strip() or None
            packed = git / "packed-refs"
            if packed.is_file():
                for line in packed.read_text(encoding="utf-8").splitlines():
                    if line and not line.startswith("#") and line.endswith(" " + ref):
                        return line.split()[0]
            return None
        if git.is_file():
            text = git.read_text(encoding="utf-8").strip()
            if text.startswith("gitdir:"):
                gitdir = Path(text.split(":", 1)[1].strip())
                if not gitdir.is_absolute():
                    gitdir = (root / gitdir).resolve()
                head = (gitdir / "HEAD").read_text(encoding="utf-8").strip()
                if head.startswith("ref:"):
                    ref = head.split(":", 1)[1].strip()
                    candidates = [gitdir / ref, gitdir.parent / ref]
                    for cand in candidates:
                        if cand.is_file():
                            return cand.read_text(encoding="utf-8").strip() or None
                    common = gitdir / "commondir"
                    if common.is_file():
                        base = (gitdir / common.read_text(encoding="utf-8").strip()).resolve()
                        ref_file = base / ref
                        if ref_file.is_file():
                            return ref_file.read_text(encoding="utf-8").strip() or None
                    return None
                return head or None
    except Exception:
        return None
    return None


def hardware_info() -> dict:
    vm = None
    cpu_freq = None
    if psutil is not None:
        try:
            vm = psutil.virtual_memory()
        except Exception:
            vm = None
        try:
            freq = psutil.cpu_freq()
            cpu_freq = round(float(freq.max), 1) if freq and freq.max else None
        except Exception:
            cpu_freq = None
    return {
        "platform": platform.platform(),
        "system": platform.system(),
        "os_version": platform.version(),
        "release": platform.release(),
        "machine": platform.machine(),
        "processor": platform.processor() or None,
        "cpu_count": os.cpu_count(),
        "cpu_count_physical": psutil.cpu_count(logical=False) if psutil is not None else None,
        "cpu_freq_max_mhz": cpu_freq,
        "total_ram_gb": round(vm.total / (1024 ** 3), 2) if vm is not None else None,
    }


def _correctness_entry(data, slug: str) -> dict | None:
    if not isinstance(data, dict):
        return None
    langs = data.get("languages")
    if isinstance(langs, dict):
        entry = langs.get(slug)
        if isinstance(entry, dict):
            return entry
    if isinstance(langs, list):
        for entry in langs:
            if isinstance(entry, dict) and entry.get("slug") == slug:
                return entry
    return None


def load_correctness_report(path: Path = CORRECTNESS_JSON) -> tuple[dict | None, str | None]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data, None
    except FileNotFoundError:
        return None, f"correctness report not found at {_rel(path)}"
    except Exception as exc:
        return None, f"could not read correctness report: {exc}"


def extract_correctness_metrics(data, load_err: str | None, slug: str) -> dict:
    source_name = "benchmarks/results/correctness.json"
    if data is None:
        reason = load_err or "correctness report unavailable"
        return {
            "accuracy": metric_unavailable(reason, "ratio"),
            "test_pass_rate": metric_unavailable(reason, "ratio"),
            "source": None,
        }
    entry = _correctness_entry(data, slug)
    if entry is None:
        reason = f"language {slug!r} not present in {source_name}"
        return {
            "accuracy": metric_unavailable(reason, "ratio"),
            "test_pass_rate": metric_unavailable(reason, "ratio"),
            "source": None,
        }
    passed = entry.get("passed")
    failed = entry.get("failed")
    skipped = entry.get("skipped")
    timeouts = entry.get("timeouts")
    total = entry.get("tests_total")
    rate = None
    for key in ("pass_rate", "accuracy", "test_pass_rate"):
        if isinstance(entry.get(key), (int, float)) and not isinstance(entry.get(key), bool):
            rate = float(entry[key])
            break
    summary = entry.get("summary")
    if rate is None and isinstance(summary, dict):
        for key in ("pass_rate", "accuracy", "test_pass_rate"):
            if isinstance(summary.get(key), (int, float)) and not isinstance(summary.get(key), bool):
                rate = float(summary[key])
                break
        if rate is None and isinstance(summary.get("passed"), (int, float)):
            denom = (summary.get("passed", 0) + summary.get("failed", 0)
                     + summary.get("timeouts", 0))
            if denom > 0:
                rate = float(summary["passed"]) / denom
    if rate is None and isinstance(passed, (int, float)) and not isinstance(passed, bool):
        denom = float(passed) + float(failed or 0) + float(timeouts or 0)
        if denom > 0:
            rate = float(passed) / denom
        elif isinstance(total, (int, float)) and total > 0:
            rate = float(passed) / float(total)
    if rate is None:
        reason = f"correctness entry for {slug!r} has no pass-rate data"
        return {
            "accuracy": metric_unavailable(reason, "ratio"),
            "test_pass_rate": metric_unavailable(reason, "ratio"),
            "source": entry,
        }
    rate = max(0.0, min(1.0, rate))
    extra = {
        "source": source_name,
        "correctness_status": entry.get("status"),
        "tests_passed": passed,
        "tests_failed": failed,
        "tests_skipped": skipped,
        "tests_timeouts": timeouts,
        "tests_total": total,
    }
    total_display = total if total is not None else "?"
    accuracy = metric_ok(
        [rate], "ratio", aggregate="value", value=_round6(rate),
        notes=f"accuracy from correctness report pass rate ({passed}/{total_display} tests passed)",
        **extra,
    )
    test_pass_rate = metric_ok(
        [rate], "ratio", aggregate="value", value=_round6(rate),
        notes=f"{passed}/{total_display} shared tests passed (correctness report); "
              f"skipped={skipped}, timeouts={timeouts}",
        **extra,
    )
    return {"accuracy": accuracy, "test_pass_rate": test_pass_rate, "source": entry}


# ---------------------------------------------------------------------------
# Static metrics: source, LOC, feature coverage, artifact
# ---------------------------------------------------------------------------

_COMMENT_LINE_LANGS = {".c", ".cpp", ".cc", ".cxx", ".h", ".hpp", ".rs", ".java",
                       ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".cs", ".go",
                       ".kt", ".swift"}


def _is_comment_line(stripped: str, ext: str) -> bool:
    if ext in (".py", ".ps1", ".psm1", ".psd1", ".sh", ".rb"):
        return stripped.startswith("#") or stripped.startswith("<#")
    if ext in _COMMENT_LINE_LANGS:
        return (stripped.startswith("//") or stripped.startswith("/*")
                or stripped.startswith("*") or stripped.startswith("*/"))
    if ext in (".cmd", ".bat"):
        low = stripped.lower()
        return low.startswith("rem ") or low.startswith("::")
    return stripped.startswith("#") or stripped.startswith("//")


def source_metrics(meta: dict, lang_dir: Path) -> tuple[dict, dict, dict]:
    names = meta.get("source_files")
    if not isinstance(names, list) or not names:
        src = meta.get("source")
        names = [src] if isinstance(src, str) and src else []
    files = []
    total_bytes = 0
    total_loc = 0
    for name in names:
        if not isinstance(name, str) or not name:
            continue
        path = Path(name)
        if not path.is_absolute():
            path = lang_dir / path
        if not path.is_file():
            continue
        try:
            text = path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        ext = path.suffix.lower()
        loc = 0
        for line in text.splitlines():
            stripped = line.strip()
            if not stripped:
                continue
            if _is_comment_line(stripped, ext):
                continue
            loc += 1
        size = path.stat().st_size
        files.append({"path": name.replace("\\", "/"), "bytes": size, "loc": loc})
        total_bytes += size
        total_loc += loc
    if not files:
        reason = "source files not found (manifest source/source_files)"
        source_obj = {
            "status": "unavailable",
            "reason": reason,
            "files": [],
            "source_size_bytes": None,
            "loc": None,
        }
        return (source_obj,
                metric_unavailable(reason, "bytes"),
                metric_unavailable(reason, "lines"))
    source_obj = {
        "status": "passed",
        "files": files,
        "source_size_bytes": total_bytes,
        "loc": total_loc,
    }
    size_metric = metric_ok(
        [total_bytes], "bytes", aggregate="value", value=total_bytes,
        notes=f"sum of {len(files)} source/build file(s) listed in manifest: "
              + ", ".join(f["path"] for f in files),
        files=[f["path"] for f in files],
    )
    loc_metric = metric_ok(
        [total_loc], "lines", aggregate="value", value=total_loc,
        notes="non-empty, non-comment-ish lines across source files (heuristic)",
        files=[f["path"] for f in files],
    )
    return source_obj, size_metric, loc_metric


def feature_coverage_metrics(meta: dict) -> tuple[dict, dict]:
    if "supported" not in meta or not isinstance(meta.get("supported"), list):
        reason = "manifest has no supported categories"
        cov = {
            "status": "unavailable",
            "reason": reason,
            "supported": [],
            "covered": [],
            "missing": list(CATEGORIES),
            "total_categories": len(CATEGORIES),
        }
        return metric_unavailable(reason, "ratio"), cov
    supported = [str(x) for x in meta.get("supported") or []]
    covered = [c for c in CATEGORIES if c in supported]
    missing = [c for c in CATEGORIES if c not in supported]
    ratio = len(covered) / len(CATEGORIES)
    cov = {
        "status": "passed",
        "value": _round6(ratio),
        "ratio": _round6(ratio),
        "supported": supported,
        "covered": covered,
        "missing": missing,
        "total_categories": len(CATEGORIES),
    }
    if isinstance(meta.get("features"), dict):
        features = meta["features"]
        cov["features_total"] = len(features)
        cov["features_true"] = sum(1 for v in features.values() if v is True)
    if isinstance(meta.get("feature_tiers"), dict):
        tiers = meta["feature_tiers"]
        if isinstance(tiers.get("mandatory"), list):
            cov["mandatory_total"] = len(tiers["mandatory"])
        if isinstance(tiers.get("optional"), list):
            cov["optional_total"] = len(tiers["optional"])
    metric = metric_ok(
        [ratio], "ratio", aggregate="value", value=_round6(ratio),
        notes=f"{len(covered)}/{len(CATEGORIES)} spec categories supported; "
              f"missing: {', '.join(missing) if missing else 'none'}",
        supported=supported, covered=covered, missing=missing,
        total_categories=len(CATEGORIES),
    )
    return metric, cov


_ARTIFACT_EXTS = {".exe", ".dll", ".class", ".jar", ".wasm", ".so", ".dylib", ".bin"}


def detect_artifact(meta: dict, lang_dir: Path) -> dict | None:
    """Find the largest compiled artifact in the implementation directory."""
    candidates: dict[str, Path] = {}

    def add(path: Path) -> None:
        try:
            if path.is_file() and path.suffix.lower() in _ARTIFACT_EXTS:
                candidates[str(path.resolve())] = path
        except OSError:
            pass

    # Files referenced by run commands (e.g. calc.exe, out/calc.exe, out/calc.dll)
    for alt in _alts(meta.get("run")):
        for token in alt:
            text = str(token)
            low = text.lower()
            if "/" in text or "\\" in text or low.endswith(tuple(_ARTIFACT_EXTS)):
                cand = Path(text)
                if not cand.is_absolute():
                    cand = lang_dir / cand
                add(cand)

    # Scan implementation directory; skip intermediates / caches.
    try:
        for path in lang_dir.rglob("*"):
            if not path.is_file():
                continue
            rel_parts = {p.lower() for p in path.relative_to(lang_dir).parts[:-1]}
            if rel_parts & {"obj", "node_modules", "__pycache__", ".git", "bin"}:
                continue
            if path.suffix.lower() in _ARTIFACT_EXTS:
                add(path)
    except OSError:
        pass

    if not candidates:
        return None
    items = sorted(candidates.values(), key=lambda p: (-p.stat().st_size, str(p)))
    primary = items[0]
    related = []
    for path in items[:20]:
        try:
            related.append({
                "path": str(path.relative_to(lang_dir)).replace("\\", "/"),
                "bytes": path.stat().st_size,
            })
        except OSError:
            continue
    return {
        "path": str(primary.relative_to(lang_dir)).replace("\\", "/"),
        "bytes": primary.stat().st_size,
        "candidates": related,
        "candidates_total": len(items),
    }


def artifact_metric(meta: dict, lang_dir: Path, build_ok: bool,
                    not_implemented: bool) -> dict:
    if not_implemented:
        return metric_unavailable("not implemented (manifest status is todo)", "bytes")
    if not build_ok:
        return metric_unavailable("artifact not measured because the build did not succeed", "bytes")
    found = detect_artifact(meta, lang_dir)
    if found is None:
        return metric_unavailable(
            "no compiled artifact found (interpreted implementation or build produced no artifact)",
            "bytes",
        )
    return metric_ok(
        [found["bytes"]], "bytes", aggregate="value", value=found["bytes"],
        notes=f"largest compiled artifact: {found['path']} "
              f"({found['candidates_total']} candidate artifact file(s); "
              "excludes obj/ intermediates and debug symbols)",
        artifact=found["path"],
        candidates=found["candidates"],
    )


# ---------------------------------------------------------------------------
# Workloads and verification
# ---------------------------------------------------------------------------

def discover_workload_ids() -> list[str]:
    manifest_path = WORKLOAD_DIR / "manifest.json"
    ids: list[str] = []
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        for item in manifest.get("files", []):
            if not isinstance(item, dict):
                continue
            wid = item.get("workload_id")
            rel = item.get("path") or f"{wid}.json"
            if wid and (WORKLOAD_DIR / rel).is_file():
                ids.append(str(wid))
    except Exception:
        ids = []
    if not ids:
        ids = sorted(p.stem for p in WORKLOAD_DIR.glob("*.json") if p.stem != "manifest")
    return ids


def load_workload(wid: str) -> dict:
    path = WORKLOAD_DIR / f"{wid}.json"
    if not path.is_file():
        raise FileNotFoundError(f"workload {wid!r} not found at {_rel(path)}")
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("cases"), list):
        raise ValueError(f"workload {wid!r} has invalid structure")
    cases = data["cases"]
    if data.get("count") != len(cases):
        raise ValueError(f"workload {wid!r} count does not match cases length")
    for case in cases:
        if not isinstance(case, dict):
            raise ValueError(f"workload {wid!r} has a non-object case")
        expr = case.get("expr")
        if (not isinstance(expr, str) or not expr or "\n" in expr or "\r" in expr
                or expr.startswith("#")):
            raise ValueError(f"workload {wid!r} has unsupported expression {expr!r}")
        if "error" not in case and "expected" not in case:
            raise ValueError(f"workload {wid!r} case lacks expected/error: {case!r}")
    return data


def _fmt_num(value) -> str:
    if isinstance(value, bool):
        return str(value)
    if isinstance(value, int):
        return str(value)
    if isinstance(value, float):
        if value.is_integer() and abs(value) < 1e16:
            return str(int(value))
        return repr(value)
    return str(value)


def build_stdin_payload(workload: dict) -> str:
    lines: list[str] = []
    current_mode = "rad"
    for case in workload["cases"]:
        mode = str(case.get("mode") or "rad").lower()
        if mode not in ("rad", "deg"):
            raise ValueError(f"invalid mode {mode!r} in workload {workload.get('workload_id')!r}")
        if mode != current_mode:
            lines.append("#deg" if mode == "deg" else "#rad")
            current_mode = mode
        if case.get("ans") is not None:
            lines.append(f"#ans {_fmt_num(case['ans'])}")
        lines.append(case["expr"])
    return "\n".join(lines) + "\n"


def _num_close(actual: float, expected: float) -> bool:
    if not math.isfinite(actual):
        return False
    return abs(actual - expected) <= TOLERANCE * max(1.0, abs(expected))


def verify_single_result(res: dict, expected: float = SINGLE_EXPECTED) -> tuple[bool, str, str]:
    if res["timed_out"]:
        return False, "timed_out", f"timed out after {res['duration_seconds']:.2f}s"
    if res["launch_error"]:
        return False, "failed", f"launch error: {res['launch_error']}"
    if res["returncode"] != 0:
        detail = (res["stderr"] or "").strip()[:200]
        return False, "failed", f"exit code {res['returncode']}" + (f"; stderr={detail!r}" if detail else "")
    lines = res["stdout"].splitlines()
    if not lines:
        return False, "failed", "empty stdout"
    try:
        actual = float(lines[0].strip())
    except ValueError:
        return False, "failed", f"not a number: {lines[0]!r}"
    if not math.isfinite(actual) or not _num_close(actual, expected):
        return False, "failed", f"expected {expected}, got {actual!r}"
    return True, "passed", ""


def verify_batch(workload: dict, res: dict, max_mismatches: int = 5) -> dict:
    cases = workload["cases"]
    total = len(cases)
    lines = res["stdout"].splitlines()
    mismatches: list[dict] = []
    mismatches_total = 0
    verified = 0

    def add_mismatch(case_id, expr, expected, actual, reason) -> None:
        nonlocal mismatches_total
        mismatches_total += 1
        if len(mismatches) < max_mismatches:
            mismatches.append({
                "case_id": case_id,
                "expr": expr,
                "expected": expected,
                "actual": actual,
                "reason": reason,
            })

    for i, case in enumerate(cases):
        cid = case.get("id", f"#{i + 1}")
        expr = case.get("expr", "")
        if i >= len(lines):
            expected = (f"Error: {case['error']}" if "error" in case
                        else case.get("expected"))
            add_mismatch(cid, expr, expected, None, "missing output line")
            continue
        raw = lines[i].strip()
        if "error" in case:
            expected = f"Error: {case['error']}"
            if raw == expected:
                verified += 1
            else:
                add_mismatch(cid, expr, expected, raw[:200], "error mismatch")
        else:
            expected = float(case["expected"])
            try:
                actual = float(raw)
            except (ValueError, TypeError):
                add_mismatch(cid, expr, expected, raw[:200], "not a number")
                continue
            if _num_close(actual, expected):
                verified += 1
            else:
                reason = "non-finite result" if not math.isfinite(actual) else "value mismatch"
                add_mismatch(cid, expr, expected, actual, reason)

    if len(lines) > total:
        add_mismatch("_extra_lines", "", total, len(lines),
                     f"{len(lines) - total} extra output line(s)")
    exit_code = res["returncode"]
    if exit_code != 0:
        add_mismatch("_exit_code", "", 0, exit_code,
                     f"stdin mode must exit 0, got {exit_code}")
    if res["stdout_truncated"]:
        add_mismatch("_stdout_truncated", "", None, None,
                     "stdout truncated at output cap")

    pass_rate = verified / total if total else 0.0
    ok = (verified == total and exit_code == 0 and len(lines) == total
          and not res["stdout_truncated"])
    return {
        "status": "passed" if ok else "failed",
        "verified_outputs": verified,
        "total": total,
        "pass_rate": _round6(pass_rate),
        "mismatches": mismatches,
        "mismatches_total": mismatches_total,
        "exit_code": exit_code,
        "output_lines": len(lines),
        "stdout_truncated": bool(res["stdout_truncated"]),
        "stderr_preview": (res["stderr"] or "")[:300],
    }


# ---------------------------------------------------------------------------
# Per-language benchmark
# ---------------------------------------------------------------------------

def bench_language(slug: str, lang_dir: Path, meta: dict, args, policy: dict,
                   run_env: dict, build_env: dict, workloads: list[dict],
                   correctness_data, correctness_err: str | None) -> dict:
    language = meta.get("language", slug)
    implementation_version = meta.get("implementation_version") or meta.get("version")
    cap = int(policy.get("max_output_bytes", 1048576))
    timeout = float(args.timeout)
    build_timeout = float(policy.get("timeouts", {}).get("build_seconds", 120))

    source_obj, source_size_metric, loc_metric = source_metrics(meta, lang_dir)
    feature_metric, feature_cov = feature_coverage_metrics(meta)
    corr_metrics = extract_correctness_metrics(correctness_data, correctness_err, slug)

    status = "passed"
    error_message: str | None = None
    runnable = True
    build_argv: list[str] | None = None
    run_argv: list[str] | None = None
    build_command: str | None = None
    run_command: str | None = None
    build_time_metric: dict
    cold_metric: dict | None = None
    warm_metric: dict | None = None
    cold_corr: dict | None = None
    warm_corr: dict | None = None
    workloads_results: dict[str, dict] = {}
    failures: list[str] = []
    timeouts: list[str] = []
    launches: list[str] = []
    not_implemented = False

    if "_error" in meta:
        status = "failed"
        error_message = str(meta["_error"])
        runnable = False
        build_time_metric = metric_unavailable("manifest could not be read", "ms")
    elif meta.get("status") == "todo":
        status = "not_implemented"
        error_message = "manifest status is todo (not implemented)"
        runnable = False
        not_implemented = True
        build_time_metric = metric_unavailable("not implemented (manifest status is todo)", "ms")
    else:
        build_time_metric = metric_unavailable("no build step (manifest build is null)", "ms")
        build_alts = _alts(meta.get("build"))
        if build_alts:
            build_argv = pick_command(build_alts, lang_dir)
            if build_argv is None:
                runnable = False
                status = "unsupported"
                toolchain = ", ".join(str(x) for x in meta.get("toolchain", [])) or "unknown"
                error_message = f"build toolchain not found: {toolchain}"
                build_time_metric = metric_unsupported(error_message, "ms")
            else:
                build_command = cmd_display(build_argv)
                bres = run_process(
                    build_argv, lang_dir, build_env, input_text=None,
                    timeout=build_timeout, max_output_bytes=cap,
                    measure_memory=False,
                )
                if bres["timed_out"]:
                    runnable = False
                    status = "timed_out"
                    error_message = f"build timed out after {build_timeout:g}s"
                    build_time_metric = metric_timed_out(error_message, "ms")
                elif bres["launch_error"]:
                    runnable = False
                    status = "failed"
                    error_message = f"build launch error: {bres['launch_error']}"
                    build_time_metric = metric_failed(error_message, "ms")
                elif bres["returncode"] != 0:
                    runnable = False
                    status = "failed"
                    detail = ((bres["stderr"] or "") + "\n" + (bres["stdout"] or "")).strip()[:300]
                    error_message = f"build failed (exit {bres['returncode']})" + (
                        f": {detail}" if detail else "")
                    build_time_metric = metric_failed(error_message, "ms")
                else:
                    build_time_metric = metric_ok(
                        [bres["duration_ms"]], "ms", aggregate="value",
                        notes="wall time around manifest build command "
                              "(depends on toolchain/OS caches)",
                    )
        if runnable:
            run_argv = pick_command(meta.get("run"), lang_dir)
            if run_argv is None:
                runnable = False
                status = "unsupported"
                toolchain = ", ".join(str(x) for x in meta.get("toolchain", [])) or "unknown"
                error_message = f"toolchain not found: {toolchain}"
            else:
                run_command = cmd_display(run_argv)

    # ------------------------------------------------------------------
    # Measurements
    # ------------------------------------------------------------------
    if runnable:
        # Cold startup: first process launch after build.
        cold_res = run_process(
            run_argv + [SINGLE_EXPR], lang_dir, run_env, input_text=None,
            timeout=timeout, max_output_bytes=cap, measure_memory=False,
        )
        cold_ok, cold_status, cold_msg = verify_single_result(cold_res)
        if cold_ok:
            cold_metric = metric_ok(
                [cold_res["duration_ms"]], "ms", aggregate="value",
                notes="first process launch + eval of '2 + 3 * 4' after build; "
                      "includes runtime startup; OS caches not forcibly flushed; "
                      "not pure computation",
            )
        elif cold_status == "timed_out":
            cold_metric = metric_timed_out(cold_msg, "ms")
        else:
            samples = [cold_res["duration_ms"]] if cold_res["returncode"] is not None else None
            cold_metric = metric_failed(cold_msg, "ms", samples=samples)
        cold_corr = {
            "status": cold_status,
            "verified": 1 if cold_ok else 0,
            "total": 1,
            "error": None if cold_ok else cold_msg,
        }
        if cold_status == "timed_out":
            timeouts.append(f"cold startup: {cold_msg}")
        elif not cold_ok:
            failures.append(f"cold startup: {cold_msg}")

        # Warm end-to-end single-expression samples (separate process each).
        n_samples = int(args.effective_samples)
        warm_durations: list[float] = []
        warm_ok = 0
        warm_fail_msgs: list[str] = []
        warm_timeout_msgs: list[str] = []
        for idx in range(n_samples):
            res = run_process(
                run_argv + [SINGLE_EXPR], lang_dir, run_env, input_text=None,
                timeout=timeout, max_output_bytes=cap, measure_memory=False,
            )
            ok, mstatus, msg = verify_single_result(res)
            if ok:
                warm_ok += 1
            elif mstatus == "timed_out":
                warm_timeout_msgs.append(f"sample {idx + 1}: {msg}")
            else:
                warm_fail_msgs.append(f"sample {idx + 1}: {msg}")
            if res["returncode"] is not None and not res["timed_out"]:
                warm_durations.append(res["duration_ms"])
        if warm_ok == n_samples and n_samples > 0:
            warm_status = "passed"
            warm_metric = metric_ok(
                warm_durations, "ms", aggregate="p50",
                notes=f"{n_samples} subsequent separate process launches + eval of "
                      "'2 + 3 * 4'; includes process spawn and I/O; not pure "
                      "computation; headline aggregate is p50",
            )
        else:
            warm_status = "failed" if warm_fail_msgs else "timed_out"
            reason = "; ".join((warm_fail_msgs or warm_timeout_msgs)[:3]) or "no samples"
            warm_metric = metric_problem(warm_status, reason, "ms",
                                         samples=warm_durations if warm_durations else None)
        warm_corr = {
            "status": warm_status,
            "verified": warm_ok,
            "total": n_samples,
            "errors": (warm_fail_msgs + warm_timeout_msgs)[:5],
        }
        if warm_fail_msgs:
            failures.append("warm e2e: " + warm_fail_msgs[0])
        if warm_timeout_msgs:
            timeouts.append("warm e2e: " + warm_timeout_msgs[0])

        # Batch throughput: one process per workload over the stdin protocol.
        for workload in workloads:
            wid = workload["workload_id"]
            count = len(workload["cases"])
            try:
                payload = build_stdin_payload(workload)
            except ValueError as exc:
                reason = f"invalid workload: {exc}"
                workloads_results[wid] = {
                    "workload_id": wid,
                    "kind": workload.get("kind"),
                    "count": count,
                    "status": "failed",
                    "error": reason,
                    "batch_time_ms": metric_failed(reason, "ms"),
                    "throughput_expr_per_sec": metric_failed(reason, "expr/s"),
                    "correctness": {
                        "status": "failed", "verified_outputs": 0, "total": count,
                        "pass_rate": 0.0, "mismatches": [], "mismatches_total": 0,
                        "exit_code": None, "reason": reason,
                    },
                    "memory": {"status": "unavailable", "reason": reason,
                               "peak_memory_mb": None, "peak_rss_bytes": None,
                               "polls": 0},
                }
                failures.append(f"{wid}: {reason}")
                continue

            res = run_process(
                run_argv, lang_dir, run_env, input_text=payload, timeout=timeout,
                max_output_bytes=cap, measure_memory=True,
            )
            if res["launch_error"]:
                reason = f"launch error: {res['launch_error']}"
                workloads_results[wid] = {
                    "workload_id": wid, "kind": workload.get("kind"), "count": count,
                    "status": "failed", "error": reason,
                    "batch_time_ms": metric_failed(reason, "ms"),
                    "throughput_expr_per_sec": metric_failed(reason, "expr/s"),
                    "correctness": {
                        "status": "failed", "verified_outputs": 0, "total": count,
                        "pass_rate": 0.0, "mismatches": [], "mismatches_total": 0,
                        "exit_code": None, "reason": reason,
                    },
                    "memory": {"status": "unavailable", "reason": reason,
                               "peak_memory_mb": None, "peak_rss_bytes": None,
                               "polls": 0},
                }
                launches.append(f"{wid}: {reason}")
                continue
            if res["timed_out"]:
                reason = f"timed out after {timeout:g}s"
                workloads_results[wid] = {
                    "workload_id": wid, "kind": workload.get("kind"), "count": count,
                    "status": "timed_out", "error": reason,
                    "batch_time_ms": metric_timed_out(reason, "ms"),
                    "throughput_expr_per_sec": metric_timed_out(reason, "expr/s"),
                    "correctness": {
                        "status": "timed_out", "verified_outputs": 0, "total": count,
                        "pass_rate": 0.0, "mismatches": [], "mismatches_total": 0,
                        "exit_code": res["returncode"], "reason": reason,
                    },
                    "memory": {"status": "unavailable", "reason": reason,
                               "peak_memory_mb": None, "peak_rss_bytes": None,
                               "polls": res["memory_polls"]},
                }
                timeouts.append(f"{wid}: {reason}")
                continue

            verify = verify_batch(workload, res)
            duration_ms = res["duration_ms"]
            seconds = res["duration_seconds"]
            throughput = (count / seconds) if seconds > 0 else None
            peak_bytes = res["peak_rss_bytes"]
            peak_mb = _round6(peak_bytes / (1024 * 1024)) if peak_bytes is not None else None
            if peak_mb is not None:
                memory = {
                    "status": "passed",
                    "peak_memory_mb": peak_mb,
                    "peak_rss_bytes": peak_bytes,
                    "polls": res["memory_polls"],
                    "method": "psutil process-tree RSS sampled every ~5 ms in a monitor thread",
                    "limitations": "lower bound: short-lived peaks between polls may be "
                                   "missed; includes runtime and child process tree",
                }
            else:
                memory = {
                    "status": "unavailable",
                    "reason": ("psutil not installed" if psutil is None else
                               "process exited before RSS could be sampled"),
                    "peak_memory_mb": None,
                    "peak_rss_bytes": None,
                    "polls": res["memory_polls"],
                    "method": "psutil process-tree RSS sampled every ~5 ms in a monitor thread",
                    "limitations": "lower bound: short-lived peaks between polls may be "
                                   "missed; includes runtime and child process tree",
                }
            if verify["status"] == "passed" and throughput is not None:
                throughput_metric = metric_ok(
                    [round(throughput, 6)], "expr/s", aggregate="value",
                    notes=f"one process, {count} expressions via stdin; wall time "
                          f"{duration_ms:.3f} ms; includes process startup and I/O",
                )
                batch_time_metric = metric_ok(
                    [duration_ms], "ms", aggregate="value",
                    notes=f"wall time for one stdin process evaluating {count} expressions",
                )
                reason = None
            else:
                reason = (f"verification failed ({verify['verified_outputs']}/{count} "
                          f"verified, exit {verify['exit_code']}, "
                          f"mismatches {verify['mismatches_total']})")
                throughput_metric = metric_failed(
                    reason, "expr/s",
                    samples=[round(throughput, 6)] if throughput is not None else None,
                )
                batch_time_metric = metric_failed(reason, "ms", samples=[duration_ms])
                failures.append(f"{wid}: {reason}")

            workloads_results[wid] = {
                "workload_id": wid,
                "kind": workload.get("kind"),
                "count": count,
                "status": verify["status"],
                "error": reason,
                "batch_time_ms": batch_time_metric,
                "throughput_expr_per_sec": throughput_metric,
                "correctness": verify,
                "memory": memory,
                "output_lines": verify.get("output_lines"),
            }
    else:
        not_run = "not run: " + (error_message or "unavailable")
        cold_metric = metric_unavailable(not_run, "ms")
        warm_metric = metric_unavailable(not_run, "ms")
        cold_corr = {"status": "unavailable", "verified": 0, "total": 1, "error": not_run}
        warm_corr = {"status": "unavailable", "verified": 0,
                     "total": int(args.effective_samples), "errors": [not_run]}

    # ------------------------------------------------------------------
    # Aggregate status, correctness, throughput and memory
    # ------------------------------------------------------------------
    if runnable and status == "passed":
        if failures:
            status = "failed"
            error_message = failures[0]
        elif timeouts:
            status = "timed_out"
            error_message = timeouts[0]
        elif launches:
            status = "failed"
            error_message = launches[0]

    if runnable:
        wl_verified = sum(w["correctness"].get("verified_outputs", 0)
                          for w in workloads_results.values())
        wl_total = sum(w["correctness"].get("total", 0)
                       for w in workloads_results.values())
        wl_rate = _round6(wl_verified / wl_total) if wl_total else None
        all_ok = (cold_corr["status"] == "passed" and warm_corr["status"] == "passed"
                  and all(w["status"] == "passed" for w in workloads_results.values()))
        if all_ok:
            corr_status = "passed"
        elif failures:
            corr_status = "failed"
        else:
            corr_status = "timed_out"
        correctness_obj = {
            "status": corr_status,
            "workload_verified_outputs": wl_verified,
            "workload_total_outputs": wl_total,
            "workload_pass_rate": wl_rate,
            "cold_single": cold_corr,
            "warm_single": warm_corr,
            "workloads": {
                wid: {
                    "status": w["correctness"].get("status"),
                    "verified_outputs": w["correctness"].get("verified_outputs"),
                    "total": w["correctness"].get("total"),
                    "pass_rate": w["correctness"].get("pass_rate"),
                    "mismatches": w["correctness"].get("mismatches", []),
                    "mismatches_total": w["correctness"].get("mismatches_total", 0),
                    "exit_code": w["correctness"].get("exit_code"),
                }
                for wid, w in workloads_results.items()
            },
            "notes": "batch outputs verified against the high-precision reference; "
                     "tolerance 1e-9 (abs(actual-expected) <= 1e-9 * max(1, abs(expected))); "
                     "stdin mode must exit 0 and print one line per expression",
        }
    else:
        reason = error_message or "not run"
        correctness_obj = {
            "status": "unavailable",
            "reason": reason,
            "workload_verified_outputs": 0,
            "workload_total_outputs": 0,
            "workload_pass_rate": None,
            "cold_single": cold_corr,
            "warm_single": warm_corr,
            "workloads": {},
        }

    # Representative batch throughput.
    passed_wl = [
        (wid, w) for wid, w in workloads_results.items()
        if w["status"] == "passed"
        and w["throughput_expr_per_sec"].get("status") == "passed"
        and w["throughput_expr_per_sec"].get("value") is not None
    ]
    if passed_wl:
        by_id = dict(passed_wl)
        if "mixed_1000" in by_id:
            chosen_id = "mixed_1000"
        elif "mixed_100" in by_id:
            chosen_id = "mixed_100"
        else:
            chosen_id = max(passed_wl, key=lambda item: (item[1]["count"], item[0]))[0]
        chosen = by_id[chosen_id]
        value = chosen["throughput_expr_per_sec"]["value"]
        top_throughput = metric_ok(
            [value], "expr/s", aggregate="value", value=value, workload=chosen_id,
            notes=f"representative workload '{chosen_id}' ({chosen['count']} expressions "
                  "in one process via stdin; includes process startup and I/O)",
        )
    elif not runnable:
        top_throughput = metric_unavailable("not run: " + (error_message or "unavailable"),
                                            "expr/s")
    elif any(w["status"] == "timed_out" for w in workloads_results.values()):
        top_throughput = metric_timed_out("no workload completed within timeout", "expr/s")
    else:
        top_throughput = metric_failed("no workload passed verification", "expr/s")

    # Representative peak memory across batch runs.
    mem_runs = [
        (wid, w["memory"].get("peak_memory_mb"))
        for wid, w in workloads_results.items()
        if isinstance(w.get("memory"), dict) and w["memory"].get("peak_memory_mb") is not None
    ]
    if mem_runs:
        mem_by_id = dict(mem_runs)
        if "mixed_1000" in mem_by_id:
            rep_wid = "mixed_1000"
        elif "mixed_100" in mem_by_id:
            rep_wid = "mixed_100"
        else:
            rep_wid = max(
                mem_runs,
                key=lambda item: (workloads_results[item[0]]["count"], item[0]),
            )[0]
        rep_mb = float(mem_by_id[rep_wid])
        max_wid, max_mb = max(mem_runs, key=lambda item: (item[1], item[0]))
        samples_mb = [round(float(mb), 6) for _, mb in mem_runs]
        top_memory = metric_ok(
            samples_mb, "MB", aggregate="value", value=_round6(rep_mb), workload=rep_wid,
            notes=f"representative batch workload '{rep_wid}': peak RSS of process tree "
                  "sampled via psutil every ~5 ms; lower bound (short-lived peaks may be "
                  f"missed); max across measured workloads {max_mb} MB ({max_wid}); "
                  "single-shot processes are too short to sample reliably",
            method="psutil process-tree RSS polled every ~5 ms in a monitor thread",
            limitations="lower bound: peaks between samples can be missed; includes "
                        "interpreter/runtime and child process tree",
            by_workload={wid: round(float(mb), 6) for wid, mb in mem_runs},
            max_across_workloads_mb=_round6(max_mb),
            max_workload=max_wid,
        )
    elif not runnable:
        top_memory = metric_unavailable("not run: " + (error_message or "unavailable"), "MB")
    elif psutil is None:
        top_memory = metric_unavailable("psutil is not installed; memory sampling unavailable", "MB")
    else:
        top_memory = metric_unavailable("process exited before RSS could be sampled", "MB")

    # Artifact size.
    build_alts = _alts(meta.get("build"))
    build_ok = (not build_alts) or build_time_metric.get("status") == "passed"
    artifact = artifact_metric(meta, lang_dir, build_ok, not_implemented)

    metrics = {
        "build_time_ms": build_time_metric,
        "cold_startup_ms": cold_metric,
        "warm_e2e_ms": warm_metric,
        "in_process_computation_ms": metric_unavailable(
            "CLI process boundary; not separately measurable", "ms"),
        "parsing_ms": metric_unavailable(
            "CLI process boundary; not separately measurable", "ms"),
        "batch_throughput_expr_per_sec": top_throughput,
        "peak_memory_mb": top_memory,
        "artifact_size_bytes": artifact,
        "source_size_bytes": source_size_metric,
        "loc": loc_metric,
        "accuracy": corr_metrics["accuracy"],
        "test_pass_rate": corr_metrics["test_pass_rate"],
        "feature_coverage": feature_metric,
    }

    runtime = {
        "resolved_run_argv": run_argv,
        "resolved_build_argv": build_argv,
        "run_command": run_command,
        "build_command": build_command,
        "toolchain": meta.get("toolchain", []),
        "compiler": meta.get("compiler"),
        "dependencies": meta.get("dependencies"),
        "manifest_schema_version": meta.get("schema_version"),
        "manifest_status": meta.get("status"),
        "manifest_notes": meta.get("notes") or "",
    }

    return {
        "language": language,
        "slug": slug,
        "implementation_version": implementation_version,
        "runtime": runtime,
        "build_command": build_command,
        "run_command": run_command,
        "status": status,
        "error": error_message if status != "passed" else None,
        "metrics": metrics,
        "workloads": workloads_results,
        "source": source_obj,
        "correctness": correctness_obj,
        "feature_coverage": feature_cov,
        "notes": meta.get("notes") or "",
    }


# ---------------------------------------------------------------------------
# Language discovery, CSV, main
# ---------------------------------------------------------------------------

def discover_languages() -> dict[str, tuple[Path, dict]]:
    found: dict[str, tuple[Path, dict]] = {}
    if not IMPLEMENTATIONS_DIR.is_dir():
        return found
    for lang_dir in sorted(p for p in IMPLEMENTATIONS_DIR.iterdir() if p.is_dir()):
        meta_path = lang_dir / "meta.json"
        if not meta_path.is_file():
            continue
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            if not isinstance(meta, dict):
                raise ValueError("manifest root is not an object")
        except Exception as exc:
            meta = {"_error": f"invalid manifest: {exc}", "language": lang_dir.name,
                    "slug": lang_dir.name, "status": "todo"}
        slug = str(meta.get("slug") or lang_dir.name)
        found[slug] = (lang_dir, meta)
    return found


def _csv_value(value) -> str:
    if value is None:
        return ""
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, float):
        return repr(value)
    return str(value)


def _metric_csv_row(language: str, slug: str, metric_name: str,
                    workload: str, m: dict) -> dict:
    stats = m.get("stats") if isinstance(m.get("stats"), dict) else {}
    notes = m.get("reason") or m.get("notes") or ""
    notes = str(notes).replace("\r", " ").replace("\n", " ")[:300]
    return {
        "language": language,
        "slug": slug,
        "metric": metric_name,
        "workload": workload or "",
        "status": m.get("status", "unavailable"),
        "value": _csv_value(m.get("value")),
        "unit": m.get("unit", ""),
        "p50": _csv_value(stats.get("p50")),
        "p95": _csv_value(stats.get("p95")),
        "p99": _csv_value(stats.get("p99")),
        "samples_n": _csv_value(stats.get("n")),
        "notes": notes,
    }


def write_latest_csv(path: Path, result: dict) -> None:
    metric_order = [
        "build_time_ms", "cold_startup_ms", "warm_e2e_ms",
        "in_process_computation_ms", "parsing_ms",
        "batch_throughput_expr_per_sec", "peak_memory_mb",
        "artifact_size_bytes", "source_size_bytes", "loc",
        "accuracy", "test_pass_rate", "feature_coverage",
    ]
    rows: list[dict] = []
    for slug, lang in (result.get("languages") or {}).items():
        language = lang.get("language", slug)
        metrics = lang.get("metrics") or {}
        for name in metric_order:
            m = metrics.get(name)
            if isinstance(m, dict):
                rows.append(_metric_csv_row(language, slug, name,
                                            str(m.get("workload") or ""), m))
        for wid, w in (lang.get("workloads") or {}).items():
            for name, key in (("batch_throughput_expr_per_sec", "throughput_expr_per_sec"),
                              ("batch_time_ms", "batch_time_ms")):
                m = w.get(key)
                if isinstance(m, dict):
                    rows.append(_metric_csv_row(language, slug, name, wid, m))
            mem = w.get("memory") or {}
            if mem.get("peak_memory_mb") is not None:
                rows.append(_metric_csv_row(
                    language, slug, "peak_memory_mb", wid,
                    {
                        "status": mem.get("status", "passed"),
                        "value": mem.get("peak_memory_mb"),
                        "unit": "MB",
                        "notes": "peak RSS of process tree (lower bound; psutil ~5 ms polling)",
                    },
                ))
            corr = w.get("correctness") or {}
            if corr:
                rows.append(_metric_csv_row(
                    language, slug, "batch_correctness_pass_rate", wid,
                    {
                        "status": corr.get("status", "unavailable"),
                        "value": corr.get("pass_rate"),
                        "unit": "ratio",
                        "notes": f"verified {corr.get('verified_outputs')}/{corr.get('total')}; "
                                 f"mismatches {corr.get('mismatches_total', 0)}",
                    },
                ))
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        for row in rows:
            writer.writerow(row)


def _unique_output_path(path: Path) -> Path:
    if not path.exists():
        return path
    stem, suffix = path.stem, path.suffix
    for i in range(2, 1000):
        cand = path.with_name(f"{stem}-{i}{suffix}")
        if not cand.exists():
            return cand
    return path


def _print_language_summary(slug: str, res: dict) -> None:
    status = str(res.get("status", "?")).upper()
    metrics = res.get("metrics") or {}
    parts = [f"[{status}] {slug}"]
    cold = metrics.get("cold_startup_ms") or {}
    warm = metrics.get("warm_e2e_ms") or {}
    thr = metrics.get("batch_throughput_expr_per_sec") or {}
    mem = metrics.get("peak_memory_mb") or {}
    if cold.get("status") == "passed":
        parts.append(f"cold={cold.get('value')}ms")
    else:
        parts.append(f"cold={cold.get('status')}")
    if warm.get("status") == "passed":
        p50 = (warm.get("stats") or {}).get("p50")
        parts.append(f"warm_p50={p50}ms")
    else:
        parts.append(f"warm={warm.get('status')}")
    if thr.get("status") == "passed":
        parts.append(f"throughput={thr.get('value')}expr/s({thr.get('workload')})")
    else:
        parts.append(f"throughput={thr.get('status')}")
    if mem.get("status") == "passed":
        parts.append(f"peak_ram={mem.get('value')}MB({mem.get('workload')})")
    else:
        parts.append(f"peak_ram={mem.get('status')}")
    print("  ".join(parts), flush=True)
    for wid, w in (res.get("workloads") or {}).items():
        corr = w.get("correctness") or {}
        tm = w.get("throughput_expr_per_sec") or {}
        value = tm.get("value")
        tstr = f"{value:.1f} expr/s" if isinstance(value, (int, float)) else str(tm.get("status"))
        print(f"    {wid}: {w.get('status')}  verified={corr.get('verified_outputs')}/"
              f"{corr.get('total')}  throughput={tstr}", flush=True)
    if res.get("error"):
        print(f"    error: {res['error']}", flush=True)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Polycalc centralized benchmark engine")
    parser.add_argument("--lang", action="append", default=[],
                        help="language slug to benchmark (repeatable)")
    parser.add_argument("--all", action="store_true", help="benchmark all discovered languages")
    parser.add_argument("--mode", choices=["dev", "official"], default="dev",
                        help="benchmark mode (default dev; official is for dedicated runs)")
    parser.add_argument("--quick", action="store_true",
                        help="smaller sample counts and default workload list for CI/dev")
    parser.add_argument("--workloads", default=None,
                        help="comma-separated workload ids or 'all' (default: "
                             + ",".join(DEFAULT_WORKLOADS) + ")")
    parser.add_argument("--samples", type=int, default=None,
                        help="warm single-shot sample count (default: quick 3, dev 5, official 7)")
    parser.add_argument("--output", type=Path, default=None,
                        help="raw result JSON path (default benchmarks/results/raw/bench-<UTC>.json)")
    parser.add_argument("--latest", action=argparse.BooleanOptionalAction, default=True,
                        help="also write benchmarks/results/latest.json and latest.csv (default true)")
    parser.add_argument("--no-report", action="store_true",
                        help="do not invoke report.py after writing results")
    parser.add_argument("--timeout", type=float, default=20.0,
                        help="per-process timeout in seconds for benchmark runs (default 20)")
    args = parser.parse_args(argv)

    if args.timeout <= 0:
        parser.error("--timeout must be positive")
    if args.samples is not None and args.samples < 1:
        parser.error("--samples must be >= 1")
    if args.samples is not None:
        effective_samples = args.samples
    elif args.quick:
        effective_samples = 3
    elif args.mode == "dev":
        effective_samples = 5
    else:
        effective_samples = 7
    args.effective_samples = effective_samples

    # Workload selection.
    available_ids = discover_workload_ids()
    if args.workloads is None:
        requested_ids = list(QUICK_WORKLOADS if args.quick else DEFAULT_WORKLOADS)
    elif args.workloads.strip().lower() == "all":
        requested_ids = list(available_ids)
    else:
        requested_ids = []
        for item in args.workloads.split(","):
            wid = item.strip()
            if wid and wid not in requested_ids:
                requested_ids.append(wid)
    if not requested_ids:
        parser.error("no workloads selected")
    workloads: list[dict] = []
    for wid in requested_ids:
        try:
            workloads.append(load_workload(wid))
        except Exception as exc:
            print(f"error: {exc}", file=sys.stderr)
            print(f"available workloads: {', '.join(available_ids)}", file=sys.stderr)
            return 2

    # Language selection.
    discovered = discover_languages()
    if args.lang or args.all:
        selected: list[str] = []
        for slug in args.lang:
            if slug not in selected:
                selected.append(slug)
        if args.all:
            for slug in sorted(discovered):
                if slug not in selected:
                    selected.append(slug)
        if args.lang and not args.all:
            selected = [s for s in selected if s in discovered or True]
    else:
        selected = sorted(discovered)
    if not selected:
        print("error: no languages selected", file=sys.stderr)
        return 2
    unknown = [s for s in selected if s not in discovered]
    if unknown:
        print(f"error: unknown language slug(s): {', '.join(unknown)}", file=sys.stderr)
        print(f"available: {', '.join(sorted(discovered))}", file=sys.stderr)
        return 2

    policy = load_policy()
    run_env, run_stripped = build_env(policy, "run")
    build_env_map, build_stripped = build_env(policy, "build")
    cap = int(policy.get("max_output_bytes", 1048576))
    correctness_data, correctness_err = load_correctness_report()

    now = datetime.now(timezone.utc)
    timestamp = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    stamp_compact = now.strftime("%Y%m%dT%H%M%SZ")
    git_commit = read_git_commit()
    hardware = hardware_info()

    environment = {
        "python_version": platform.python_version(),
        "python_implementation": platform.python_implementation(),
        "python_executable": sys.executable,
        "psutil_version": getattr(psutil, "__version__", None) if psutil is not None else None,
        "engine_version": ENGINE_VERSION,
        "schema_version": SCHEMA_VERSION,
        "workload_version": WORKLOAD_VERSION,
        "workload_ids": requested_ids,
        "mode": args.mode,
        "quick": bool(args.quick),
        "samples_requested": effective_samples,
        "timeout_seconds": args.timeout,
        "build_timeout_seconds": float(policy.get("timeouts", {}).get("build_seconds", 120)),
        "max_output_bytes": cap,
        "env_policy": {
            "policy_file": _rel(POLICY_PATH) if POLICY_PATH.is_file() else None,
            "run_env": "policy allowlist; denylist stripped",
            "build_env": "policy allowlist + essential non-secret Windows toolchain variables; denylist stripped",
            "denied_env_vars_present": sorted(set(run_stripped) | set(build_stripped)),
            "note": "secret-like variable values are never passed to subprocesses or recorded",
        },
        "working_dir_policy": "subprocesses run in each implementation directory with a "
                              "sanitized environment; no temp copy and no OS-level "
                              "filesystem/network sandbox",
        "network_isolation": False,
        "reference": "benchmarks/runner/reference.py",
        "notes": [
            "cold_startup_ms = first process launch + eval after build (one sample); "
            "OS caches are not forcibly flushed.",
            "warm_e2e_ms = subsequent separate process launches + eval (p50 headline).",
            "Single-expression metrics are end-to-end process wall times, not pure computation.",
            "in_process_computation_ms and parsing_ms are unavailable across the CLI process boundary.",
            "peak_memory_mb is a lower bound from psutil process-tree RSS polling (~5 ms).",
            "Dev-mode results are indicative only and are not official records.",
        ],
    }

    results: dict[str, dict] = {}
    print(f"Polycalc benchmark engine {ENGINE_VERSION}  mode={args.mode}  "
          f"samples={effective_samples}  workloads={','.join(requested_ids)}", flush=True)
    for slug in selected:
        lang_dir, meta = discovered[slug]
        print(f"==> {slug} ({lang_dir.name})", flush=True)
        try:
            lang_result = bench_language(
                slug, lang_dir, meta, args, policy, run_env, build_env_map,
                workloads, correctness_data, correctness_err,
            )
        except Exception as exc:  # defensive: keep the run alive
            reason = f"benchmark engine error: {type(exc).__name__}: {exc}"
            lang_result = {
                "language": meta.get("language", slug),
                "slug": slug,
                "implementation_version": meta.get("implementation_version"),
                "runtime": {"resolved_run_argv": None, "resolved_build_argv": None,
                            "run_command": None, "build_command": None,
                            "toolchain": meta.get("toolchain", []),
                            "compiler": meta.get("compiler"),
                            "dependencies": meta.get("dependencies"),
                            "manifest_schema_version": meta.get("schema_version"),
                            "manifest_status": meta.get("status"),
                            "manifest_notes": meta.get("notes") or ""},
                "build_command": None,
                "run_command": None,
                "status": "failed",
                "error": reason,
                "metrics": {
                    key: metric_unavailable(reason, unit)
                    for key, unit in (
                        ("build_time_ms", "ms"), ("cold_startup_ms", "ms"),
                        ("warm_e2e_ms", "ms"), ("in_process_computation_ms", "ms"),
                        ("parsing_ms", "ms"), ("batch_throughput_expr_per_sec", "expr/s"),
                        ("peak_memory_mb", "MB"), ("artifact_size_bytes", "bytes"),
                        ("source_size_bytes", "bytes"), ("loc", "lines"),
                        ("accuracy", "ratio"), ("test_pass_rate", "ratio"),
                        ("feature_coverage", "ratio"),
                    )
                },
                "workloads": {},
                "source": {"status": "unavailable", "reason": reason, "files": []},
                "correctness": {"status": "unavailable", "reason": reason, "workloads": {}},
                "feature_coverage": {"status": "unavailable", "reason": reason},
                "notes": meta.get("notes") or "",
            }
        results[slug] = lang_result
        _print_language_summary(slug, lang_result)

    result = {
        "schema_version": SCHEMA_VERSION,
        "engine_version": ENGINE_VERSION,
        "mode": args.mode,
        "workload_version": WORKLOAD_VERSION,
        "timestamp_utc": timestamp,
        "git_commit": git_commit,
        "hardware": hardware,
        "environment": environment,
        "languages": results,
    }

    if args.output is not None:
        output_path = args.output
        if not output_path.is_absolute():
            output_path = (Path.cwd() / output_path).resolve()
    else:
        output_path = _unique_output_path(RAW_DIR / f"bench-{stamp_compact}.json")
    output_path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(result, indent=2, ensure_ascii=False) + "\n"
    output_path.write_text(text, encoding="utf-8", newline="\n")
    print(f"wrote raw results: {_rel(output_path)}", flush=True)

    if args.latest:
        RESULTS_DIR.mkdir(parents=True, exist_ok=True)
        LATEST_JSON.write_text(text, encoding="utf-8", newline="\n")
        write_latest_csv(LATEST_CSV, result)
        print(f"wrote latest: {_rel(LATEST_JSON)} and {_rel(LATEST_CSV)}", flush=True)

    report_ok = True
    if args.no_report:
        print("report generation skipped (--no-report)", flush=True)
    elif not args.latest:
        print("report generation skipped because --no-latest was given "
              "(report.py reads benchmarks/results/latest.json)", flush=True)
    else:
        if not REPORT_PY.is_file():
            print(f"warning: report generator not found at {_rel(REPORT_PY)}", file=sys.stderr)
            report_ok = False
        else:
            print("running report generator...", flush=True)
            proc = subprocess.run(
                [sys.executable, str(REPORT_PY), "--results", str(LATEST_JSON)],
                cwd=str(ROOT), capture_output=True, text=True,
                encoding="utf-8", errors="replace",
            )
            if proc.stdout.strip():
                print(proc.stdout.rstrip(), flush=True)
            if proc.returncode != 0:
                report_ok = False
                print("report generator failed:", file=sys.stderr)
                if proc.stderr.strip():
                    print(proc.stderr.rstrip(), file=sys.stderr)

    failed = any(res.get("status") in ("failed", "timed_out") for res in results.values())
    return 1 if (failed or not report_ok) else 0


if __name__ == "__main__":
    sys.exit(main())
