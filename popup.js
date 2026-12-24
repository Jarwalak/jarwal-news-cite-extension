'use strict';

/**
 * Validate and clean a Jarwal News story URL.
 * Only public HTTPS links on jarwalnews.com / www.jarwalnews.com are
 * accepted; tracking parameters (utm_*, fbclid, gclid) are stripped.
 * Returns the cleaned URL string, or '' when the input is not citable.
 */
function clean(raw) {
  try {
    const u = new URL(raw);
    if (
      u.protocol !== 'https:' ||
      !['jarwalnews.com', 'www.jarwalnews.com'].includes(u.host) ||
      u.username ||
      u.password
    ) {
      return '';
    }
    for (const k of [...u.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$)/i.test(k)) u.searchParams.delete(k);
    }
    return u.href;
  } catch {
    return '';
  }
}

/** Escape link text for use inside Markdown link syntax. */
function escapeMarkdown(label) {
  return Array.from(label, (c) => ('\\[]*_<>~`&'.includes(c) ? '\\' + c : c)).join('');
}

/** Strip the site-name suffix from a tab title to get the headline. */
function headlineFromTitle(title) {
  return title.replace(/\s+[|–—-]\s+Jarwal News$/i, '');
}

// Allow unit tests under Node.js without affecting the browser popup.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { clean, escapeMarkdown, headlineFromTitle };
}

if (typeof document !== 'undefined') {
  const el = (s) => document.querySelector(s);
  const url = el('#url');
  const titleField = el('#title');
  const format = el('#format');
  const out = el('#out');
  const copy = el('#copy');
  const note = el('#note');

  function render() {
    const href = clean(url.value);
    const label = titleField.value.trim();
    copy.disabled = !href || !label;
    copy.textContent = 'Copy ' + format.value;
    note.textContent = !href
      ? 'Paste a public https://jarwalnews.com/ link.'
      : !label
        ? 'Enter link text.'
        : 'Check the source and link text before copying.';
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    const md = '[' + escapeMarkdown(label) + '](<' + href + '>)';
    out.value = copy.disabled ? '' : [a.outerHTML, md, href][format.selectedIndex];
  }

  document.addEventListener('input', render);
  document.addEventListener('change', render);

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(out.value);
      note.textContent = 'Copied. Paste into your editor.';
    } catch {
      out.select();
      note.textContent = 'Press Ctrl+C or ⌘C to copy.';
    }
  });

  render();

  // Pre-fill from the current tab when it is a Jarwal News story.
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
    chrome.tabs
      .query({ active: true, currentWindow: true })
      .then(([tab]) => {
        const link = clean(tab && tab.url);
        if (!link || url.value) return;
        url.value = link;
        if (new URL(link).pathname !== '/' && tab.title) {
          titleField.value = headlineFromTitle(tab.title);
        }
        render();
      })
      .catch(() => {});
  }
}
