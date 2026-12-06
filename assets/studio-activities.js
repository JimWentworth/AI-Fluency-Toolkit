"use strict";
const form=document.getElementById("notes-form"),status=document.getElementById("notes-status");
const notes=()=>"# "+form.dataset.title+"\n\n"+[...form.querySelectorAll("[data-note]")].map(e=>"## "+e.dataset.note+"\n\n"+(e.value.trim()||"Not recorded")).join("\n\n")+"\n";
async function copy(text){try{await navigator.clipboard.writeText(text);status.textContent="Copied.";}catch{status.textContent="Clipboard unavailable; download notes or select text manually.";}}
document.getElementById("copy-notes").addEventListener("click",()=>copy(notes()));
document.getElementById("save-notes").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([notes()],{type:"text/markdown;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=form.dataset.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".md";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent="Download requested.";});
for(const b of document.querySelectorAll("[data-copy-prompt]"))b.addEventListener("click",()=>copy(b.dataset.copyPrompt));
function starterData(values){
 return {schema:"studio-sprint-starter-v1",course:values.course||"",learningGoal:values["lens-0"]||"",evidence:values["lens-4"]||"",insights:values.insights||"",next:values.next||"",lensNotes:Object.fromEntries(Object.entries(values).filter(([k])=>/^lens-[0-7]$/.test(k)))};
}
function starterFields(data){
 if(!data||data.schema!=="studio-sprint-starter-v1")throw Error("Choose a sprint starter JSON from the Eight Lenses activity.");
 for(const key of ["course","learningGoal","evidence","insights","next"])if(typeof data[key]!=="string"||data[key].length>20000)throw Error("Invalid or oversized starter field.");
 const lens=data.lensNotes;if(!lens||typeof lens!=="object"||Array.isArray(lens))throw Error("Invalid lens notes.");
 for(const [k,v] of Object.entries(lens))if(!/^lens-[0-7]$/.test(k)||typeof v!=="string"||v.length>20000)throw Error("Invalid lens note.");
 const names=["Course objectives","Student engagement","Scope of integration","AI capability matrix","Authentic assessment","Environmental responsibility","Constraints & limitations","Critical AI literacy"];
 const extra=Object.entries(lens).filter(([,v])=>v.trim()).map(([k,v])=>names[Number(k.slice(5))]+": "+v);
 return {"sprint-0":data.course,"sprint-1":data.learningGoal,"sprint-2":data.evidence,"sprint-3":[data.insights,...extra].filter(Boolean).join("\n\n"),"sprint-7":data.next};
}
const exportSprint=document.getElementById("export-sprint");
if(exportSprint)exportSprint.addEventListener("click",()=>{
 const values=Object.fromEntries([...form.querySelectorAll("[data-note]")].map(e=>[e.id,e.value.trim()]));
 if(Object.values(values).some(v=>v.length>20000)){status.textContent="Shorten each note to 20,000 characters or fewer before exporting.";return;}
 const data=starterData(values),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+"\n"],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download="studio-sprint-starter.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent="Sprint starter download requested. Import it on the next page.";
});
const importSprint=document.getElementById("import-sprint");
if(importSprint)importSprint.addEventListener("change",async()=>{
 const notice=document.getElementById("import-status"),file=importSprint.files?.[0];if(!file)return;
 try{if(file.size>500000)throw Error("Starter file is too large.");const fields=starterFields(JSON.parse(await file.text()));const changes=Object.entries(fields).filter(([,v])=>v.trim());const conflicts=changes.filter(([id,v])=>{const el=document.getElementById(id);return el.value.trim()&&el.value!==v;});if(conflicts.length&&!confirm("Import will replace "+conflicts.length+" existing field(s). Continue?")){notice.textContent="Import cancelled.";return;}for(const [id,v] of changes)document.getElementById(id).value=v;notice.textContent="Imported "+changes.length+" fields. Review and revise them before continuing.";}catch(err){notice.textContent="Could not import: "+err.message;}finally{importSprint.value="";}
});
