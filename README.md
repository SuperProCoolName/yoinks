# yoinks

Use [plunk](https://github.com/SuperProCoolName/plunk), it's the same but faster and more convenient
___

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo-light.svg" alt="yoinks" width="288">
</picture>

yoink any video. paste. yoink. done.

Download videos from YouTube, X/Twitter, Instagram, Threads, TikTok and
1,800+ other sites — right from your terminal. Paste a url, pick a
resolution (or audio-only mp3), done. No popups, no fake download buttons,
no sketchy redirects.

<img src="assets/home.png" alt="yoinks home screen — paste a link and hit yoink" width="100%">

## Install

```sh
npm install -g yoinks
```

Or try it without installing anything:

```sh
npx yoinks
```

Requires Node 18+. Everything else (yt-dlp, ffmpeg) is fetched or bundled
automatically.

## Usage

```sh
$ yoinks https://youtu.be/dQw4w9WgXcQ    # straight to the format picker
$ yoinks                                 # prompts for a url
$ yoinks --theme light                   # force the light palette
$ yoinks --update                        # refresh the bundled yt-dlp now
$ yoinks --cookies none                  # download signed out
$ yoinks --out D:\Video                  # save somewhere else, and remember it
```

To save a clip, press `c` in the format picker, enter a range such as
`1:20:00-1:22:30`, then press Enter and choose a quality. You can also start
with `yoinks --cut 1:20:00-1:22:30 "URL"`. Times accept seconds, M:SS or
H:MM:SS. Apply an empty range for the whole video. Clipping uses FFmpeg
to cut at the requested times. The filename includes both times in seconds.

Some links need you to be logged in: private accounts, stories, anything
age-gated, and — more and more often — ordinary Instagram posts. So yoinks
signs in as you by default: it finds an installed browser (Firefox first,
since Chromium browsers encrypt their cookie store on macOS and Windows)
and lets yt-dlp borrow its cookies. The footer names the browser in use.
If borrowed cookies turn out to be unusable — locked profile, encrypted
store, a site that rejects them — it quietly carries on signed out rather
than failing the download. Errors that signing out can't fix (no network,
a deleted video, a site that wants an account) are shown straight away
instead of being tried twice.

YouTube is the one exception: automatic sign-in skips it. YouTube rotates
the cookies of a signed-in session constantly, so a running browser's jar
is usually stale by the time yt-dlp reads it, and the player answers
“The page needs to be reloaded” for a video that downloads fine signed
out. Pinning a browser with `--cookies firefox` still covers YouTube —
that one is a deliberate choice, and age-gated videos need it. When a
video turns out to need an account that wasn't brought along, the error
screen offers `c` to retry right away with your browser's cookies.

Use `--cookies firefox` (or `chrome`, `brave`, `edge`, `safari`, …) to pin
a specific browser, `--cookies none` to stay signed out, and
`--cookies auto` to go back to picking automatically — or press `^g` on
the start screen to step through auto, off and every installed browser.
Whatever you choose is remembered in `~/.config/yoinks/config.json`.

yoinks takes over the terminal (full-screen, centered — and restores your
scrollback on exit). Pick a format with ↑/↓ (or j/k, or number keys) and
hit enter. `esc` goes back, `^c` quits. Or just use the mouse — the yoink
button, the format list and the footer hints are all clickable, and
clicking the logo takes you back home. The file path is printed to your
terminal when you're done, and `o` on the finished screen opens the folder
in your file manager (Finder highlights the file itself). Single-key
shortcuts work on the Russian layout too — `щ` opens the folder just like
`o`, and `о`/`л` move through the list like `j`/`k`.

Files land in this machine's downloads folder — the real one, taken from
Windows' known-folder record or the desktop's `XDG_DOWNLOAD_DIR`, so a
folder that was moved, redirected into OneDrive or localised (Загрузки,
Téléchargements) still works. `--out <folder>` sends them somewhere else
and is remembered; `--out auto` hands the choice back. A folder that
doesn't exist yet is created, and the footer names the folder whenever it
isn't the default one.

The default `auto` theme uses your terminal's own foreground and background,
so it follows light and dark terminal themes without guessing. Press `^t` or
click the theme control in the footer to cycle through `auto`, `light`, and
`dark` for the current session. Use `--theme auto`, `--theme light`, or
`--theme dark` to choose the starting theme for one launch.

<img src="assets/download-options.png" alt="yoinks format picker — resolutions with estimated file sizes, plus audio-only mp3" width="100%">

## How it works

- Powered by [yt-dlp](https://github.com/yt-dlp/yt-dlp). On first run,
  yoinks downloads the standalone yt-dlp binary to `~/.yoinks/bin` —
  no Python required. That copy always comes first; a yt-dlp of your own
  on PATH is used only while yoinks has none, since distro packages are
  often months behind the sites they download from.
- That downloaded copy refreshes itself in the background roughly once a
  week, because sites break old yt-dlp builds faster than anyone updates
  them by hand. `yoinks --update` does it on demand. A yt-dlp you installed
  yourself is never overwritten — update it however you installed it.
- Fragmented streams (YouTube, HLS) are fetched four fragments at a time,
  which gets around per-connection throttling.
- ffmpeg (needed for merging high-res streams and mp3 extraction) is found
  on your PATH, with `ffmpeg-static` as a bundled fallback. It is looked up
  before the format list is built, so on a machine without it the list only
  offers what can be downloaded as one finished file, and the footer says
  what is missing — instead of failing halfway through a download.
- The UI is [Ink](https://github.com/vadimdemedes/ink) — React for the
  terminal.

## Development

```sh
npm install
npm run build        # bundle to dist/ with tsup
npm run dev          # rebuild on change
node dist/cli.js <url>
npm run typecheck
```

To try it as a global command without publishing: `npm link`, then run
`yoinks` anywhere.

## Roadmap

1. [x] Save a time range in the current downloader.
2. [ ] Choose the new app's name and create its own repository and README.
3. [ ] Build the Windows app in Rust. Port the existing download and clip
   workflows, and measure startup and download times on the same inputs.
4. [ ] Check free space on the destination drive in the Rust app, allowing
   for clips and temporary media files. Package and test the portable build.

## A note on fair use

yoinks is a personal-archiving tool. Downloading content may violate a
platform's terms of service — only download what you have the right to
keep, and be excellent to creators.

## License

[MIT](LICENSE)
