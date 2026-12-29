#!/usr/bin/env python3
"""Polycalc shared test runner.

Discovers languages under langs/*/meta.json, runs the shared test vectors in
spec/tests/*.json against each runnable implementation, prints a summary, and
regenerates web/languages.json + web/languages.js for the playground gallery.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TESTS_DIR = ROOT / "spec" / "tests"
LANGS_DIR = ROOT / "langs"
WEB_DIR = ROOT / "web"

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

DEFAULT_TOLERANCE = 1e-9
TIMEOUT_SECONDS = 20


def load_tests() -> dict[str, list[dict]]:
    tests: dict[str, list[dict]] = {}
    for cat in CATEGORIES:
        path = TESTS_DIR / f"{cat}.json"
        if not path.exists():
            raise SystemExit(f"Missing test file: {path}")
        tests[cat] = json.loads(path.read_text(encoding="utf-8"))
    return tests


def is_available(argv: list[str], cwd: Path) -> bool:
    if not argv:
        return False
    first = argv[0]
    if "/" in first or "\\" in first or first.lower().endswith((".exe", ".bat", ".cmd")):
        candidate = Path(first)
        if not candidate.is_absolute():
            candidate = cwd / candidate
        return candidate.exists()
    return shutil.which(first) is not None


def resolve_command(argv: list[str], cwd: Path) -> list[str]:
    """Resolve a relative executable path against cwd so Windows does not
    accidentally pick an unrelated binary from the parent working directory."""
    first = argv[0]
    if "/" in first or "\\" in first or first.lower().endswith((".exe", ".bat", ".cmd")):
        candidate = Path(first)
        if not candidate.is_absolute():
            candidate = cwd / candidate
        if candidate.exists():
            return [str(candidate)] + list(argv[1:])
    return list(argv)


def pick_command(alternatives, cwd: Path) -> list[str] | None:
    if not alternatives:
        return None
    if isinstance(alternatives[0], str):
        alternatives = [alternatives]
    for alt in alternatives:
        if is_available(alt, cwd):
            return resolve_command(list(alt), cwd)
    return None


def run_process(argv: list[str], cwd: Path, timeout: int = TIMEOUT_SECONDS):
    try:
        return subprocess.run(
            argv,
            cwd=str(cwd),
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout,
        )
    except subprocess.TimeoutExpired:
        return None


def run_case(cmd: list[str], case: dict, cwd: Path) -> tuple[bool, str]:
    argv = list(cmd)
    if case.get("mode") == "deg":
        argv.append("--deg")
    if "ans" in case:
        argv.extend(["--ans", str(case["ans"])])
    argv.append(case["expr"])

    proc = run_process(argv, cwd)
    if proc is None:
        return False, "timeout"

    if "error" in case:
        expected = f"Error: {case['error']}"
        got = proc.stderr.strip()
        if proc.returncode != 1:
            return False, f"expected exit 1, got {proc.returncode}; stderr={got!r}"
        if got != expected:
            return False, f"expected {expected!r}, got {got!r}"
        return True, ""

    if proc.returncode != 0:
        return False, f"exit {proc.returncode}; stderr={proc.stderr.strip()!r}"

    out = proc.stdout.strip().splitlines()
    if not out:
        return False, "empty stdout"
    try:
        actual = float(out[0].strip())
    except ValueError:
        return False, f"not a number: {out[0]!r}"

    expected = float(case["expected"])
    tol = float(case.get("tolerance", DEFAULT_TOLERANCE))
    if math.isnan(actual) or math.isinf(actual):
        return False, f"non-finite result {actual}"
    if abs(actual - expected) > tol * max(1.0, abs(expected)):
        return False, f"expected {expected}, got {actual}"
    return True, ""


def test_language(meta: dict, lang_dir: Path, tests: dict[str, list[dict]]) -> dict:
    slug = meta.get("slug", lang_dir.name)
    supported = list(meta.get("supported", []))
    status = meta.get("status", "todo")
    entry = {
        "language": meta.get("language", slug),
        "slug": slug,
        "status": status,
        "source": meta.get("source", ""),
        "sourceText": "",
        "notes": meta.get("notes", ""),
        "web": meta.get("web", {}),
        "supported": supported,
        "runnable": False,
        "command": None,
        "reason": "",
        "passed": 0,
        "failed": 0,
        "skipped": 0,
        "ok": False,
        "categories": {},
    }

    source_name = meta.get("source", "")
    if source_name:
        source_path = lang_dir / source_name
        if source_path.exists():
            try:
                entry["sourceText"] = source_path.read_text(encoding="utf-8", errors="replace")
            except OSError:
                pass

    for cat in CATEGORIES:
        total = len(tests[cat])
        entry["categories"][cat] = {
            "supported": cat in supported,
            "total": total,
            "passed": 0,
            "failed": 0,
        }

    if status == "todo":
        entry["reason"] = "todo"
        entry["skipped"] = sum(len(tests[c]) for c in CATEGORIES)
        return entry

    build_alts = meta.get("build")
    if build_alts:
        build_cmd = pick_command(build_alts, lang_dir)
        if build_cmd is None:
            entry["reason"] = "build toolchain not found"
            entry["skipped"] = sum(len(tests[c]) for c in supported)
            return entry
        proc = run_process(build_cmd, lang_dir, timeout=120)
        if proc is None or proc.returncode != 0:
            entry["reason"] = "build failed"
            detail = "" if proc is None else (proc.stderr or proc.stdout).strip()[:300]
            if detail:
                entry["reason"] += f": {detail}"
            entry["skipped"] = sum(len(tests[c]) for c in supported)
            return entry

    cmd = pick_command(meta.get("run"), lang_dir)
    if cmd is None:
        missing = ", ".join(meta.get("toolchain", [])) or "toolchain"
        entry["reason"] = f"toolchain not found: {missing}"
        entry["skipped"] = sum(len(tests[c]) for c in supported)
        return entry

    entry["runnable"] = True
    entry["command"] = " ".join(cmd)

    for cat in CATEGORIES:
        if cat not in supported:
            entry["skipped"] += len(tests[cat])
            continue
        for case in tests[cat]:
            ok, msg = run_case(cmd, case, lang_dir)
            if ok:
                entry["passed"] += 1
                entry["categories"][cat]["passed"] += 1
            else:
                entry["failed"] += 1
                entry["categories"][cat]["failed"] += 1
                if entry["failed"] <= 8:
                    print(f"    FAIL {slug}/{case['id']}: {case['expr']!r} — {msg}")

    entry["ok"] = entry["failed"] == 0
    return entry


def write_gallery(entries: list[dict]) -> None:
    WEB_DIR.mkdir(parents=True, exist_ok=True)
    data = json.dumps(entries, ensure_ascii=False, indent=2)
    (WEB_DIR / "languages.json").write_text(data + "\n", encoding="utf-8")
    js = "window.POLYCALC_LANGUAGES = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n"
    (WEB_DIR / "languages.js").write_text(js, encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Run Polycalc shared tests")
    parser.add_argument("--lang", action="append", help="only test this slug (repeatable)")
    parser.add_argument("--all", action="store_true", help="test all languages (default)")
    parser.add_argument("--no-gallery", action="store_true", help="do not write web data")
    args = parser.parse_args()

    tests = load_tests()
    entries: list[dict] = []
    any_failed = False

    lang_dirs = sorted(p for p in LANGS_DIR.glob("*") if p.is_dir()) if LANGS_DIR.exists() else []
    for lang_dir in lang_dirs:
        meta_path = lang_dir / "meta.json"
        if not meta_path.exists():
            continue
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        slug = meta.get("slug", lang_dir.name)
        if args.lang and slug not in args.lang:
            continue
        entry = test_language(meta, lang_dir, tests)
        entries.append(entry)
        if entry["runnable"]:
            any_failed = any_failed or not entry["ok"]
            state = "OK" if entry["ok"] else "FAIL"
            print(
                f"[{state}] {entry['language']:<12} passed={entry['passed']} "
                f"failed={entry['failed']} skipped={entry['skipped']}"
            )
        else:
            print(f"[SKIP] {entry['language']:<12} {entry['reason']}")

    if not args.no_gallery:
        write_gallery(entries)
        print(f"Gallery data written to {WEB_DIR}")

    return 1 if any_failed else 0


if __name__ == "__main__":
    sys.exit(main())
