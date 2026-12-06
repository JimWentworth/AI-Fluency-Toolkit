"use strict";
(()=>{
const el=id=>document.getElementById(id),node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const search=el("search"),category=el("category"),results=el("results"),supporting=el("supporting"),supportResults=el("supporting-results"),count=el("count");
function start(data){
 const entries=data.entries.filter(e=>e.status!=="retired"&&e.locator?.path);
 const primary=e=>e.locator.path.startsWith("knowledge-library/topics/");
 const names=new Map(data.categories.map(c=>[c.id,c.title]));
 for(const c of data.categories.filter(c=>entries.some(e=>e.category===c.id))){const o=node("option",c.title);o.value=c.id;category.append(o);}
 function card(e){const a=node("a",e.title),h=node("h2"),tile=node("article",undefined,"tile");a.href="../"+e.locator.path.replace(/\.md$/,".html").split("/").map(encodeURIComponent).join("/");h.append(a);tile.append(node("p",names.get(e.category),"muted"),h,node("p",e.summary));return tile;}
 function render(){
 const q=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const found=entries.filter(e=>(!category.value||e.category===category.value)&&q.every(word=>[e.title,e.summary,names.get(e.category),...(e.tags||[])].join(" ").toLowerCase().includes(word)));
 const topics=found.filter(primary),extra=found.filter(e=>!primary(e));
 results.replaceChildren(...topics.map(card));supportResults.replaceChildren(...extra.map(card));
 count.textContent=topics.length+" of "+entries.filter(primary).length+" knowledge topics";
 if(!topics.length)results.append(node("p",extra.length?"No dedicated topics match. See the related development resources below.":"No matching topics. Try another search or clear filters."));
 supporting.hidden=!extra.length;
 supporting.querySelector("summary").textContent="Additional development resources ("+extra.length+")";
 if(q.length||category.value)supporting.open=extra.length>0;
 }
 search.addEventListener("input",render);category.addEventListener("change",render);
 el("reset-knowledge").addEventListener("click",()=>{search.value="";category.value="";supporting.open=false;render();search.focus();});render();
}
fetch("../data/knowledge.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Unavailable");return r.json();}).then(start).catch(()=>{count.textContent="Knowledge catalog unavailable. Try reloading the page.";supporting.hidden=true;});
})();
