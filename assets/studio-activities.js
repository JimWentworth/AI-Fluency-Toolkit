"use strict";
const form=document.getElementById("notes-form"),status=document.getElementById("notes-status");
const notes=()=>"# "+form.dataset.title+"\n\n"+[...form.querySelectorAll("[data-note]")].map(e=>"## "+e.dataset.note+"\n\n"+(e.value.trim()||"Not recorded")).join("\n\n")+"\n";
async function copy(text){try{await navigator.clipboard.writeText(text);status.textContent="Copied.";}catch{status.textContent="Clipboard unavailable; download notes or select text manually.";}}
document.getElementById("copy-notes").addEventListener("click",()=>copy(notes()));
document.getElementById("save-notes").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([notes()],{type:"text/markdown;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=form.dataset.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".md";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent="Download requested.";});
for(const b of document.querySelectorAll("[data-copy-prompt]"))b.addEventListener("click",()=>copy(b.dataset.copyPrompt));