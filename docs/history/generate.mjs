import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const languages = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
];

export function generate(source) {
  const sections = new Map();
  let lang = null, section = null, pageTitle = null;
  for (const raw of source.trim().split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (/[<>]/.test(line)) throw Error("unsupported Markdown");
    if (pageTitle === null) {
      if (!line.startsWith("# ")) throw Error("missing document title");
      pageTitle = line.slice(2).trim();
      continue;
    }
    if (line.startsWith("## ")) {
      lang = languages.find(item => item.label === line.slice(3));
      if (!lang) throw Error("unknown language");
      if (sections.has(lang.code)) throw Error("duplicate language");
      sections.set(lang.code, []);
      section = null;
      continue;
    }
    if (!lang) throw Error("missing language");
    if (line.startsWith("### ")) {
      section = { heading: line.slice(4).trim(), paragraphs: [] };
      sections.get(lang.code).push(section);
      continue;
    }
    if (!section || line.startsWith("#")) throw Error("unsupported Markdown");
    section.paragraphs.push(line);
  }
  if (!pageTitle) throw Error("missing document title");
  // Korean is the reference language; all translations must have the same nonzero section count.
  const expectedCount = sections.get(languages[0].code)?.length ?? 0;
  if (!expectedCount || languages.some(({ code }) => {
    const entries = sections.get(code);
    return !entries || entries.length !== expectedCount || entries.some(s => !s.paragraphs.length || !s.heading);
  })) throw Error("incomplete language");
  const q = JSON.stringify;
  const nodes = languages.map(({ code, label }) => `  <article lang=${q(code)} id=${q(code)}><h2>{${q(label)}}</h2>\n${sections.get(code).map(s => `    <section><h3>{${q(s.heading)}}</h3>${s.paragraphs.map(t => `<p>{${q(t)}}</p>`).join("")}</section>`).join("\n")}\n  </article>`).join("\n");
  const links = languages.map(({ code, label }) => `<a href=${q("#" + code)}>{${q(label)}}</a>`).join(" ");
  return `// Generated from ../integrated-history.md; do not edit.\nimport { h } from "./runtime.js";\nexport const page = <main><h1>{${q(pageTitle)}}</h1><nav aria-label="Languages">${links}</nav>\n${nodes}\n</main>;\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const src = readFileSync(new URL("../integrated-history.md", import.meta.url), "utf8");
  const out = generate(src);
  const dest = new URL("./history.generated.tsx", import.meta.url);
  if (process.argv.includes("--check")) {
    if (readFileSync(dest, "utf8") !== out) throw Error("stale generated TSX");
  } else writeFileSync(dest, out);
}
