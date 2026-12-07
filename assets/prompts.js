"use strict";
(()=>{
const by=id=>document.getElementById(id),search=by("prompt-search"),categories=by("prompt-categories"),results=by("prompt-results"),count=by("prompt-count"),status=by("prompt-status"),detail=by("prompt-detail");
let entries=[],groups=[],selected="",activeId="";
function n(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function filters(){categories.replaceChildren();const all=n("option","All categories");all.value="";categories.append(all);for(const g of groups){const total=entries.filter(e=>e.category===g.label).length;if(!total)continue;const option=n("option",g.label+" ("+total+")");option.value=g.label;categories.append(option);}categories.value=selected;}
function promptIcon(kind){const paths={provide:["M3 7h7l2 2h9v12H3z","M12 3v10","M8 9l4 4 4-4"],output:["M5 3h9l5 5v13H5z","M14 3v5h5","M8 15h8","M8 18h5"],review:["M9 4H5v17h14V4h-4","M9 3h6v4H9z","m8 13 3 3 5-5"],copy:["M8 8h12v13H8z","M16 8V3H3v13h5"]};const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const [key,value] of Object.entries({viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.65","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false"}))svg.setAttribute(key,value);for(const shape of paths[kind]){const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d",shape);svg.append(path);}return svg;}
function promptGuidance(kind,label,value){const row=n("div",undefined,"prompt-guidance"),icon=n("span",undefined,"prompt-guidance-icon"),body=n("div",undefined,"prompt-guidance-body");icon.append(promptIcon(kind));body.append(n("h3",label),n("p",value));row.append(icon,body);return row;}
function showDetail(x){
 detail.replaceChildren();status.textContent="";
 if(!x){const empty=n("div",undefined,"prompt-empty"),heading=n("h2","No matching prompts");heading.id="prompt-detail-title";empty.append(heading,n("p","Try another keyword or clear the filters."));detail.append(empty);return;}
 const header=n("header",undefined,"prompt-detail-header"),heading=n("h2",x.title,"prompt-detail-title");heading.id="prompt-detail-title";heading.tabIndex=-1;header.append(n("p",x.category,"prompt-detail-category"),heading);detail.append(header);
 const content=n("div",undefined,"prompt-content"),panel=n("section",undefined,"prompt-panel"),toolbar=n("div",undefined,"prompt-toolbar"),pre=n("pre",x.prompt,"prompt-text"),button=n("button",undefined,"btn secondary prompt-copy"),local=n("span",undefined,"prompt-copy-status muted");
 content.append(promptGuidance("provide","Provide",x.inputs));
 button.type="button";button.append(promptIcon("copy"),document.createTextNode("Copy prompt"));button.setAttribute("aria-label","Copy prompt: "+x.title);local.setAttribute("role","status");
 button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(x.prompt);local.textContent="Copied.";status.textContent="Copied "+x.title+".";}catch{const range=document.createRange();range.selectNodeContents(pre);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);local.textContent="Prompt selected. Copy it manually.";}});
 toolbar.append(n("h3","Prompt"),button);panel.append(toolbar,pre,local);content.append(panel);
 if(x.output)content.append(promptGuidance("output","Expected output",x.output));
 content.append(promptGuidance("review","Review",x.review));
 if(x.experience){const e=x.experience,details=n("details",undefined,"illinois-experience"),summary=n("summary","Illinois Experience");details.append(summary);const body=n("div",undefined,"illinois-experience-body");for(const paragraph of e.paragraphs||[])body.append(n("p",paragraph));if(e.source){const p=n("p",undefined,"illinois-experience-source"),a=n("a",e.source.label);a.href="../"+e.source.path;p.append(a);body.append(p);}if(e.provenance)body.append(n("p",e.provenance,"muted illinois-experience-provenance"));details.append(body);content.append(details);}
 detail.append(content);
}
function markSelection(){for(const b of results.querySelectorAll("button[data-prompt-id]"))b.setAttribute("aria-pressed",String(b.dataset.promptId===activeId));}
function choose(x,moveFocus){activeId=x.id;markSelection();showDetail(x);if(moveFocus){const heading=by("prompt-detail-title");heading.focus({preventScroll:true});heading.scrollIntoView({block:"nearest"});}}
function render(){const q=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);const found=entries.filter(x=>(!selected||x.category===selected)&&q.every(t=>[x.title,x.category,x.inputs,x.prompt,x.output,x.review,...(x.experience?.paragraphs||[])].join(" ").toLowerCase().includes(t)));count.textContent=found.length+" of "+entries.length+" prompts";results.replaceChildren();
 if(!found.length){activeId="";results.append(n("p","No matching prompts.","prompt-list-empty"));showDetail(null);return;}
 if(!found.some(x=>x.id===activeId))activeId=found[0].id;
 for(const group of groups){const items=found.filter(x=>x.category===group.label);if(!items.length)continue;const section=n("section",undefined,"prompt-browser-group");section.append(n("h2",group.label));for(const x of items){const b=n("button",x.title,"prompt-choice");b.type="button";b.dataset.promptId=x.id;b.setAttribute("aria-pressed",String(x.id===activeId));b.setAttribute("aria-controls","prompt-detail");b.addEventListener("click",()=>choose(x,window.matchMedia("(max-width: 820px)").matches));section.append(b);}results.append(section);}
 showDetail(found.find(x=>x.id===activeId));}
search.addEventListener("input",render);categories.addEventListener("change",()=>{selected=categories.value;render();});by("reset-prompts").addEventListener("click",()=>{search.value="";selected="";categories.value="";render();search.focus();});fetch("../data/prompts.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(d=>{if(!Array.isArray(d.entries)||!Array.isArray(d.categories))throw Error();entries=d.entries;groups=d.categories;filters();render();}).catch(()=>{count.textContent="Prompt catalog unavailable. Try reloading the page.";});
})();
