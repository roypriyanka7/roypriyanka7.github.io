# Images

Folders: this folder (profile, hobbies, research/news/project pictures), `logos/`
(organisation logos), `gallery/` (contact-page photos). The site uses only compressed
`.webp` files; the one exception is `profile.jpeg`, the full-size source of the portrait.

To add an image:

1. Put the file in the right folder.
2. Write its path in the matching file in `assets/js/data/`, e.g.
   `image: "assets/img/gallery/award.jpg"`.
3. From the website folder run `python tools/optimize-images.py`. It creates
   `award.webp` and switches the path to it. Then delete `award.jpg`.

Special files:

| File | Used for |
|---|---|
| `profile.webp` | Portrait on the About Me page and link previews (source: `profile.jpeg`) |
| `favicon.svg` | Fallback browser-tab icon (the live icon is drawn in `main.js`) |

See section 5 of the main `README.md` for details.
