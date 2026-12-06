// Reproduce the palette-only tutorial. Requires Node.js; no external packages.
import {readFileSync,writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname,join} from "node:path";
const here=dirname(fileURLToPath(import.meta.url));
function rebrand(html,b){const primary=b.colors.primary.color_1,accent=b.colors.primary.color_2;for(const c of [primary,accent])if(!/^#[0-9a-f]{6}$/i.test(c))throw Error("Use six-digit hex colors");const lum=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]};const contrast=(a,b)=>(Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);const ratios=[contrast(primary,"#FFFFFF"),contrast(primary,"#F4F6F8"),contrast(accent,"#FFFFFF"),contrast(accent,"#F4F6F8")];if(ratios[0]<4.5||ratios[1]<4.5||ratios[2]<3||ratios[3]<3)throw Error("Palette fails limited contrast checks");const match=html.match(/<style>([\s\S]*?)<\/style>/);if(!match||!match[1].includes("#13294b")||!match[1].includes("#ff5f05"))throw Error("Expected original style tokens not found");const css=match[1].replace(/#13294b/gi,primary).replace(/#ff5f05/gi,accent);return {html:html.replace(match[0],"<style>"+css+"</style>"),ratios};}
const original=readFileSync(join(here,"../example-project/preview/index.html"),"utf8");
const profile=JSON.parse(readFileSync(join(here,"fictional-branding.json"),"utf8"));
const result=rebrand(original,profile);
if(original.replace(/<style>[\s\S]*?<\/style>/,"")!==result.html.replace(/<style>[\s\S]*?<\/style>/,""))throw Error("Content changed");
writeFileSync(join(here,"localized-preview.html"),result.html,"utf8");
console.log("Limited contrast ratios:",result.ratios.map(x=>x.toFixed(2)).join(", "));
