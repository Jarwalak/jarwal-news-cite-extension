'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { clean, escapeMarkdown, headlineFromTitle } = require('../popup.js');

test('clean accepts a public Jarwal News story URL', () => {
  assert.equal(
    clean('https://jarwalnews.com/jaipur-news-today/'),
    'https://jarwalnews.com/jaipur-news-today/'
  );
  assert.equal(
    clean('https://www.jarwalnews.com/story/'),
    'https://www.jarwalnews.com/story/'
  );
});

test('clean strips tracking parameters but keeps others', () => {
  assert.equal(
    clean('https://jarwalnews.com/story/?utm_source=x&utm_medium=social&fbclid=abc&gclid=def&page=2'),
    'https://jarwalnews.com/story/?page=2'
  );
});

test('clean rejects non-Jarwal-News and non-HTTPS URLs', () => {
  assert.equal(clean('https://example.com/story/'), '');
  assert.equal(clean('http://jarwalnews.com/story/'), '');
  assert.equal(clean('https://jarwalnews.com.evil.example/story/'), '');
  assert.equal(clean('https://sub.jarwalnews.com/story/'), '');
});

test('clean rejects URLs with embedded credentials', () => {
  assert.equal(clean('https://user:pass@jarwalnews.com/story/'), '');
});

test('clean rejects garbage input', () => {
  assert.equal(clean(''), '');
  assert.equal(clean('not a url'), '');
  assert.equal(clean(undefined), '');
  assert.equal(clean(null), '');
});

test('escapeMarkdown escapes link-breaking characters', () => {
  assert.equal(escapeMarkdown('News [live] *update*'), 'News \\[live\\] \\*update\\*');
  assert.equal(escapeMarkdown('Plain headline'), 'Plain headline');
});

test('headlineFromTitle removes the site-name suffix', () => {
  assert.equal(headlineFromTitle('Jaipur rain alert | Jarwal News'), 'Jaipur rain alert');
  assert.equal(headlineFromTitle('Sensex today — Jarwal News'), 'Sensex today');
  assert.equal(headlineFromTitle('No suffix here'), 'No suffix here');
});
