"use strict";
const button=document.getElementById("copy-adaptation-prompt");
if(button)button.addEventListener("click",async()=>{const p=document.getElementById("adaptation-prompt"),status=document.getElementById("adaptation-status");try{await navigator.clipboard.writeText(p.textContent);status.textContent="Prompt copied.";}catch{const range=document.createRange();range.selectNodeContents(p);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent="Prompt selected. Copy it manually, or download the prompt.";}});
