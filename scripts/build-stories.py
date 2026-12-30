from pathlib import Path
import json, re

ROOT = Path(".")
MAIN = ROOT / "stories"
FEATURED = ROOT / "featured"
OUT = ROOT / "public" / "data"
OUT.mkdir(parents=True, exist_ok=True)

def read_folder(folder):
    items = []
    if not folder.exists():
        return items
    for path in sorted(folder.iterdir()):
        if not path.is_file() or path.name.lower() in {"readme.md", ".gitkeep"}:
            continue
        if path.suffix.lower() not in {".txt", ".md"}:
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
    return items

main_stories = read_folder(MAIN)
featured_stories = read_folder(FEATURED)
all_by_slug = {}
for story in main_stories + featured_stories:
    all_by_slug[story["slug"]] = story
all_stories = sorted(all_by_slug.values(), key=lambda item: item["title"].casefold())
(OUT / "stories.json").write_text(json.dumps(all_stories, ensure_ascii=False, indent=2), encoding="utf-8")
(OUT / "featured-stories.json").write_text(json.dumps(featured_stories[:5], ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Built archive with {len(all_stories)} stories and {min(5, len(featured_stories))} featured stories")
