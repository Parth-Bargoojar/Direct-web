# Direct

**Delete Instagram. Keep your people.**

Direct is a small, unofficial Android app that keeps your Instagram DMs, stories and follow requests, and leaves out Reels, the home feed and Explore. This repository holds its download website and the app file.

![The Direct website, with a phone showing a short list of messages](.github/preview.png)

**[Visit the website](https://getdirect.vercel.app/)** or **[download the APK](https://getdirect.vercel.app/direct.apk)** (free, Android 8 or newer)

> Delete only the Instagram app, not your account. Direct needs your account to show your messages.

## What stays and what goes

| Stays | Goes |
|---|---|
| Messages | Reels |
| Stories | Home feed |
| Follow requests | Explore |
| Search | Suggested posts |
| Profile | |

When a friend sends you a reel, that one still opens. Nothing plays after it.

## Install

1. Download the APK on your phone. If the browser says the file might be harmful, tap **Download anyway**. Browsers say this about any app from outside a store.
2. Open the file. The first time, Android asks you to allow installs from your browser. Allow it, go back and tap **Install**.
3. Open Direct and log in on Instagram's own page.

In Brazil, Indonesia, Singapore and Thailand, Android has extra checks for apps from outside a store and may stop the install.

## Privacy

- You type your password on Instagram's own page. Direct never reads it.
- Your login stays on your phone and is left out of backups.
- There is no Direct server and no analytics.

## Account risk

Direct shows Instagram's own website, as a browser does. Instagram doesn't endorse it, so some risk to your account remains.

## Run the website locally

It is plain HTML, CSS and JavaScript, with nothing to build. From this folder:

```sh
python -m http.server 4173
```

Then open `http://localhost:4173`.

| File | What it is |
|---|---|
| `index.html`, `style.css`, `script.js` | The website |
| `direct.apk` | The app |
| `404.html` | The "page not found" page |
| `share.png` | The picture shown when someone shares the link |
| `robots.txt`, `sitemap.xml` | Files for search engines |
| `_headers` | Download settings for Cloudflare Pages or Netlify. Vercel doesn't need it |
| `fonts/` | Figtree, under the [SIL Open Font License](fonts/OFL.txt) |

---

Unofficial. Not affiliated with Instagram or Meta.
