from pathlib import Path
import json, re

root = Path("stories")
out = Path("public/data")
out.mkdir(exist_ok=True)
items = []
for path in sorted(root.glob("*")):
    if path.suffix.lower() not in {".txt", ".md"} or not path.is_file():
        continue
    raw = path.read_text(encoding="utf-8-sig").strip()
    lines = raw.splitlines()
    if not lines:
        continue
    title = lines[0].strip().lstrip("#").strip()
    topic = ""
    body_start = 1
    if len(lines) > 1 and lines[1].strip().startswith("//"):
        topic = lines[1].strip()[2:].strip()
        body_start = 2
    body = "\n".join(lines[body_start:]).strip()
    slug = re.sub(r"[^a-z0-9]+", "-", path.stem.lower()).strip("-")
    if title and body:
        items.append({"slug": slug, "title": title, "topic": topic, "body": body})
(out / "stories.json").write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Built catalogue with {len(items)} stories")
