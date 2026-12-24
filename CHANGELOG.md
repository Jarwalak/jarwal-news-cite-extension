# Changelog

All notable changes to Jarwal News | Cite a Story are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Extension icons (16/32/48/128 px) generated from the official Jarwal News
  logo, plus manifest description, homepage URL and toolbar title.
- Project documentation: expanded README, CONTRIBUTING, SECURITY and
  Code of Conduct, GitHub issue and pull request templates.
- Unit tests for the URL-cleaning logic and a GitHub Actions test workflow.

### Fixed

- Popup now has a document title, language attribute and labelled controls
  for accessibility; the copy button shows a disabled state.
- Popup script no longer assumes the `chrome.*` APIs exist, and format
  changes are handled via both `input` and `change` events.

## [1.0.0] - 2026-12-24

### Added

- Initial public release as a Manifest V3 Chrome extension.
- One-click citations for public JarwalNews.com stories in three formats:
  HTML, Markdown and clean plain URL.
- Automatic detection of the current tab's story URL and headline, with the
  `| Jarwal News` suffix trimmed from the link text.
- Tracking-parameter stripping (`utm_*`, `fbclid`, `gclid`) from cited URLs.
- Source validation: only public HTTPS links on `jarwalnews.com` /
  `www.jarwalnews.com` are accepted.
- Clipboard copy with a keyboard fallback.
- Privacy-first design: `activeTab` permission only, everything runs
  locally, no data collection.
