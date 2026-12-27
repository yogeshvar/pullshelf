# Pullshelf Blood experiment

Read [the original functions](../electron/shelfText.ts) beside [main.blood](main.blood).
Try this from the repository root with Blood 0.0.24 and Node 26. The helper tests need no npm dependencies.

```sh
npm run test:blood
printf '\n## My  first note\nsecond line' | native/bin/ShelfText title
printf '\n## My  first note\nsecond line' | native/bin/ShelfText preview
node blood/compare.mjs --bench
```

The title is `My  first note`. The preview is `## My first note second line`.
Change the default title in Blood and rerun the tests to see which behavior depends on it.

## Follow a note edit

1. [notes.ts](../electron/notes.ts) calls `titleFromBody` on save unless you manually named the note.
2. For the Blood build, [electron.vite.config.ts](../electron.vite.config.ts) redirects the formatter import to [text.ts](text.ts). The adapter sends text through stdin. The arguments contain only the operation and byte count.
3. In Blood, `provide` supplies system I/O, `?` propagates errors and `??` supplies a default. A plain `let` can change. The loop advances by UTF-8 bytes because Blood slices strings by byte offset.
4. The adapter checks for complete output and applies the original JavaScript length limit. Invalid UTF-16 or a failed helper in Electron uses the original formatter. SQLite and Markdown storage stay unchanged.

Clipboard text follows the same path through `previewOf` after the existing privacy checks.
The benchmark includes synchronous process startup on every call. It measures formatter latency only.

## Apple Silicon Mac

Use a native arm64 terminal with Blood, Node 26 and Xcode command line tools installed.

```sh
npm ci
npm run typecheck
npm run test:coverage
npm run package:blood -- --dir
release/blood/mac-arm64/Pullshelf.app/Contents/MacOS/Pullshelf --user-data-dir="$(mktemp -d)"
```

Quit any running Pullshelf first. Use sample data. Try both examples above in Notes and Clipboard.
Check for ShelfText warnings in the terminal. Run `npm run package:blood` to produce the experimental zip in `release/blood/`.
The regular `npm run package` builds the TypeScript version in `release/`. Both use the same app identity and version.
