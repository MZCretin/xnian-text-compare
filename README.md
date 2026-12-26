# Text Compare

Compare two texts online by word, character or line. Highlight insertions and deletions, ignore case and review revisions locally in your browser.

**[Try the live online demo](https://xnian.app/text/text-compare/?utm_source=github&utm_medium=referral&utm_campaign=text_compare)**

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:4321/. Use `npm run build` to generate a static site in `dist/`.

## How to use the Text Compare

1. **Try it.** Paste both versions and choose how to compare. Start with lines for longer drafts or characters for short edits and Chinese text.

## Frequently asked questions

### What do the highlighted sections mean?

Strikethrough marks removed text and underlining marks added text. Counts refer to contiguous change blocks. If comparison is too large, split the text into sections.

## License

[MIT](LICENSE). Third-party npm packages retain their own licenses.
