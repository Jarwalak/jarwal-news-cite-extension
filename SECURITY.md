# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.0.x   | ✅        |

Only the latest release receives security fixes.

## Reporting a vulnerability

Please report security issues privately — do not open a public GitHub issue
for a vulnerability.

- Email: **contact@jarwalnews.com** with the subject line
  `Security: jarwal-news-cite-extension`
- Include: a description of the issue, steps to reproduce, the extension
  version, and your browser version.

You can expect an acknowledgement within a few days. Once a fix is released,
we are happy to credit you in the changelog unless you prefer to stay
anonymous.

## Security design notes

- The extension requests only the `activeTab` permission and reads the
  current tab's URL/title only when the user clicks the extension icon.
- There is no background script, no network access, no analytics and no
  remote code; all logic runs locally in the popup.
- Cited URLs are validated to be public HTTPS links on `jarwalnews.com` /
  `www.jarwalnews.com` (credentials in URLs are rejected), and generated
  HTML/Markdown escapes user-edited link text.
