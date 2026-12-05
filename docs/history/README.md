# Build the independent history

From this directory (`docs/history`), with Node 22 and npm/npx available. TypeScript is pinned to 5.8.3; no global `tsc` installation is required. The first invocation needs npm registry access unless the exact package is already installed locally or cached.

```sh
node generate.mjs
node generate.mjs --check
node --test test.mjs
npx --yes -p typescript@5.8.3 -- tsc --jsx react --jsxFactory h --target es2022 --module commonjs --strict --outDir dist history.generated.tsx runtime.ts render.ts
node dist/render.js
```

Open dist/index.html locally. No Android runtime, external fonts, network requests or deployment are required by this page. Edit ../integrated-history.md, never the generated TSX. The renderer supports only known tags and local language anchors. This is an independent static JSX renderer, not a React/Android runtime integration.

The source uses `## 한국어`, `## English`, and `## 日本語`. The Korean section count is derived from Markdown, must be nonzero, and must match the English and Japanese section counts. Update all three languages together. Run `node --test test.mjs` and `node generate.mjs --check` before regeneration to detect drift in committed TSX; after editing Markdown, regenerate and rerun both.
