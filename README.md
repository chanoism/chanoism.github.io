# CHANOISM — portfolio site

Static site for GitHub Pages. No build step, no frameworks.

## Files
- `content.js` — **the only file you need to edit**: bio, exhibitions, contact links, photos, videos
- `images/` — put your photos here (the `photo-01.jpg`… files are placeholders; delete them)
- `index.html`, `style.css`, `script.js` — layout, look and behavior

## Adding a photo
1. Export it about 2000px on the long side, JPG quality ~80 (keeps the site fast).
2. Drop it in `images/`.
3. Add a line to `PHOTOS` in `content.js`:
   `{ src: "images/my-shot.jpg", title: "Title", place: "West Palm Beach, FL", year: "2026", series: "Street" },`
   The `series` values automatically become the filter buttons.

## Homepage montage
Edit the `MONTAGE` list in `content.js`. Photos come from `images/`, clips from `videos/`.
Clips should be short (3–8 s), silent MP4 (H.264), ~1280px wide, under ~5 MB each.
Quick way to shrink a clip with ffmpeg:
`ffmpeg -i input.mov -t 6 -an -vf scale=1280:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart videos/clip-03.mp4`
Delete the placeholder `clip-01.mp4` / `clip-02.mp4` when you add your own.

## Adding a video to the Video section
Upload to YouTube or Vimeo, then put the ID in `VIDEOS` in `content.js`.

## Going live on GitHub Pages
1. On GitHub, create a public repo named exactly `chanoism.github.io`.
2. Upload all these files (Add file → Upload files), keeping the `images` folder.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)` → Save.
4. In a minute or two it's live at https://chanoism.github.io

## Custom domain (optional)
Buy a domain, add it under Settings → Pages → Custom domain, then follow GitHub's DNS instructions
(A records to GitHub's IPs, or a CNAME for `www`). Tick "Enforce HTTPS" once it's available.
