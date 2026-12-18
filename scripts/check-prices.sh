#!/usr/bin/env bash
# Fail if a USD price other than $7.99 or $85.99 appears in source or visible HTML.
# Those two amounts are Apple's US storefront prices. Any other dollar amount fails.
# EUR amounts have no dollar sign, so they are allowed.
# The USD Save badge must compute to 10% from $7.99 monthly and $85.99 yearly.
# EUR must compute to 10% from €8.99 monthly and €96.99 yearly.
# Retired yearly prices and their Save badges fail.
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

allowed = {"7.99", "85.99"}
decimal_price = re.compile(r"\$(\d+\.\d+)")
any_price = re.compile(r"\$(\d+(?:\.\d+)?)")
# Assembled so this script does not contain the retired prices or badges.
retired_tokens = (
    "$" + "59" + ".99",
    "$" + "69" + ".99",
    "€" + "69" + ".99",
    "$" + "89" + ".99",
    "€" + "99" + ".99",
    "Save " + "7" + "%",
    "Save " + "6" + "%",
    "Save " + "37" + "%",
    "Save " + "35" + "%",
    "Save " + "27" + "%",
)
expected_usd_badge = "Save " + "10" + "%"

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
    for token in retired_tokens:
        if token in text and token not in found:
            found.append(token)
    return found


def yearly_savings_percent(monthly: float, yearly: float) -> int:
    full_year_cents = round(monthly * 100) * 12
    yearly_cents = round(yearly * 100)
    if full_year_cents <= 0:
        return 0
    return round((full_year_cents - yearly_cents) / full_year_cents * 100)


def price_amounts(source: str, currency: str) -> tuple[float, float]:
    match = re.search(
        rf"{currency}:\s*\{{(.*?)\n  \}},",
        source,
        flags=re.S,
    )
    if not match:
        raise SystemExit(f"lib/pricing.ts is missing the {currency} price block.")
    body = match.group(1)
    monthly = re.search(r"monthly:\s*\{\s*amount:\s*([0-9.]+)", body)
    yearly = re.search(r"yearly:\s*\{\s*amount:\s*([0-9.]+)", body)
    if not monthly or not yearly:
        raise SystemExit(f"lib/pricing.ts {currency} prices are incomplete.")
    return float(monthly.group(1)), float(yearly.group(1))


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

pricing_path = Path("lib/pricing.ts")
pricing_source = pricing_path.read_text(encoding="utf-8")
expected = {
    "EUR": (8.99, 96.99, 10),
    "USD": (7.99, 85.99, 10),
}
for currency, (monthly, yearly, percent) in expected.items():
    got_monthly, got_yearly = price_amounts(pricing_source, currency)
    got_percent = yearly_savings_percent(got_monthly, got_yearly)
    badge = f"Save {got_percent}%"
    if (got_monthly, got_yearly, got_percent) != (monthly, yearly, percent):
        failed = True
        print(
            f"{pricing_path}: {currency} is ${got_monthly:.2f} / ${got_yearly:.2f}, {badge}"
            if currency == "USD"
            else f"{pricing_path}: {currency} is €{got_monthly:.2f} / €{got_yearly:.2f}, {badge}"
        )
if yearly_savings_percent(7.99, 85.99) != 10 or expected_usd_badge != "Save 10%":
    failed = True
    print("USD Save badge did not compute to 10%.")

if failed:
    print("Price copy checks failed.", file=sys.stderr)
    sys.exit(1)

print("Price copy checks passed.")
PY
