# JSON Formatter & Validator

A Chrome (Manifest V3) extension that formats, validates, and minifies JSON with
live syntax highlighting and precise error locations. Fully offline — no data
leaves your browser.

![screenshot](screenshot.png)

## Features

- Format (pretty-print) or minify JSON in one click
- Syntax highlighting via a custom tokenizer
- Friendly validation: pinpoints the exact line and column of invalid JSON
- Char + key count; remembers your last input across sessions
- Vanilla JS, zero dependencies

## Tech

Manifest V3, popup-only (no content scripts, no host permissions), `chrome.storage`
for session persistence.

## Load locally

1. `chrome://extensions` → enable **Developer mode**
2. **Load unpacked** → select this folder
3. Or open `demo.html` in a browser to see it without installing
