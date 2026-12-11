'use strict';
const $=id=>document.getElementById(id);
const ui=Object.fromEntries(['coaster','number','question','next','counter','announce','settings','catalog','close','source','file','message','repeats','restart','default'].map(id=>[id,$(id)]));
const KEY='fearpong.catalog.v1', PREF='fearpong.no-repeat.v1';
let cards=[],remaining=[],current=-1,drawn=0,request=0;
function store(key,value){try{localStorage.setItem(key,value);return true;}catch{return false;}}
function read(key){try{return localStorage.getItem(key);}catch{return null;}}
function remove(key){try{localStorage.removeItem(key);}catch{}}
function parse(text,json=false){
 text=text.replace(/^\uFEFF/,'');let raw;
 if(json){const data=JSON.parse(text);raw=Array.isArray(data)?data:data?.questions;if(!Array.isArray(raw))throw Error('JSON muss eine Fragenliste oder ein Objekt mit „questions“ enthalten.');raw=raw.map(x=>typeof x==='string'?x:x?.question??x?.text);if(raw.some(x=>typeof x!=='string'))throw Error('Jeder JSON-Eintrag benötigt einen Fragentext.');}
 else raw=text.split(/\r\n|\n|\r/).map(x=>x.replace(/^\s*\d+[.)]\s+/,'').trim());
 const result=[...new Set(raw.map(x=>x.trim()).filter(Boolean))];if(!result.length)throw Error('Die Datei enthält keine Fragen.');if(result.length>5000)throw Error('Maximal 5.000 unterschiedliche Fragen.');if(result.some(x=>x.length>600))throw Error('Eine Frage darf höchstens 600 Zeichen enthalten.');return result;
}
function message(text,error=false){ui.message.textContent=text;ui.message.classList.toggle('error',error);}
function enable(){ui.coaster.disabled=!cards.length;ui.next.disabled=!cards.length;ui.restart.disabled=!cards.length;}
function setCatalog(list,name){cards=list;ui.source.textContent=`${name} · ${list.length} Fragen`;resetRound();enable();draw();}
function resetRound(){remaining=cards.map((_,i)=>i);current=-1;drawn=0;}
function fit(){const area=ui.question.parentElement;if(!area.clientHeight)return;let px=ui.coaster.clientWidth*.0549;ui.question.style.fontSize=px+'px';while((ui.question.scrollHeight>area.clientHeight||ui.question.scrollWidth>area.clientWidth+1)&&px>7){px-=.5;ui.question.style.fontSize=px+'px';}}
function draw(){if(!cards.length)return;let options;
 if(ui.repeats.checked){if(!remaining.length){remaining=cards.map((_,i)=>i);drawn=0;}options=remaining.length>1?remaining.filter(i=>i!==current):remaining;}else options=cards.map((_,i)=>i).filter(i=>i!==current||cards.length===1);
 const selected=options[Math.floor(Math.random()*options.length)];current=selected;if(ui.repeats.checked)remaining=remaining.filter(i=>i!==selected);drawn++;
 ui.number.textContent=String(selected+1);ui.question.textContent=cards[selected];ui.counter.textContent=ui.repeats.checked?`${drawn} von ${cards.length} gezogen${remaining.length?'':' · Runde vollständig'}`:`${drawn} gezogen · Wiederholungen erlaubt`;ui.announce.textContent=`Bierdeckel ${selected+1}. ${cards[selected]}`;ui.coaster.classList.remove('deal');void ui.coaster.offsetWidth;ui.coaster.classList.add('deal');fit();
}
async function websiteCatalog(){const token=++request;message('Website-Katalog wird geladen …');try{const response=await fetch('./questions.txt',{cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);const list=parse(await response.text());if(token!==request)return;setCatalog(list,'Website-Katalog');remove(KEY);message('Website-Katalog geladen.');}catch{if(token!==request)return;message('Website-Katalog konnte nicht geladen werden. Wähle questions.txt manuell aus.',true);if(!cards.length){ui.question.textContent='Lade deinen Fragenkatalog über „Katalog“. ';fit();ui.counter.textContent='Noch kein Katalog geladen';enable();if(!ui.catalog.open)ui.catalog.showModal();}}}
ui.coaster.addEventListener('click',draw);ui.next.addEventListener('click',draw);ui.settings.addEventListener('click',()=>{if(!ui.catalog.open)ui.catalog.showModal();});ui.close.addEventListener('click',()=>ui.catalog.close());
ui.file.addEventListener('change',async()=>{const file=ui.file.files?.[0];ui.file.value='';if(!file)return;const token=++request;try{if(!/\.(txt|json)$/i.test(file.name))throw Error('Bitte eine TXT- oder JSON-Datei auswählen.');if(file.size>1024*1024)throw Error('Maximal 1 MB pro Datei.');const list=parse(await file.text(),/\.json$/i.test(file.name));if(token!==request)return;setCatalog(list,file.name);const saved=store(KEY,JSON.stringify({name:file.name,cards:list}));message(`${list.length} Fragen geladen.${saved?' Lokal gespeichert.':' Speicherung nicht verfügbar; nur für diese Sitzung.'}`);}catch(error){if(token===request)message(error.message||'Die Datei konnte nicht gelesen werden.',true);}});
ui.repeats.checked=read(PREF)!=='false';ui.repeats.addEventListener('change',()=>{store(PREF,String(ui.repeats.checked));if(cards.length){resetRound();draw();message('Neue Runde gestartet.');}});ui.restart.addEventListener('click',()=>{resetRound();draw();message('Neue Runde gestartet.');ui.catalog.close();});ui.default.addEventListener('click',websiteCatalog);
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!ui.catalog.open&&cards.length&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey&&!['BUTTON','INPUT','A','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();draw();}});
if('ResizeObserver'in window)new ResizeObserver(fit).observe(ui.coaster);else window.addEventListener('resize',fit);
async function init(){enable();const saved=read(KEY);if(saved){try{const data=JSON.parse(saved);if(typeof data.name!=='string')throw Error();setCatalog(parse(JSON.stringify(data.cards),true),data.name);return;}catch{remove(KEY);}}await websiteCatalog();}init();
