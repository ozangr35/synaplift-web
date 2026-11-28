#!/usr/bin/env bash
# Fail if a USD price other than $7.99 or $59.99 appears in source or visible HTML.
# Those two amounts are Apple's US storefront prices. Any other dollar amount fails.
# EUR amounts have no dollar sign, so they are allowed. Bare numbers such as 59.99
# in the price table are not treated as a different USD price.
# Shell scripts are checked for decimal dollar amounts only, so positional
# parameters ($0, $1) are not mistaken for prices.
# Uses bash and Python 3 stdlib only — no extra packages.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -d out ]]; then
  echo "Static export out/ is missing. Run npm run build first." >&2
  exit 1
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "error: not a git checkout; refusing to pass without a source scan" >&2
  exit 1
fi

list="$(mktemp)"
trap 'rm -f "$list"' EXIT
git ls-files -z -- . ':(exclude)package-lock.json' > "$list"
find out -name '*.html' ! -path 'out/_next/*' -print0 >> "$list"

python3 - "$list" <<'PY'
import re
import sys
from pathlib import Path

allowed = {"7.99", "59.99"}
decimal_price = re.compile(r"\$(\d+\.\d+)")
any_price = re.compile(r"\$(\d+(?:\.\d+)?)")

entities = (
    ("&nbsp;", " "),
    ("&amp;", "&"),
    ("&lt;", "<"),
    ("&gt;", ">"),
    ("&quot;", '"'),
    ("&#39;", "'"),
    ("&apos;", "'"),
    ("&#36;", "$"),
    ("&dollar;", "$"),
)


def decode(text: str) -> str:
    for entity, repl in entities:
        text = text.replace(entity, repl)
    return text


def visible_html(raw: str) -> str:
    chunks: list[str] = []
    for match in re.finditer(r"<title\b[^>]*>(.*?)</title>", raw, flags=re.I | re.S):
        chunks.append(re.sub(r"<[^>]+>", " ", match.group(1)))
    for match in re.finditer(r"<meta\b[^>]*>", raw, flags=re.I | re.S):
        content = re.search(
            r"\bcontent\s*=\s*(\"([^\"]*)\"|'([^']*)')",
            match.group(0),
            flags=re.I,
        )
        if content:
            chunks.append(content.group(2) if content.group(2) is not None else content.group(3))
    for match in re.finditer(r"<script\b([^>]*)>(.*?)</script>", raw, flags=re.I | re.S):
        attrs, body = match.group(1), match.group(2)
        if re.search(r"type\s*=\s*['\"]application/ld\+json['\"]", attrs, flags=re.I):
            chunks.append(body)
    visible = re.sub(r"<!--.*?-->", " ", raw, flags=re.S)
    visible = re.sub(r"<script\b[^>]*>.*?</script>", " ", visible, flags=re.I | re.S)
    visible = re.sub(r"<style\b[^>]*>.*?</style>", " ", visible, flags=re.I | re.S)
    visible = re.sub(r"<[^>]+>", " ", visible)
    chunks.append(visible)
    return decode("\n".join(chunks))


def unexpected(text: str, decimal_only: bool) -> list[str]:
    pattern = decimal_price if decimal_only else any_price
    found: list[str] = []
    for match in pattern.finditer(text):
        if match.group(1) not in allowed:
            token = match.group(0)
            if token not in found:
                found.append(token)
    return found


list_path = Path(sys.argv[1])
raw_list = list_path.read_bytes().split(b"\0")
failed = False
html_count = 0
seen: set[str] = set()

for blob in raw_list:
    if not blob:
        continue
    path = Path(blob.decode())
    key = str(path)
    if key in seen:
        continue
    seen.add(key)
    parts = set(path.parts)
    if "node_modules" in parts or ".next" in parts or ".git" in parts:
        continue
    if path.name == "package-lock.json":
        continue
    if not path.is_file():
        continue
    data = path.read_bytes()
    if b"\0" in data:
        continue
    text = decode(data.decode("utf-8", errors="replace"))
    suffix = path.suffix.lower()
    if suffix == ".html" and parts and path.parts[0] == "out":
        html_count += 1
        hits = unexpected(visible_html(text), decimal_only=False)
        kind = "visible USD price"
    elif suffix == ".sh":
        hits = unexpected(text, decimal_only=True)
        kind = "USD price"
    elif suffix in {".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".woff", ".woff2"}:
        continue
    else:
        hits = unexpected(text, decimal_only=False)
        kind = "USD price"
    for hit in hits:
        failed = True
        print(f"{path}: {kind} {hit}")

if html_count == 0:
    print("No HTML files in out/.", file=sys.stderr)
    sys.exit(1)

if failed:
    print("Price copy checks failed.", file=sys.stderr)
    sys.exit(1)

print("Price copy checks passed.")
PY
