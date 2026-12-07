
(()=>{"use strict";document.querySelectorAll('[data-atlas-tabs]').forEach(group=>{
const tabs=Array.from(group.querySelectorAll('[role="tab"][data-atlas-name]'));
const panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
if(!tabs.length||panels.some(p=>!p))return;
function activate(idx,focus){
tabs.forEach((tab,i)=>{const selected=i===idx;tab.setAttribute('aria-selected',selected?'true':'false');tab.tabIndex=selected?0:-1;panels[i].hidden=!selected});
if(focus)tabs[idx].focus();
}
tabs.forEach((tab,i)=>{
tab.addEventListener('click',()=>activate(i,false));
tab.addEventListener('keydown',e=>{
let n=i;if(e.key==='ArrowRight')n=(i+1)%tabs.length;
else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;
else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;
else return;e.preventDefault();activate(n,true);
});
});
activate(Math.max(0,tabs.findIndex(t=>t.getAttribute('aria-selected')==='true')),false);
});})();
