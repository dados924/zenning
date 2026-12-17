// SPDX-License-Identifier: Apache-2.0
'use strict';
const key='zenning-checklist-v1';
const boxes=[...document.querySelectorAll('[data-step]')];
const count=document.querySelector('#count'),meter=document.querySelector('#meter'),reset=document.querySelector('#reset'),note=document.querySelector('#save-note');
let canSave=true;
try{const list=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(list)){for(const box of boxes)box.checked=list.includes(box.dataset.step);}}catch{canSave=false;}
function draw(){const checked=boxes.filter(b=>b.checked);count.textContent=`${checked.length} of ${boxes.length} complete`;meter.value=checked.length;reset.disabled=!checked.length;note.textContent=canSave?'Checkmarks stay in this browser.':'Storage is unavailable. Checkmarks last until you close or reload this page.';}
function save(){try{localStorage.setItem(key,JSON.stringify(boxes.filter(b=>b.checked).map(b=>b.dataset.step)));}catch{canSave=false;}draw();}
for(const box of boxes)box.addEventListener('change',save);
reset.addEventListener('click',()=>{for(const box of boxes)box.checked=false;save();});
draw();
