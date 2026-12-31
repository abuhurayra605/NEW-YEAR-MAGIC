#!/data/data/com.termux/files/usr/bin/bash
set -e

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

FILE="$1"

if [ -z "$FILE" ] || [ ! -f "$FILE" ]; then
  echo "Usage: bash scripts/admin_upload.sh /path/to/photo.jpg"
  exit 1
fi

EXT="${FILE##*.}"
EXT="$(echo "$EXT" | tr '[:upper:]' '[:lower:]')"

case "$EXT" in
  jpg|jpeg|png|webp|gif) ;;
  *) echo "Unsupported image format."; exit 1 ;;
esac

NAME="$(basename "$FILE" | tr ' ' '_' | tr -cd 'a-zA-Z0-9._-')"
DEST="assets/photos/$(date +%s)-$NAME"

mkdir -p assets/photos
cp "$FILE" "$DEST"

git add "$DEST"
git commit -m "Upload memory photo"
git push origin master

echo "Photo uploaded successfully!"
echo "File: $DEST"
