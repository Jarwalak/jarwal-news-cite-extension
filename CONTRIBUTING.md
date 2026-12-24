# Contributing

Thanks for your interest in Jarwal News | Cite a Story. This is a small,
single-purpose extension, and contributions of every size are welcome.

## Ways to contribute

- **Report a bug** using the bug report issue template.
- **Suggest a feature** using the feature request issue template.
- **Improve documentation** — README clarity, install steps, translations.
- **Submit code** — fixes and small, focused improvements.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) in all project
spaces. For security vulnerabilities, do **not** open a public issue — see
[SECURITY.md](SECURITY.md).

## Development setup

No build step and no dependencies. You need Chrome (or a Chromium browser)
and, for tests, Node.js 18 or newer.

1. Clone the repository.
2. Open `chrome://extensions`, enable **Developer mode**, click
   **Load unpacked** and select the repository folder.
3. After editing `popup.html` / `popup.js` / `manifest.json`, click the
   reload icon on the extension card and reopen the popup.

## Running tests

```sh
node --test
```

Please add or update tests when you change the URL-cleaning or citation
formatting logic in `popup.js`.

## Pull requests

- Keep each pull request focused on one change.
- Describe what changed and why; link the related issue if there is one.
- Keep the permission footprint minimal — new permissions need a clear
  justification, and `activeTab`-only is a deliberate design choice.
- Do not add analytics, tracking, remote code or network calls. The
  extension must keep working fully offline and locally.
- Match the existing code style (plain JavaScript, no frameworks, no build
  tooling) unless the change itself is about tooling and has been discussed
  in an issue first.

## Citation behaviour ground rules

- Only public HTTPS URLs on `jarwalnews.com` / `www.jarwalnews.com` may be
  cited. Do not weaken this validation.
- Tracking parameters (`utm_*`, `fbclid`, `gclid`) must keep being stripped.
- Generated HTML/Markdown must escape user-edited link text correctly.

## License

By contributing, you agree that your contributions will be licensed under
the project's [MIT License](LICENSE).
