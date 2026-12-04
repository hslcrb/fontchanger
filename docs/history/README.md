# Build the independent history

From this directory, with Node 22 and TypeScript 5.8.3 installed:

```sh
node generate.mjs
node generate.mjs --check
tsc --jsx react --jsxFactory h --target es2022 --module commonjs --strict --outDir dist history.generated.tsx runtime.ts render.ts
node dist/render.js
```

Open dist/index.html locally. No Android runtime, external fonts, network requests or deployment are required by this page. Edit ../integrated-history.md, never the generated TSX. The renderer supports only known tags and local language anchors. This is an independent static JSX renderer, not a React/Android runtime integration.
