# Backup video site

Design preview of a free backup video site for [M@ Land](https://www.youtube.com/@handlesareweird).

Made in Osaka

## Change the site name

Change `name` in `site-config.js`. This is the only place needed to rename the website. It updates the home page, watch page, header, footer, and browser titles in English and Japanese. The same file controls the YouTube trailer and the list of public media links.

## Current preview

Every library video currently uses a placeholder source: a public-domain NASA sample from [NASA Orion Resource Reel](https://archive.org/details/NASA-Orion-Resource-Reel), marked as public domain on Internet Archive. Thumbnails are local copies of M@ Land's public YouTube thumbnails, stored in the `thumbnails` folder. Only public videos are listed. The channel trailer at the top of the home page is embedded directly from YouTube.

## Update the catalog

Edit `videos.json`. No build step is required.

1. To add a video, copy an existing entry in `videos` and change its fields. Use a unique `id`. Set `category` to `music` or `other`, and `format` to `video` or `short`. Set `orientation` to `horizontal` or `vertical`.
2. Set `source.url` to the direct Internet Archive MP4 URL and set `source.status` to `ready`. Remove the placeholder `source.note`.
3. Optionally add `titleJa`, `description`, `descriptionJa`, `tags`, or `series`.
4. The library displays full-length videos and Shorts in separate panels, newest first by their `published` date. Both panels use the same search and filters. On smaller screens, tabs switch between the two groups. For Shorts, use a portrait thumbnail; existing portrait thumbnails are in `thumbnails/portrait`.
5. For a new video, save its thumbnail in `thumbnails` with an English filename and set `thumbnail` to that relative path, such as `thumbnails/my-video.webp`. Remove any entry and its unused thumbnail to stop showing that video.
6. Commit and push the change. GitHub Pages publishes the root of the `main` branch.

## Launch after review

1. Replace every placeholder video source and confirm playback and downloads.
2. Confirm that every thumbnail is stored locally in this repository so the backup site does not depend on YouTube thumbnails.
3. Set the top-level `preview` field to `false` to hide the preview banner.
4. Remove the `noindex` robots meta tag from `index.html` and `watch.html` if the site should appear in search engines.
5. Link to the site from App House or YouTube after the design is approved.

## Preview locally

Run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`. The catalog is loaded with JavaScript, so opening the HTML file directly will not load it.

The default language is English. Add `?lang=ja` to a URL to open the Japanese version.
