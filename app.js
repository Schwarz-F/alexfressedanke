'use strict';
const $=id=>document.getElementById(id);
const ui=Object.fromEntries(['coaster','number','question','next','announce'].map(id=>[id,$(id)]));
let cards=[],remaining=[],current=-1;
function parse(text){
 const raw=text.replace(/^\uFEFF/,'').split(/\r\n|\n|\r/).map(x=>x.replace(/^\s*\d+[.)]\s+/,'').trim());
 const result=[...new Set(raw.filter(Boolean))];if(!result.length)throw Error('Die Datei enthält keine Fragen.');if(result.length>5000||result.some(x=>x.length>600))throw Error('Maximal 5.000 Fragen mit je 600 Zeichen.');return result;
}
function setCatalog(list){cards=list;remaining=[];current=-1;ui.next.disabled=false;ui.coaster.disabled=false;draw();}
function fit(){const area=ui.question.parentElement;if(!area.clientHeight)return;let px=ui.coaster.clientWidth*.052;ui.question.style.fontSize=px+'px';while((ui.question.scrollHeight>area.clientHeight||ui.question.scrollWidth>area.clientWidth+1)&&px>7){px-=.5;ui.question.style.fontSize=px+'px';}}
function draw(){if(!cards.length)return;if(!remaining.length)remaining=cards.map((_,i)=>i);const options=remaining.length>1?remaining.filter(i=>i!==current):remaining;current=options[Math.floor(Math.random()*options.length)];remaining=remaining.filter(i=>i!==current);ui.number.textContent=String(current+1);ui.question.textContent=cards[current];ui.announce.textContent=`Bierdeckel ${current+1}. ${cards[current]}`;ui.coaster.classList.remove('deal');void ui.coaster.offsetWidth;ui.coaster.classList.add('deal');fit();}
ui.coaster.addEventListener('click',draw);ui.next.addEventListener('click',draw);
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&cards.length&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey&&!['BUTTON','INPUT','A','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();draw();}});
if('ResizeObserver'in window)new ResizeObserver(fit).observe(ui.coaster);else window.addEventListener('resize',fit);
(async()=>{try{const response=await fetch('./questions.txt',{cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);setCatalog(parse(await response.text()));}catch{ui.question.textContent='Fragenkatalog konnte nicht geladen werden.';ui.announce.textContent=ui.question.textContent;fit();}})();
