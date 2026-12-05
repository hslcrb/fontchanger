import { readFileSync, writeFileSync } from "node:fs";
function generate(source) {
  const langs=["KO","EN","JA"], sections={};let lang=null, title=null;
  for(const line of source.trim().split(/\r?\n/)){
    if(!line.trim()) continue;
    if(line.startsWith("# ")&&!lang) continue;
    if(/^## (KO|EN|JA)$/.test(line)){lang=line.slice(3);if(sections[lang])throw Error("duplicate language");sections[lang]=[];title=null;continue;}
    if(!lang)throw Error("missing language");
    if(line.startsWith("### ")){title={heading:line.slice(4),paragraphs:[]};sections[lang].push(title);continue;}
    if(!title||line.startsWith("#")||/[<>]/.test(line))throw Error("unsupported Markdown");
    title.paragraphs.push(line);
  }
  if(langs.some(l=>!sections[l]||sections[l].length!==4||sections[l].some(s=>!s.paragraphs.length||!s.heading)))throw Error("incomplete language");
  const q=JSON.stringify;
  const nodes=langs.map(l=>`  <article lang=${q(l.toLowerCase())} id=${q(l.toLowerCase())}><h2>{${q(l)}}</h2>\n${sections[l].map(s=>`    <section><h3>{${q(s.heading)}}</h3>${s.paragraphs.map(t=>`<p>{${q(t)}}</p>`).join("")}</section>`).join("\n")}\n  </article>`).join("\n");
  return `// Generated from ../integrated-history.md; do not edit.\nimport { h } from "./runtime.js";\nexport const page = <main><h1>FontCraft — integrated development history</h1><nav aria-label="Languages"><a href="#ko">한국어</a> <a href="#en">English</a> <a href="#ja">日本語</a></nav>\n${nodes}\n</main>;\n`;
}
const src=readFileSync(new URL("../integrated-history.md",import.meta.url),"utf8");
const out=generate(src);
const dest=new URL("./history.generated.tsx",import.meta.url);
if(process.argv.includes("--check")){if(readFileSync(dest,"utf8")!==out)throw Error("stale generated TSX");}else writeFileSync(dest,out);
