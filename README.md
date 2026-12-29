# M@ Land Videos

Design preview of a free backup video site for [M@ Land](https://www.youtube.com/@handlesareweird).

Made in Osaka

## Current preview

Every video currently uses a placeholder source: a public-domain NASA sample from [NASA Orion Resource Reel](https://archive.org/details/NASA-Orion-Resource-Reel), marked as public domain on Internet Archive. Thumbnails come from M@ Land's public YouTube videos. Only public videos are listed.

## Update the catalog

Edit `videos.json`. No build step is required.

1. To add a video, copy an existing entry in `videos` and change its fields. Use a unique `id`. Set `category` to `music` or `other`, and `format` to `video` or `short`. Set `orientation` to `horizontal` or `vertical`.
2. Set `source.url` to the direct Internet Archive MP4 URL and set `source.status` to `ready`. Remove the placeholder `source.note`.
3. Optionally add `titleJa`, `description`, `descriptionJa`, `tags`, or `series`.
4. To change the featured videos at the top, edit the three IDs in `featured`. The library displays videos in the order listed in `videos`.
5. Remove any entry to stop showing that video.
6. Commit and push the change. GitHub Pages publishes the root of the `main` branch.

## Launch after review

1. Replace every placeholder video source and confirm playback and downloads.
2. Replace YouTube thumbnails with copies hosted on Internet Archive so the backup site remains independent of YouTube.
3. Set the top-level `preview` field to `false` to hide the preview banner.
4. Remove the `noindex` robots meta tag from `index.html` and `watch.html` if the site should appear in search engines.
5. Link to the site from App House or YouTube after the design is approved.

## Preview locally

Run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`. The catalog is loaded with JavaScript, so opening the HTML file directly will not load it.

The default language is English. Add `?lang=ja` to a URL to open the Japanese version.
