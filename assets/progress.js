"use strict";
const labels={committed:"Committed",draft:"Draft",scaffold:"Scaffold",planned:"Planned",awaiting:"Awaiting",ready:"Ready"};
const byId=id=>document.getElementById(id);
const make=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
const repo="https://github.com/JimWentworth/AI-Fluency-Toolkit/blob/main/";
function link(title,path){const a=make("a",title);a.href=path.replace(/\.md$/,".html").split("/").map(encodeURIComponent).join("/");return a;}
function render(data){
 if(!Array.isArray(data.items)||!Array.isArray(data.milestones)||!Array.isArray(data.reports))throw Error("Invalid progress record");
 const counts=Object.fromEntries(Object.keys(labels).map(k=>[k,0]));
 for(const i of data.items){if(!Object.hasOwn(labels,i.status))throw Error("Invalid status");counts[i.status]++;}
 byId("date").textContent="Updated "+data.updated+" · MVP target "+data.target;
 for(const [value,label] of [[data.items.length,"Tracked work items"],[counts.committed,"Committed foundations"],[counts.draft,"Substantive drafts"],[counts.ready,"Reviewed and release-ready"]]){
 const card=make("div",undefined,"panel");card.append(make("span",String(value),"metric"),make("span",label));byId("metrics").append(card);}
 const descriptions=[];
 for(const [key,label] of Object.entries(labels)){const n=counts[key];if(!n)continue;const block=make("span",undefined,key);block.style.width=(n/data.items.length*100)+"%";byId("bar").append(block);const entry=make("span");entry.append(make("i",undefined,key),document.createTextNode(label+" "+n));byId("legend").append(entry);descriptions.push(label+" "+n);}
 byId("bar").setAttribute("aria-label",descriptions.join(", "));
 const statusById=new Map(data.items.map(i=>[i.id,i.status]));
 for(const i of data.items){const tr=make("tr"),name=make("td");name.append(link(i.title,i.path));tr.append(name,make("td",labels[i.status],"status"),make("td",i.note));byId("items").append(tr);}
 for(const m of data.milestones){const li=make("li");li.append(make("div",m.label,"meta"),make("h3",m.title),make("div",labels[statusById.get(m.item_id)]||"Planned","meta"));byId("milestones").append(li);}
 for(const r of data.reports){const p=make("div",undefined,"report");p.append(make("span",r.date+" · ","meta"),link(r.title,r.path));byId("reports-list").append(p);}
}
fetch("data/progress.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Progress data unavailable");return r.json();}).then(render).catch(()=>{byId("date").textContent="Progress data could not be loaded. Use the source progress data link below or serve this page over HTTP(S).";});
