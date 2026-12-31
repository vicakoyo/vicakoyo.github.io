# vicakoyo.github.io

Professional portfolio of Victor Akoyo: Operations, Supply Chain, Quality and Process Improvement.

## Add a showcase video

The Operations & Automation Showcase is driven by the `SHOWCASE_VIDEOS` array in `assets/showcase-videos.js`.

1. Download the YouTube poster from `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`.
2. Crop it to 16:9, compress it to WebP at about 50 to 150 KB, and save it in `assets/thumbnails/`.
3. Add one object to `SHOWCASE_VIDEOS` with `id`, `youtubeId`, `videoTitle`, `title`, `thumbnail`, `problem`, `solution`, `impact` and `tools`.
4. Copy the matching featured or card markup in `index.html` so the showcase still reads correctly if JavaScript does not run.

The first item with `featured: true` is the large player. Every later item appears in the card grid. Do not commit MP4 files. Videos stay on YouTube and load only after a visitor presses play.
