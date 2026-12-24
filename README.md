# Jarwal News | Cite a Story

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-1649cd.svg)](manifest.json)
[![Version](https://img.shields.io/badge/version-1.0.0-informational.svg)](CHANGELOG.md)

A free, open-source Chrome extension (Manifest V3) that helps readers,
students, bloggers and small publishers cite
[Jarwal News](https://jarwalnews.com) stories correctly.

Open any public story on JarwalNews.com, click the extension, and instantly
get a ready-to-paste citation in three formats — no account, no tracking, no
data leaving your browser.

## Features

- **HTML citation** — a ready-to-paste linked citation for websites and blogs,
  e.g. `<a href="https://jarwalnews.com/story-slug/">Headline</a>`
- **Markdown citation** — for GitHub, forums and documentation, with special
  characters in the headline safely escaped
- **Clean plain URL** — tracking parameters (`utm_*`, `fbclid`, `gclid`) are
  stripped automatically, so shared links stay clean
- **Automatic story detection** — when you open the popup on a Jarwal News
  story, the source URL and headline are filled in for you (the
  `| Jarwal News` suffix is removed from the link text)
- **Manual paste** — works with any pasted public `https://jarwalnews.com/`
  link, not only the current tab
- **Source validation** — only public HTTPS links on `jarwalnews.com` /
  `www.jarwalnews.com` are accepted, so citations always point at the real
  source
- **One-click copy** — with a keyboard fallback (`Ctrl+C` / `⌘C`) if the
  clipboard API is unavailable
- **Private by design** — the only permission requested is `activeTab`; see
  [Privacy](#privacy)

## Why

Correct source attribution keeps independent news sustainable. Readers who
share a story, students who cite it in coursework, and small publishers who
reference it all help the original reporting reach further — but writing a
correct citation by hand is fiddly. This tool makes citing a source one click
instead of manual copy-paste, so more writers credit the original reporting.

## Install

> The extension is not yet published on the Chrome Web Store. Until then,
> install it in developer mode from this repository (about one minute).

1. Clone or download this repository:
   `git clone https://github.com/Jarwalak/jarwal-news-cite-extension.git`
2. Open `chrome://extensions` in Chrome (or any Chromium browser such as
   Edge, Brave or Arc).
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this folder.
5. Pin **Jarwal News | Cite a Story** to the toolbar for one-click access.

To update later, pull the latest code and click the reload icon on the
extension card at `chrome://extensions`.

## Usage

1. Open a story on [JarwalNews.com](https://jarwalnews.com).
2. Click the extension icon. The **Source URL** and **Link text** fields are
   pre-filled from the tab; edit the link text if you want different anchor
   text.
3. Choose a format — **HTML**, **Markdown** or **URL** — and check the
   preview.
4. Click **Copy** and paste the citation into your article, post, notes or
   coursework.

Not on a story page? Paste any public JarwalNews.com link into the Source URL
field instead — tracking parameters are removed for you.

### What the popup looks like

The popup is a small, single-purpose panel (370 px wide) styled like the
Jarwal News site: the Jarwal News wordmark with a "CITE A STORY" label, a
status line, **Source URL** and **Link text** fields, a format selector
(HTML / Markdown / URL) beside a read-only **Preview** box, a blue **Copy**
button whose label follows the selected format, and a "Find a story" link
back to JarwalNews.com. A screenshot will be added here with the Chrome Web
Store listing.

## Privacy

- The extension requests only the `activeTab` permission.
- It reads the current tab's URL and title **only when you click the
  extension icon**.
- Everything runs locally in the popup. No data is sent anywhere, there is
  no analytics, no account and no background script.
- Clipboard access is used only to copy the citation you asked for.

## Development

No build step and no dependencies — the extension is plain HTML, CSS and
JavaScript (`manifest.json`, `popup.html`, `popup.js`).

Run the unit tests for the URL-cleaning logic with Node.js 18+:

```sh
node --test
```

The same tests run in GitHub Actions on every push and pull request
([.github/workflows/test.yml](.github/workflows/test.yml)).

## Contributing

Contributions are welcome — bug reports, feature ideas, documentation fixes
and code. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, and follow
our [Code of Conduct](CODE_OF_CONDUCT.md). For security issues, see
[SECURITY.md](SECURITY.md).

## Roadmap

- [ ] Publish on the Chrome Web Store (icons and listing copy in progress)
- [ ] Add popup screenshots to this README and the store listing
- [ ] Optional citation styles (e.g. APA / MLA style references with date)
- [ ] Firefox port (WebExtensions-compatible build)
- [ ] Localisation of the popup UI

Roadmap items are intentions, not promises or release dates.

## About Jarwal News

Jarwal News is an English-language digital news publisher based in Jaipur,
India, published by Jarwal Group — World, India, Jaipur and Rajasthan news,
plus Business, Technology and Sports. Facts. Trust. Truth.

- Website: https://jarwalnews.com
- Contact: contact@jarwalnews.com
- Maintainer: Ajay Kumar Jarwal ([@Jarwalak](https://github.com/Jarwalak))

## License

MIT — see [LICENSE](LICENSE).
