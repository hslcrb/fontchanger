# Independent development journal

Baseline: 8122d58603e174a6255abed034245b8c5b08b86c. This change adds documentation only, with a restricted heading/paragraph Markdown grammar and a dependency-free JSX static renderer. The generated file is a build artifact, never a second editorial source. The palette is adapted from the existing Compose theme. No font binaries are redistributed.

Executed in the JavaScript connector runtime against the exact source and generator function: all languages; deterministic; changed Markdown changes output; missing language rejected; HTML rejected. These five assertions passed, not an Android or TypeScript compiler test. For the current local build, use the pinned npm command and test entry point in the 2026-12-05 review receipt below. The generated static page is dist/index.html. No GitHub Actions or deployment.

Limits: source history and device tests remain partial; APK and restore were not executed in the connector runtime. README, manifest, Gradle and restoration UI disagree on capability and success reporting; no production behavior changed. Next: compile and render in an authorized local environment, test real fonts on owned devices, inspect upstream license files, complete every historical patch and visual comparison.

## Actual independent build and test receipt

Tested a four-file manually reconstructed source mirror of ec200340987bf8293a6c3f7eb0a6ee4754bd0a94 in a local Linux container, not a full Git checkout. Git blob hashes matched all source files and regenerated TSX exactly:
- generate.mjs c57cf3652cf8762f1b3582cfdbbd4f491de1df3a
- runtime.ts e1de8d12a8dafbec2c954b51efa96f57f3eecf5c
- render.ts 2489fd4854aa587e21c0ba571318fb0d0b4d7fc1
- integrated-history.md 738c6593887712d9e8d3add45dd60cec43d1b2ce
- history.generated.tsx d760e2f3c5a1fde074564b5903603ce6db6076ff

Node v22.16.0 / tsc 5.8.3. From docs/history:
- node generate.mjs; node generate.mjs --check; tsc --jsx react --jsxFactory h --target es2022 --module commonjs --strict --outDir dist history.generated.tsx runtime.ts render.ts; node dist/render.js · exit 0.
- dist/index.html: 8527 bytes; SHA-256 ebd34aa57edd7add088649049cf34a1cab95e7ec66f83d4e5c18227c3b4bc63a.
- Renderer escaping, external link and tag rejection assertions: 3/3.
- Appended newline to generated TSX: --check exited 1, Error: stale generated TSX.
- Edited English Markdown, generated/compiled/rendered; mutation visible in HTML. Removed JA section: generator exit 1, Error: incomplete language. Restored original source, repeated build, identical output SHA-256.
- Chromium Playwright file:// navigation failed, exit 1: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at file:///tmp/p16-docs/docs/history/dist/index.html. No administrator restriction changed. Separate in-memory HTML fixture via page.set_content: 360/768/1440px, dark/light, six combinations passed DOM count (3 articles/12 sections), horizontal overflow and first two Tab focus targets. This is not real URL navigation, screen-reader, contrast or Android visual certification.
- Native APK/device/recovery still blocked: no SDK environment, adb or Gradle command. No system modification executed. Local independent build passes within mirror scope only.

The first draft PR is https://github.com/hslcrb/fontchanger/pull/1. The full repository clone, independent clean-toolchain installation, external license texts and exhaustive historical/visual evidence are not verified. This receipt supersedes the earlier NOT_RUN compiler note.


## 2026-12-05 P16 review receipt

Base: 969e7eb040a6d25fb0071699782492f18326d852. The Markdown now carries the native language headings and document title. The Korean source section count sets the expected count for all three languages; the count is not hardcoded. Stable lowercase language IDs and links remain unchanged. Added `docs/history/test.mjs` using Node's built-in test runner. Android code is unchanged.

Executed in a local Linux documentation mirror (not a full checkout) under Node v22.16.0 and npm 10.9.2. Before editing, Markdown, runtime.ts and render.ts Git blob hashes matched main. Git remote access was unavailable (DNS resolution failed). The first offline package lookup, `npm exec --offline --yes -p typescript@5.8.3 -- tsc --version`, failed with ENOTCACHED. For the subsequent test the preinstalled TypeScript 5.8.3 package was linked into the mirror's local node_modules, including .bin/tsc; clean registry installation is not verified. No local dependency files are committed.

From docs/history:
- `node generate.mjs` and `node generate.mjs --check`: exit 0.
- `node --test test.mjs`: 9 tests passed, 0 failed. Covers deterministic output, native labels, 1/2/5 sections, mismatches, invalid languages and markup, source edits, U+2014, and CLI drift detection.
- `npx --offline --yes -p typescript@5.8.3 -- tsc --version`: 5.8.3.
- `npm_config_offline=true npx --yes -p typescript@5.8.3 -- tsc --jsx react --jsxFactory h --target es2022 --module commonjs --strict --outDir dist history.generated.tsx runtime.ts render.ts`: exit 0 (strict compilation).
- `node dist/render.js`: exit 0; HTML 8545 bytes, SHA-256 319216b29bec24a33aba12157fa97fa178d6f7db1a355bd02dda3fe53ec9f239.
- Python HTMLParser assertions: 3 articles with 4 sections each and native headings; U+2014 scan of source, generator, generated TSX, tests, runtime, renderer and rendered HTML: 0 occurrences.

For clean reproduction with registry access, use `npx --yes -p typescript@5.8.3 -- tsc --jsx react --jsxFactory h --target es2022 --module commonjs --strict --outDir dist history.generated.tsx runtime.ts render.ts` without the offline environment variable. No APK/device tests or fresh browser certification were performed.
