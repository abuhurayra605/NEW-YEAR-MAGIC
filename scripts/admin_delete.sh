#!/data/data/com.termux/files/usr/bin/bash
set -e

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

mapfile -t PHOTOS < <(
  find assets/photos -maxdepth 1 -type f \
  \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' -o -iname '*.gif' \) \
  | sort
)

if [ ${#PHOTOS[@]} -eq 0 ]; then
  echo "No photos found."
  exit 0
fi

echo "Select a photo to delete:"
select PHOTO in "${PHOTOS[@]}"; do
  if [ -n "$PHOTO" ]; then
    read -r -p "Delete $PHOTO? (yes/no): " CONFIRM

    if [ "$CONFIRM" = "yes" ]; then
      git rm "$PHOTO"
      git commit -m "Delete memory photo"
      git push origin master
      echo "Photo deleted successfully!"
    else
      echo "Cancelled."
    fi
    break
  fi
  echo "Invalid selection."
done
