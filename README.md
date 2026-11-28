<!-- SITHOND PROJECT README -->

<div align="center">

<sub>SITHOND / PROJECTS</sub>

<br>

<img src="assets/logo.svg" width="96" alt="ShikiRIP Cinema logo">

# ShikiRIP Cinema

**A browser extension that brings online anime watching back to Shikimori.**

[![Release](https://img.shields.io/github/v/release/SitHond/shikicinema?style=flat-square&color=A39AF5&label=release)](https://github.com/SitHond/shikicinema/releases)
[![License](https://img.shields.io/github/license/SitHond/shikicinema?style=flat-square&color=A39AF5)](LICENSE)
[![Stars](https://img.shields.io/github/stars/SitHond/shikicinema?style=flat-square&color=A39AF5)](https://github.com/SitHond/shikicinema/stargazers)
![Status](https://img.shields.io/badge/status-active-6FAE83?style=flat-square)

<br>

[![Website](https://img.shields.io/badge/Website-sithond.com-14151B?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://sithond.com)
[![Discord](https://img.shields.io/badge/Join_Community-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/GdQ68QhWaB)
[![Download](https://img.shields.io/badge/Download-Releases-14151B?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SitHond/shikicinema/releases/latest)

<br>

[Overview](#overview) ·
[Features](#features) ·
[Installation](#installation) ·
[FAQ](#faq) ·
[Privacy Policy](#privacy-policy) ·
[Community](#community)

[English](README.md) · [Русский](README.ru.md)

</div>

---

## Overview

A fork of Shikicinema: a browser extension that brings back online anime watching on [Shikimori](https://shikimori.rip), with watch-progress tracking and the ability to add videos.

> [!NOTE]
> This is a fork of [`Smarthard/shikicinema`](https://github.com/Smarthard/shikicinema). The original BSD 2-Clause license is kept in [`LICENSE`](LICENSE); a separate fork notice is in [`FORK_NOTICE.md`](FORK_NOTICE.md).

<div align="center">

<img src="assets/screenshots/player.png" width="900" alt="Player on an anime page">

<sub>The player on a Shikimori anime page</sub>

</div>

## Features

- **Player right on the title page** on Shikimori, plus a full player inside the extension.
- **Three video archives**: its own archive carefully migrated from the Shikimori database dump, plus [Smarthard.net](https://smarthard.net) and [Kodik](https://kodik.biz) as additional sources.
- **Watch tracking** — episode progress goes to your Shikimori list.
- **Adding videos** to the main archive by users, just as it used to work on Shikimori.
- **Dubs, subtitles and original audio** with a choice of team and player.
- **Your own settings**: language, theme, Shikimori domain, player domain filter, video type display.
- **Sync across devices** via `storage.sync`, without requesting a new token.

## Installation

### Download

If you just want to use the add-on:

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-14151B?style=for-the-badge&logo=googlechrome&logoColor=A39AF5)](https://chromewebstore.google.com/detail/lpimjpdjgfjjfpfmgbmdaembghofocdh?utm_source=item-share-cb)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-14151B?style=for-the-badge&logo=firefoxbrowser&logoColor=A39AF5)](https://addons.mozilla.org/firefox/addon/shikirip-cinema)

Builds are also published on the [Releases](https://github.com/SitHond/shikicinema/releases/latest) page.

### Requirements

To test from source you need:

- [Node.js and npm](https://nodejs.org/)
- [Angular CLI](https://www.npmjs.com/package/@angular/cli)
- Your browser

### Build from source

```bash
git clone https://github.com/SitHond/shikicinema.git
cd shikicinema
```

1. Install dependencies: `npm run install-deps` or `npm install`.
2. Create `.env`: copy `.env.example` to `.env` and fill in the tokens your build needs. For a dev run without authorization the OAuth fields can stay empty.
3. Start the dev server: `npm start`. It uses the Angular dev server directly on `http://127.0.0.1:8100/`, because `ionic serve` hangs on the connectivity check on some systems.

If you need the Ionic wrapper specifically, there is a fallback: `npm run start:ionic`.

Useful commands:

- `npm run set-env` — generate `src/environments/environment.ts` and `environment.prod.ts` from `.env`;
- `npm run build` — development build of the extension;
- `npm run build:prod`, `npm run bundle` or `npm run release` — production build of the extension;
- `npm run watch` — build the UI in watch mode.

A fully functional build uses the variables from `.env.example`: `KODIK_API_URI`, `KODIK_AUTH_TOKEN`, `SHIKIMORI_API_URI`, `SHIKIMORI_FALLBACK_API_URI`, `SHIKIMORI_CLIENT_ID`, `SHIKIMORI_CLIENT_SECRET`, `SHIKIMORI_REDIRECT_URI`, `SHIKIMORI_EPISODE_NOTIFICATION_TOKEN`, `SMARTHARD_API_URI`, `SMARTHARD_FALLBACK_API_URI`, `SMARTHARD_CLIENT_ID`, `SMARTHARD_CLIENT_SECRET`, `SITHOND_API_URI`, `SITHOND_CLIENT_ID`, `SITHOND_CLIENT_SECRET`, `PLATFORM_TARGET`.

For the Shikimori OAuth application, set the Redirect URI in the settings UI to `urn:ietf:wg:oauth:2.0:oob`. The same value must be in `SHIKIMORI_REDIRECT_URI` in `.env`.

### Loading a temporary extension in Chrome

1. Go to `chrome://extensions`.
2. Enable developer mode.
3. Click **Load unpacked**.
4. Select the `shikirip-cinema` directory.

That's it — you can test it.

### Local upload server

For development you can run a compatible local video archive server:

```sh
npm run server:upload
```

By default it listens on `http://127.0.0.1:8787` and stores records in `data/shikivideos.json`. To run the front end and the server together:

```sh
npm run dev:with-upload
```

For the local server, use in `.env`:

```env
SITHOND_API_URI=http://127.0.0.1:8787
SITHOND_CLIENT_ID=local-dev
SITHOND_CLIENT_SECRET=local-dev
```

Supported endpoints: `PUT /oauth/token`, `GET /api/shikivideos/:animeId`, `GET /api/shikivideos/search`, `POST /api/shikivideos`.

## Usage

<div align="center">

<img src="assets/screenshots/settings.png" width="900" alt="Extension settings">

<sub>Extension settings: language, theme, Shikimori domain, domain filter (Russian UI)</sub>

</div>

## FAQ

### Why use Shikicinema

Shikicinema has its own video archive, carefully migrated from the Shikimori database dump. The main archive holds a huge number of videos for both old and new, still-airing anime. Users can add new videos to the main archive themselves, just as before.

ShikiRIP Cinema also uses [Smarthard.net](https://smarthard.net) and [Kodik](https://kodik.biz) as additional sources. The Kodik database updates on its own, which makes it handy for watching ongoing series.

### Shikicinema's shortcomings

The Kodik integration still has issues — in some cases anime seasons get mixed up. The Kodik developers promised to make changes to prevent this. Until then the main archive remains the best option, though it lacks steady updates for ongoing series — something the bots that used to update the Shikimori database could fix.

Rewriting those bots for ShikiRIP Cinema (more precisely, for the video archive server) shouldn't be hard, so if you know people who used to upload videos, please point them to this project. I'd be very grateful.

### Where are videos uploaded

To the project's main server: [sithond.com](https://sithond.com).

### Which videos can be uploaded

Ones that belong to the selected title, i.e. videos with dubs, subtitles or the original. Keep in mind that hosting sites have different restrictions. For example, Smotretanime went fully paid, and Myvi was recently blocked by Roskomnadzor. Sibnet and YouTube are still the best options.

### Rx-rated uploads

No restrictions, as long as the title has a page on Shikimori.

### What user information is stored on the server

Read the [Privacy Policy](#privacy-policy).

### API for getting the video list

[Documentation](https://api.sithond.com/). Free to use.

### Getting OAuth2 access

You'll need an account on our server in any case, so first contact us by email (listed in the footer).

## Disclaimer

May contain 18+ content.

## For copyright holders

ShikiRIP Cinema and sithond.com do not hold physical (or any other) copies of the video materials provided; they only aggregate links from open sources intended for private home viewing. If you are a copyright holder or their official representative and have found materials that infringe your copyright, please write to fms@shond.ru with certified copies of documents confirming your rights.

## Privacy Policy

- ShikiRIP Cinema does **NOT** collect information about users or their actions;
- ShikiRIP Cinema may collect player performance information for statistics **ONLY WITH** the user's permission;
- ShikiRIP Cinema does **NOT** share information about users or their actions with third parties;
- ShikiRIP Cinema uses three video archives: the [main one](https://sithond.com), [Smarthard.net](https://smarthard.net) and the [Kodik](https://kodik.biz) database;
  - the main archive (sithond.com) is owned by the ShikiRIP Cinema developer;
  - Smarthard.net is an additional archive by a third-party developer;
  - the Kodik database is a third-party resource;
- Uploading videos to the main archive uses the user's Shikimori ID to prevent abuse of this feature;
- For convenience across devices, the browser `storage.sync` API is used, which syncs with Shikimori without requesting a new access token;
- Episode watch information is stored on the user's device to track their preferences automatically;
- User requests to Shikimori and to the video archives are encrypted over HTTPS.

## Technologies

![Angular](https://img.shields.io/badge/Angular-14151B?style=flat-square&logo=angular&logoColor=A39AF5)
![Ionic](https://img.shields.io/badge/Ionic-14151B?style=flat-square&logo=ionic&logoColor=A39AF5)
![TypeScript](https://img.shields.io/badge/TypeScript-14151B?style=flat-square&logo=typescript&logoColor=A39AF5)
![Chrome](https://img.shields.io/badge/Chrome-14151B?style=flat-square&logo=googlechrome&logoColor=A39AF5)
![Firefox](https://img.shields.io/badge/Firefox-14151B?style=flat-square&logo=firefoxbrowser&logoColor=A39AF5)

## Community

<div align="center">

### SitHond Community

**All projects. One community.**

The central community for all SitHond projects,
experiments, software, and games.

Discuss development, suggest new features,
get help, share feedback, and follow future releases.

[![Join Discord](https://img.shields.io/badge/Join_the_Community-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/GdQ68QhWaB)

[Website](https://sithond.com) ·
[GitHub](https://github.com/SitHond) ·
[Discord](https://discord.gg/GdQ68QhWaB)

</div>

## Contributing

Contributions, suggestions, and feedback are welcome.

- Report bugs through [GitHub Issues](https://github.com/SitHond/shikicinema/issues).
- Discuss ideas in the Discord community.
- Submit pull requests for improvements.

## License

BSD 2-Clause — see the [LICENSE](LICENSE) file. This is a fork of [`Smarthard/shikicinema`](https://github.com/Smarthard/shikicinema); details in [FORK_NOTICE.md](FORK_NOTICE.md).

---

<div align="center">

<sub>PART OF THE SITHOND ECOSYSTEM</sub>

### sithond.

**Simple by design. Built with curiosity.**

[Website](https://sithond.com) ·
[GitHub](https://github.com/SitHond) ·
[Discord](https://discord.gg/GdQ68QhWaB)

<sub>Made with curiosity by SitHond.</sub>

</div>
