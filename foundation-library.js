const LibraryShell=(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function connectLibraryControls({search,menu,reset,explore}){
 const namespace=document.body.dataset.library+"-library-tools-v1";
 let state={favorites:[],tasks:[],diary:"",days:{}};
 try{state={...state,...JSON.parse(localStorage.getItem(namespace))};}catch{}
 function save(){try{localStorage.setItem(namespace,JSON.stringify(state));}catch{}}
 const today=new Date().toLocaleDateString("en-CA");
 const day=state.days[today] ||= {visits:0,seconds:0};
 day.visits++;save();
 setInterval(()=>{if(!document.hidden&&document.hasFocus()){
  const date=new Date().toLocaleDateString("en-CA");
  const usage=state.days[date] ||= {visits:0,seconds:0};
  usage.seconds+=30;
  save();
 }},30000);
 document.querySelector("#foundationTableResets").addEventListener("click",event=>{
  const mode=event.target.closest("[data-page-reset]")?.dataset.pageReset;
  if(!mode)return;
  if(mode==="filters")reset();
  FoundationTables.reset(document,mode);
  $("pageResetStatus").textContent=mode==="filters"?"Filters reset.":"Table layouts reset.";
 });
 document.addEventListener("keydown",event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"&&!document.querySelector("dialog[open]")){
   event.preventDefault();document.querySelector(search)?.focus();
  }
 });
 const settings=document.createElement("dialog");
 settings.className="library-settings";
 settings.setAttribute("aria-labelledby","librarySettingsTitle");
 settings.innerHTML='<header><h2 id="librarySettingsTitle">Settings</h2><button type="button" data-library-close aria-label="Close settings">×</button></header><nav aria-label="Personal tools"></nav><div class="library-personal"></div>';
 const views={favorites:"Favorites",todo:"To-do",diary:"My Diary",usage:"Usage"};
 settings.querySelector("nav").innerHTML=Object.entries(views).map(([key,label])=>'<button type="button" data-library-tool="'+key+'">'+label+'</button>').join("");
 document.body.append(settings);
 const settingsTrigger=$("librarySettingsButton");
 let activeTool="favorites";
 function renderTool(key){
  activeTool=key;
  for(const button of settings.querySelectorAll("[data-library-tool]"))button.setAttribute("aria-pressed",String(button.dataset.libraryTool===key));
  const target=settings.querySelector(".library-personal");
  if(key==="favorites"){
   target.innerHTML=state.favorites.length?'<ul>'+state.favorites.map(({title,url},i)=>
    '<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a> <button type="button" data-unfavorite="'+i+'" aria-label="Remove '+esc(title)+'">×</button></li>').join("")+'</ul>':'<p>Use the star beside a book or topic to save it here.</p>';
  }else if(key==="todo"){
   target.innerHTML='<ul>'+state.tasks.map(({title,done},i)=>'<li><label><input type="checkbox" data-task="'+i+'" '+(done?'checked':'')+'> '+esc(title)+'</label> <button type="button" data-remove-task="'+i+'" aria-label="Remove task">×</button></li>').join("")+'</ul><form class="personal-row"><input name="task" aria-label="New task" maxlength="160" required placeholder="New task"><button>Add</button></form>';
  }else if(key==="diary"){
   target.innerHTML='<label>My Diary<textarea aria-label="My Diary" maxlength="50000">'+esc(state.diary)+'</textarea></label><small>Saved in this browser.</small>';
  }else{
   const days=Object.entries(state.days).sort(([a],[b])=>b.localeCompare(a)).slice(0,30);
   target.innerHTML='<p>Page visits and estimated active time in this browser.</p><ul>'+days.map(([date,usage])=>'<li>'+esc(date)+' · '+usage.visits+' visits · '+Math.floor(usage.seconds/60)+' active minutes</li>').join("")+'</ul>';
  }
 }
 settingsTrigger.onclick=()=>{
  hideTour();renderTool(activeTool);settings.showModal();settingsTrigger.setAttribute("aria-expanded","true");
 };
 settings.addEventListener("close",()=>{settingsTrigger.setAttribute("aria-expanded","false");settingsTrigger.focus();});
 settings.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button)return;
  if(button.hasAttribute("data-library-close"))settings.close();
  if(button.dataset.libraryTool)renderTool(button.dataset.libraryTool);
  if(button.dataset.unfavorite!==undefined){state.favorites.splice(Number(button.dataset.unfavorite),1);save();renderTool("favorites");updateStars();}
  if(button.dataset.removeTask!==undefined){state.tasks.splice(Number(button.dataset.removeTask),1);save();renderTool("todo");}
 });
 settings.addEventListener("submit",event=>{
  event.preventDefault();const title=new FormData(event.target).get("task").trim();
  if(title){state.tasks.push({title,done:false});save();renderTool("todo");settings.querySelector("[name=task]").focus();}
 });
 settings.addEventListener("input",event=>{
  const target=event.target;
  if(target.matches("textarea")){state.diary=target.value;save();}
  if(target.dataset.task!==undefined){state.tasks[Number(target.dataset.task)].done=target.checked;save();}
 });
 function updateStars(){
  for(const star of document.querySelectorAll("[data-library-favorite]")){
   const saved=state.favorites.some(item=>item.url===star.dataset.libraryFavorite);
   star.textContent=saved?"★":"☆";star.setAttribute("aria-pressed",String(saved));
  }
 }
 const observe=new MutationObserver(changes=>{if(changes.some(change=>[...change.addedNodes].some(node=>node.nodeType===1&&(node.matches("[data-library-favorite]")||node.querySelector("[data-library-favorite]")))))updateStars();});
 observe.observe(document.body,{childList:true,subtree:true});
 document.addEventListener("click",event=>{
  const star=event.target.closest("[data-library-favorite]");
  if(!star)return;
  const url=star.dataset.libraryFavorite,title=star.dataset.libraryTitle;
  const index=state.favorites.findIndex(item=>item.url===url);
  if(index<0)state.favorites.push({title,url});else state.favorites.splice(index,1);
  save();updateStars();
 });
 const tour=$("quickGuideDialog"),tourTrigger=$("quickGuideButton"),jump=$("quickGuideJump");
 const steps=[
  ["Browse the library","Choose a collection or topic in the sidebar.",".sidebar"],
  ["Search the catalogue","Search across the catalogue. Ctrl or Command + K focuses search.",search],
  ["Explore collections","Use the navigation cards to jump to a collection.",explore],
  ["Filter a table","Use Filters to choose visible fields. Pick values or search, then choose Apply filters.",".ft-filter-rack"],
  ["Arrange columns","Use Columns to show, hide and pin fields. Unlock the table to move or resize them.",'button[data-ft-panel="columns"]'],
  ["Export a table","Download matching rows across pages as PDF, HTML, CSV, JSON or Markdown.",'button[data-ft-panel="export"]'],
  ["Save your work","Settings opens Favorites, To-do, My Diary and browser-local Usage.","#librarySettingsButton"],
  ["Change appearances","Choose a palette, text size and glass intensity.","#themeToggle"]
 ];
 jump.innerHTML='<option value="">Jump to…</option>'+steps.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join("");
 let step=0,playing=false,speaking=false,timer,target,position,drag;
 const canSpeak="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
 const voice=$("quickGuideVoice");
 voice.disabled=!canSpeak;voice.textContent="♬";
 function say(){
  if(!canSpeak)return;
  speechSynthesis.cancel();
  if(speaking)speechSynthesis.speak(new SpeechSynthesisUtterance(steps[step].slice(0,2).join(". ")));
 }
 function showStep(index,read=true){
  step=Math.min(Math.max(0,index),steps.length-1);
  clearTimeout(timer);
  if(step===steps.length-1)playing=false;
  target?.classList.remove("foundation-tour-target");
  const [name,description,selector]=steps[step];
  target=[...document.querySelectorAll(selector)].find(el=>el.getClientRects().length);
  if(target){
   target.classList.add("foundation-tour-target");
   const rect=target.getBoundingClientRect();
   if(rect.top<20||rect.top>innerHeight-65)target.scrollIntoView({block:"center",behavior:"instant"});
  }
  $("quickGuideProgress").textContent=document.title+" demo · "+(step+1)+" of "+steps.length;
  $("quickGuideTitle").textContent=name;$("quickGuideText").textContent=description;
  $("quickGuideBack").disabled=step===0;$("quickGuideNext").disabled=step===steps.length-1;
  const play=$("quickGuidePlay"),label=playing?"Pause":"Play";
  play.setAttribute("aria-label",label);play.title=label;play.textContent=playing?"Ⅱ":"▶";
  jump.value="";
  if(read&&speaking)say();
  if(playing)timer=setTimeout(()=>showStep(step+1),8000);
 }
 function hideTour(restore=true){
  if(tour.hidden)return;
  clearTimeout(timer);playing=false;target?.classList.remove("foundation-tour-target");
  if(canSpeak&&speaking)speechSynthesis.cancel();
  tour.hidden=true;tourTrigger.setAttribute("aria-expanded","false");
  if(restore){window.scrollTo({left:position.x,top:position.y,behavior:"instant"});tourTrigger.focus({preventScroll:true});}
 }
 tourTrigger.onclick=()=>{
  if(!tour.hidden){hideTour();return;}
  position={x:scrollX,y:scrollY};tour.hidden=false;tourTrigger.setAttribute("aria-expanded","true");
  playing=true;showStep(0);$("quickGuideClose").focus({preventScroll:true});
 };
 $("quickGuideClose").onclick=()=>hideTour();
 $("quickGuideBack").onclick=()=>{playing=false;showStep(step-1);};
 $("quickGuideNext").onclick=()=>{playing=false;showStep(step+1);};
 $("quickGuidePlay").onclick=()=>{playing=!playing;showStep(playing&&step===steps.length-1?0:step,false);};
 jump.onchange=()=>{if(jump.value!==""){playing=false;showStep(Number(jump.value));}};
 voice.onclick=()=>{speaking=!speaking;voice.setAttribute("aria-pressed",String(speaking));say();};
 const grip=$("quickGuideMove");
 function place(x,y){
  tour.style.left=Math.max(8,Math.min(x,innerWidth-tour.offsetWidth-8))+"px";
  tour.style.top=Math.max(8,Math.min(y,innerHeight-tour.offsetHeight-8))+"px";
  tour.style.right="auto";
 }
 grip.onpointerdown=event=>{if(event.button!==0)return;const r=tour.getBoundingClientRect();drag=[event.clientX-r.left,event.clientY-r.top,event.pointerId];grip.setPointerCapture(event.pointerId);};
 grip.onpointermove=event=>{if(drag?.[2]===event.pointerId)place(event.clientX-drag[0],event.clientY-drag[1]);};
 grip.onlostpointercapture=()=>{drag=null;};
 grip.onkeydown=event=>{
  if(event.key==="Home"){event.preventDefault();tour.removeAttribute("style");return;}
  const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[event.key];
  if(delta){event.preventDefault();const r=tour.getBoundingClientRect();place(r.left+delta[0],r.top+delta[1]);}
 };
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!tour.hidden){event.preventDefault();hideTour();}},true);
 $("themeToggle").addEventListener("click",()=>hideTour(false));
 if(menu){const btn=document.querySelector(menu);btn?.setAttribute("aria-controls",document.querySelector(".sidebar")?.id||"navigation");}
}

