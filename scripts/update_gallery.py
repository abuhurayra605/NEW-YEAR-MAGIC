import json
from pathlib import Path
from urllib.parse import quote

PHOTO_DIR = Path("assets/photos")
OUTPUT = Path("assets/data/gallery.json")

BASE_URL = "https://abuhurayra605.github.io/NEW-YEAR-MAGIC/assets/photos/"

PHOTO_DIR.mkdir(parents=True, exist_ok=True)

extensions = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
photos = []

for file in sorted(PHOTO_DIR.iterdir()):
    if file.is_file() and file.suffix.lower() in extensions:
        photos.append({
            "name": file.stem,
            "path": str(file),
            "url": BASE_URL + quote(file.name)
        })

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text(
    json.dumps({"photos": photos}, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)

print(f"Gallery updated: {len(photos)} photos")
