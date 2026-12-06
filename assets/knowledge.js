"use strict";
const el=id=>document.getElementById(id);
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const base="https://github.com/JimWentworth/AI-Fluency-Toolkit/blob/main/";
const kinds={"professional-synthesis":"Professional synthesis","implementation-guide":"Implementation guide","institutional-resource":"Institutional resource","research":"Research","illustrative-example":"Illustrative example","evaluation-finding":"Evaluation finding"};
const statuses={"draft":"Working draft","source-linked":"Public source link","reviewed":"Reviewed","release-ready":"Release-ready","retired":"Retired"};
function option(select,value,label){const o=node("option",label);o.value=value;select.append(o);}
function start(data){
 const categories=new Map(data.categories.map(c=>[c.id,c.title]));
 for(const c of data.categories)option(el("category"),c.id,c.title);
 for(const k of new Set(data.entries.map(e=>e.kind)))option(el("kind"),k,kinds[k]||k);
 function render(){
 const q=el("search").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const category=el("category").value,kind=el("kind").value;
 const entries=data.entries.filter(e=>e.status!=="retired"&&(!category||e.category===category)&&(!kind||e.kind===kind)&&q.every(word=>[e.title,e.summary,categories.get(e.category),...e.tags,e.source].join(" ").toLowerCase().includes(word)));
 el("results").replaceChildren();el("count").textContent=entries.length+" of "+data.entries.filter(e=>e.status!=="retired").length+" resources";
 for(const e of entries){const card=node("article",undefined,"card"),h=node("h2"),a=node("a",e.title);
 if(e.locator.path)a.href="../"+e.locator.path.replace(/\.md$/,".html").split("/").map(encodeURIComponent).join("/");
 else if(e.locator.url&&e.locator.url.startsWith("https://"))a.href=e.locator.url;
 h.append(a);card.append(node("p",categories.get(e.category)+" · "+(kinds[e.kind]||e.kind),"meta"),h,node("p",statuses[e.status]||e.status,"status"),node("p",e.summary),node("p","Source: "+e.source,"meta"));el("results").append(card);}
 if(!entries.length)el("results").append(node("p","No matching resources. Try another topic or search."));
 }
 el("search").addEventListener("input",render);el("category").addEventListener("change",render);el("kind").addEventListener("change",render);render();
}
fetch("../data/knowledge.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Unavailable");return r.json();}).then(start).catch(()=>{el("count").textContent="Catalog unavailable. Use the source JSON or library README.";});
