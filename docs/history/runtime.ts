export {}; declare global { namespace JSX { interface IntrinsicElements { [tag: string]: Record<string, unknown>; } } }
const escape = (value: unknown): string => String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
type Html = {html:string};
export function h(tag:string, props:Record<string,unknown>|null, ...children:unknown[]):Html {
  if (!/^(main|article|nav|h1|h2|h3|section|p|a)$/.test(tag)) throw Error("unsafe tag");
  const attrs=Object.entries(props??{}).map(([key,val])=>{if(!["lang","id","href","aria-label"].includes(key))throw Error("unsafe attribute");if(key==="href"&&!/^#(ko|en|ja)$/.test(String(val)))throw Error("unsafe link");return " "+key+'="'+escape(val)+'"';}).join("");
  const render=(x:unknown):string=>typeof x==="object"&&x!==null&&"html" in x?String((x as Html).html):escape(x??"");
  return {html:"<"+tag+attrs+">"+children.map(render).join("")+"</"+tag+">"};
}
