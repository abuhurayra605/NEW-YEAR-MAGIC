import json
from pathlib import Path

PHOTO_DIR = Path("assets/photos")
OUTPUT = Path("assets/data/gallery.json")

PHOTO_DIR.mkdir(parents=True, exist_ok=True)

extensions = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
photos = []

for file in sorted(PHOTO_DIR.iterdir()):
    if file.is_file() and file.suffix.lower() in extensions:
        path = file.as_posix()
        photos.append({
            "name": file.name,
            "path": path,
            "url": path
        })

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(
    json.dumps({"photos": photos}, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)

print(f"Gallery updated: {len(photos)} photos")