function start(options){
const prefKey="foundation-appearance-v1";
const themeOptions=[
 ["dashboard","Navy","Magic blue · Default","navy"],
 ["beige","Beige light","Warm & soft","beige"],
 ["black-blue","Alienware","Black & blue","black-blue"],
 ["glass","Glass","Clear neutral glass","glass"],
 ["life","Life","Colourful","life"],
 ["brown-gold","Brown & gold","Warm & rich","brown-gold"],
 ["black-gold","Black & gold","Charcoal & bright gold","black-gold"],
];
const themedPalettes={
 beige:["#f8f5ef","#fffdf8","#24201a","#685f54","#73542e","#d4cbbd"],
 "black-blue":["#161719","#26282b","#f4f7fa","#c1cad4","#65c9ff","#435363"],
 glass:["#151515","#282828","#f7f7f7","#c0c0c0","#e2e2e2","#535353"],
 life:["#17152b","#25223b","#f5f1ff","#c6bddc","#b5a4ff","#615977"],
 "brown-gold":["#241a14","#36281d","#fff1dc","#d9c3a2","#f2c76e","#715a3e"],
 "black-gold":["#0d0e10","#1a1b1f","#f7f3e9","#bdb8ac","#ffcf55","#50452e"]
};
const fontOptions={
 default:'-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol"',
 system:'"Segoe UI",system-ui,sans-serif',
 inter:'Inter,system-ui,"Segoe UI",sans-serif',
 roboto:'Roboto,Arial,sans-serif',

};
const paletteKeys=["bg","panel","text","muted","accent","line","danger","success","warning"];
const pref={theme:"dashboard",glass:true,level:45,width:"current",font:"default",size:14,custom:null};
function luminance(hex){
 const channels=hex.slice(1).match(/../g).map(byte=>parseInt(byte,16)/255)
  .map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4);
 return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
}
function parseTheme(theme){
 if(!theme||theme.version!==1||typeof theme.name!=="string"||!theme.name.trim()||theme.name.length>40||
    !theme.colors||Array.isArray(theme.colors)||Object.keys(theme.colors).length!==paletteKeys.length)
  throw new Error("Use a version 1 theme with a name and the nine colour tokens in the template.");
 const colors={};
 for(const key of paletteKeys){
  const value=theme.colors[key];
  if(typeof value!=="string"||!/^#[0-9a-f]{6}$/i.test(value))throw new Error("Theme colours must be six-digit hex values.");
  colors[key]=value;
 }
 for(const surface of [colors.bg,colors.panel]){
  if(luminance(surface)>.12)throw new Error("Imported palettes need dark backgrounds. Use Beige light or White for a light palette.");
  for(const key of ["text","muted","accent","danger","success","warning"]){
   const values=[luminance(surface),luminance(colors[key])];
   if((Math.max(...values)+.05)/(Math.min(...values)+.05)<4.5)
    throw new Error("Text and accent colours must have at least 4.5:1 contrast against both backgrounds.");
  }
 }
 return {version:1,name:theme.name.trim(),colors};
}
try{
 const saved=JSON.parse(localStorage.getItem(prefKey));
 if(saved?.custom){try{pref.custom=parseTheme(saved.custom);}catch{}}
 const theme=saved?.theme==="black"?"black-blue":saved?.theme==="white"?"beige":saved?.theme;
 if(themeOptions.some(([key])=>key===theme)||(pref.custom&&theme==="custom"))pref.theme=theme;
 for(const key of ["glass"])if(typeof saved?.[key]==="boolean")pref[key]=saved[key];
 if(Number.isInteger(saved?.level)&&saved.level>=0&&saved.level<=100)pref.level=saved.level;
 if(["current","wide"].includes(saved?.width))pref.width=saved.width;
 if(Object.hasOwn(fontOptions,saved?.font))pref.font=saved.font;
 if(Number.isInteger(saved?.size)&&saved.size>=12&&saved.size<=22)pref.size=saved.size;
}catch{}
function currentThemeName(){return pref.theme==="custom"?pref.custom.name:themeOptions.find(([key])=>key===pref.theme)[1];}
function renderThemeCards(){
 const options=pref.custom?[...themeOptions,["custom",pref.custom.name,"Imported palette","custom"]]:themeOptions;
 const markup=items=>items.map(([key,label,detail,preview])=>
  `<button class="appearance-tile" type="button" data-appearance-theme="${key}" aria-pressed="${pref.theme===key}"><span class="theme-preview ${preview}" aria-hidden="true"><i></i><b></b></span><strong>${esc(label)}</strong><small>${esc(detail)}</small></button>`).join("");
 $("appearanceThemes").innerHTML=markup(options);
 if(pref.custom){
  const preview=$("appearanceThemes").querySelector(".theme-preview.custom");
  for(const key of ["bg","panel","accent"])preview.style.setProperty("--preview-"+key,pref.custom.colors[key]);
 }
}
const styleTokens=["bg","paper","ink","muted","accent","line","nav","nav2","nav3","field","soft","surface","focus"];
function applyPalette(root){
 for(const key of styleTokens)root.style.removeProperty("--"+key);
 const custom=pref.theme==="custom"?pref.custom.colors:null;
 const palette=custom?[custom.bg,custom.panel,custom.text,custom.muted,custom.accent,custom.line]:themedPalettes[pref.theme];
 if(!palette)return;
 const [bg,paper,ink,muted,accent,line]=palette;
 const nav=pref.theme==="beige"?"#3b3127":bg;
 const values={bg,paper,ink,muted,accent,line,nav,nav2:pref.theme==="beige"?"#554536":paper,
  nav3:"color-mix(in srgb, "+nav+" 73%, "+accent+")",
  field:"color-mix(in srgb, "+paper+" 78%, "+bg+")",
  soft:"color-mix(in srgb, "+paper+" 85%, "+accent+")",focus:accent,surface:paper};
 Object.entries(values).forEach(([key,value])=>root.style.setProperty("--"+key,value));
}
function syncAppearance(save=false){
 const root=document.documentElement;
 root.dataset.theme=["beige","white"].includes(pref.theme)?"white":"dashboard";
 root.dataset.background=pref.theme==="black"?"deep-black":"standard";
 root.dataset.palette=pref.theme;
 root.dataset.contentWidth=pref.width;
 root.style.setProperty("--glass-level",String(pref.glass?pref.level/100:0));
 root.style.setProperty("--foundation-font",fontOptions[pref.font]);
 root.style.setProperty("--foundation-font-size",pref.size+"px");
 applyPalette(root);
 $("appearanceFont").value=pref.font;$("appearanceFontSize").value=String(pref.size);
 
 $("glassToggle").checked=pref.glass;$("glassLevel").value=String(pref.level);
 $("glassLevel").disabled=!pref.glass;
 $("glassValue").value=pref.level+"%";
 document.querySelectorAll("button[data-content-width]").forEach(button=>
  button.setAttribute("aria-pressed",String(button.dataset.contentWidth===pref.width)));
 $("appearancePanel").querySelectorAll("[data-appearance-theme]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.appearanceTheme===pref.theme)));
 if(save){
  try{localStorage.setItem(prefKey,JSON.stringify(pref));$("appearanceSaveStatus").textContent="Saved in this browser.";}
  catch{$("appearanceSaveStatus").textContent="Applied for this page. The browser couldn’t save the preference.";}
 }
}
function openAppearance(open){
 const dialog=$("appearancePanel");
 if(open&&!dialog.open){dialog.showModal();$("themeToggle").setAttribute("aria-expanded","true");}
 else if(!open&&dialog.open)dialog.close();
}
$("appearanceFontSize").innerHTML=Array.from({length:11},(_,index)=>index+12)
 .map(size=>`<option value="${size}">${size} px</option>`).join("");
renderThemeCards();
$("themeToggle").addEventListener("click",()=>{openAppearance(true);});
$("closeAppearance").onclick=()=>openAppearance(false);
$("appearancePanel").addEventListener("close",()=>{
 $("themeToggle").setAttribute("aria-expanded","false");$("themeToggle").focus();
});
$("appearancePanel").addEventListener("click",event=>{
 if(event.target!==event.currentTarget)return;
 const box=event.currentTarget.getBoundingClientRect();
 if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)openAppearance(false);
});
function chooseAppearanceTheme(event){
 const button=event.target.closest("[data-appearance-theme]");
 if(button){pref.theme=button.dataset.appearanceTheme;syncAppearance(true);}
}
$("appearanceThemes").onclick=chooseAppearanceTheme;
document.querySelectorAll("button[data-content-width]").forEach(button=>button.onclick=()=>{pref.width=button.dataset.contentWidth;syncAppearance(true);});
$("appearanceFont").onchange=event=>{pref.font=event.target.value;syncAppearance(true);};
$("appearanceFontSize").onchange=event=>{pref.size=Number(event.target.value);syncAppearance(true);};
$("glassToggle").onchange=event=>{pref.glass=event.target.checked;syncAppearance(true);};
$("glassLevel").oninput=event=>{pref.level=Number(event.target.value);syncAppearance(true);};
$("importTheme").onclick=()=>$("themeFile").click();
$("themeFile").onchange=async event=>{
 const input=event.currentTarget,file=input.files[0];if(!file)return;
 const status=$("appearanceImportStatus");
 try{
  if(file.size>4096)throw new Error("Use a theme JSON file up to 4 KB.");
  pref.custom=parseTheme(JSON.parse(await file.text()));pref.theme="custom";renderThemeCards();syncAppearance(true);
  status.textContent="Theme imported: "+pref.custom.name;
 }catch(error){status.textContent=error instanceof SyntaxError?"Invalid JSON. Start from the template.":error.message;}
 finally{input.value="";}
};
$("themeTemplate").onclick=()=>{
 const template={version:1,name:"My theme",colors:{bg:"#241a14",panel:"#36281d",text:"#fff1dc",muted:"#d9c3a2",accent:"#f2c76e",line:"#715a3e",danger:"#ffb6ae",success:"#a8deb1",warning:"#f2c76e"}};
 const url=URL.createObjectURL(new Blob([JSON.stringify(template,null,2)],{type:"application/json"}));
 const link=document.createElement("a");link.href=url;link.download="foundation-theme.json";link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
syncAppearance();

connectLibraryControls(options);
}
return Object.freeze({start});
})();
