(() => {
"use strict";
const style = document.createElement("style");style.id="foundation-table-styles";style.textContent=".ft-wrap{--ft-ink:var(--ink,var(--text,#182536));--ft-muted:var(--muted,#526477);--ft-line:var(--line,#cad5e0);--ft-paper:var(--paper,var(--panel,#fff));--ft-field:var(--field,var(--bg,#f1f5f9));--ft-soft:var(--soft,color-mix(in srgb,var(--ft-paper) 94%,var(--ft-accent)));--ft-accent:var(--focus,var(--accent,#1d668a));margin:13px 0 18px;min-width:0;color:var(--ft-ink);font-size:13px}\n.ft-wrap [hidden]{display:none!important}\n.ft-wrap :is(button,input,select){font:inherit;color:inherit}\n.ft-wrap :is(button,input,select,summary,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--ft-accent) 68%,var(--ft-line));outline-offset:2px}\n.ft-wrap button,.ft-wrap input[type=\"search\"],.ft-wrap input[type=\"number\"],.ft-wrap select{min-height:30px;border:1px solid var(--ft-line);border-radius:5px;background:var(--ft-field);padding:4px 8px}\n.ft-wrap button{cursor:pointer}\n.ft-wrap button:not(:disabled):hover,.ft-wrap button[aria-expanded=\"true\"]{background:var(--ft-soft);color:var(--ft-accent)}\n.ft-wrap button:disabled{opacity:.48;cursor:default}\n.ft-wrap input[type=\"checkbox\"]{accent-color:var(--ft-accent)}\n.ft-wrap .ft-visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}\n.ft-toolbar,.ft-actions,.ft-footer,.ft-applied,.ft-pagination{display:flex;align-items:center;flex-wrap:wrap;gap:5px 7px}\n.ft-toolbar{justify-content:space-between;margin-bottom:7px}\n.ft-search-label{flex:1 1 175px;max-width:340px}\n.ft-wrap .ft-search{display:block;width:100%;min-width:0}\n.ft-panel{margin:0 0 7px;padding:8px 9px;border:1px solid var(--ft-line);border-radius:7px;background:var(--ft-paper)}\n.ft-settings,.ft-settings fieldset{border:0;margin:0;padding:0;min-width:0}\n.ft-settings legend,.ft-settings strong{font-weight:700;padding:0;margin-bottom:5px}\n.ft-settings>input,.ft-settings fieldset>input{margin-bottom:5px}\n.ft-settings-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ft-column-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:4px 8px;max-height:240px;overflow:auto;margin-top:6px}\n.ft-column-option{display:flex;justify-content:space-between;gap:5px;border:1px solid var(--ft-line);border-radius:4px;padding:2px 5px}\n.ft-option{display:flex;align-items:center;gap:4px;overflow-wrap:anywhere;min-width:0}\n.ft-option input{flex:none}\n.ft-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,192px),1fr));gap:5px;margin-top:6px}\n.ft-filter-settings,.ft-facet{border:1px solid var(--ft-line);border-radius:5px;padding:4px 6px;min-width:0}\n.ft-filter-settings{margin-top:6px}\n.ft-wrap summary{cursor:pointer;color:var(--ft-accent);overflow-wrap:anywhere}\n.ft-values{padding-top:5px}\n.ft-values input[type=\"search\"]{display:block;width:100%;margin-bottom:5px}\n.ft-value-list{max-height:155px;overflow:auto;margin-top:5px}\n.ft-value-list .ft-option{padding:2px 0}\n.ft-value-list .ft-option>span{flex:1}\n.ft-value-list small,.ft-count,.ft-page-size,.ft-page-total{color:var(--ft-muted)}\n.ft-applied{margin:0 0 6px}\n.ft-applied button{border-radius:999px;padding:1px 7px;min-height:23px;font-size:11px;color:var(--ft-accent)}\n.ft-frame{width:100%;max-width:100%;overflow-x:auto;border:1px solid var(--ft-line);border-radius:5px}\n.ft-frame .ft-table{margin:0;border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;color:var(--ft-ink);font:inherit;min-width:100%;background:var(--ft-paper)}\n.ft-frame .ft-table th,.ft-frame .ft-table td{padding:7px 8px;border:0;border-inline-end:1px solid var(--ft-line);border-bottom:1px solid var(--ft-line);text-align:start;white-space:normal;overflow-wrap:anywhere;vertical-align:top}\n.ft-frame .ft-table :is(th,td):last-child{border-inline-end:0}\n.ft-frame .ft-table tr:last-child td{border-bottom:0}\n.ft-frame .ft-table th{position:sticky;top:0;z-index:3;background:var(--ft-field);color:var(--ft-ink)}\n.ft-frame .ft-table tbody tr:nth-child(even)>td{background:var(--ft-soft)}\n.ft-frame .ft-table .ft-pinned{position:sticky;left:var(--ft-pin,0px);z-index:2;background:var(--ft-paper);box-shadow:1px 0 0 var(--ft-line)}\n.ft-frame .ft-table th.ft-pinned{z-index:4;background:var(--ft-field)}\n.ft-frame .ft-table th.ft-drop{box-shadow:inset 3px 0 var(--ft-accent)}\n.ft-heading{display:flex;align-items:flex-start;gap:4px;min-width:0}\n.ft-heading .ft-sort,.ft-heading .ft-move{min-height:19px;padding:0;border:0;background:transparent;text-align:left}\n.ft-heading .ft-sort{font-weight:700;white-space:normal;overflow-wrap:anywhere;min-width:0}\n.ft-heading .ft-sort span,.ft-pin-mark{color:var(--ft-accent)}\n.ft-heading .ft-move{flex:none;color:var(--ft-muted);cursor:grab;touch-action:none}\n.ft-pin-mark{font-size:8px;margin-top:3px}\n.ft-resize{position:absolute;right:0;top:0;bottom:0;z-index:1;width:7px;cursor:col-resize;touch-action:none}\n.ft-resize:hover,.ft-resize:focus-visible{background:var(--ft-accent)}\n.ft-resize[aria-disabled=\"true\"]{pointer-events:none}\n.ft-footer{margin-top:6px;justify-content:flex-end}\n.ft-footer .ft-count{margin:0 auto 0 0}\n.ft-footer .ft-page-size{display:inline-flex;align-items:center;gap:4px}\n.ft-footer .ft-pagination{margin:0;padding:0}\n.ft-page-number input{width:49px;text-align:center}\n.ft-pagination button{padding:1px 7px;min-width:27px}\n.ft-empty,.ft-notice{margin:5px 0;color:var(--ft-muted)}\n.ft-notice:empty{display:none}\n@media(max-width:540px){.ft-toolbar,.ft-footer{justify-content:flex-start}.ft-search-label{max-width:none}.ft-footer .ft-count{width:100%}}\n:root[data-foundation-guide] body{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,\"Segoe UI\",Helvetica,\"Apple Color Emoji\",Arial,sans-serif,\"Segoe UI Emoji\",\"Segoe UI Symbol\"}\n:root[data-foundation-guide] :is(button,input,select,textarea){font-family:inherit}\n";document.head.append(style);
const parityStyle=document.createElement("style");parityStyle.textContent="\n@font-face{font-family:foundation-io;src:local(\"IntelOne Text Light\"),local(\"IntelOneText-Light\");font-weight:300}\n@font-face{font-family:foundation-io;src:local(\"IntelOne Text\"),local(\"IntelOneText-Regular\");font-weight:400}\n@font-face{font-family:foundation-io;src:local(\"IntelOne Text Medium\"),local(\"IntelOneText-Medium\");font-weight:500 600}\n@font-face{font-family:foundation-io;src:local(\"IntelOne Text Bold\"),local(\"IntelOneText-Bold\");font-weight:700 900}\n:root{--dashboard-table-font:foundation-io,Inter,system-ui,-apple-system,\"Segoe UI\",sans-serif}\n.ft-wrap{\n margin:13px 0 18px;padding:16px 18px;border:1px solid var(--ft-line);border-radius:11px;background:var(--ft-paper);\n color:var(--ft-ink);font:400 13px/1.4 var(--dashboard-table-font)\n}\n.ft-toolbar{position:relative;align-items:flex-start;gap:10px;margin:0 0 13px}\n.ft-title{flex:1 1 150px;min-width:0}\n.ft-title strong{display:flex;align-items:center;gap:8px;color:var(--ft-ink);font-size:18px;font-weight:400}\n.ft-icon,.foundation-reset-strip svg{width:16px;height:16px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.ft-title .ft-icon{width:18px;height:18px}\n.ft-toolbar .ft-actions.ft-control-group{display:flex;gap:1px;align-items:center;padding:3px;border:1px solid var(--ft-line);border-radius:8px;background:var(--ft-soft)}\n.ft-wrap button,.ft-wrap input[type=search],.ft-wrap input[type=number],.ft-wrap select{font-size:12px;border-radius:7px}\n.ft-control-group>button,.ft-control-group>label>select{display:inline-flex;align-items:center;gap:5px;min-height:27px;padding:4px 9px}\n.ft-control-group>button{border-color:transparent;background:transparent}\n.ft-control-group>button[aria-expanded=true]{background:var(--ft-field);border-color:var(--ft-line)}\n.ft-control-group>label>select{max-width:130px;background:var(--ft-field)}\n.ft-filter-rack{margin:0 0 13px;padding:11px 12px;border:1px solid var(--ft-line);border-radius:8px;background:var(--ft-paper)}\n.ft-filter-rack .ft-search-label{display:grid;gap:4px;flex:1 1 0;min-width:min(145px,100%);max-width:280px}\n.ft-filter-rack .ft-search-label>span,.ft-filter-name{color:var(--ft-muted);font-size:12px;font-weight:500}\n.ft-filter-rack .ft-search{width:100%;min-height:33px}\n.ft-filter-rack .ft-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:9px;margin:0}\n.ft-filter-toolbar{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:flex-end;gap:8px;margin-top:9px}\n.ft-filters:empty+.ft-filter-toolbar{margin-top:0}\n.ft-filter-toolbar .ft-apply{display:inline-flex;min-height:33px;flex:none;gap:5px;align-items:center;padding:4px 7px;border:1px solid #287b50;background:color-mix(in srgb,#287b50 16%,var(--ft-paper));color:#146540}\n[data-theme=\"dashboard\"] .ft-filter-toolbar .ft-apply,[data-foundation-guide][data-theme=dark] .ft-filter-toolbar .ft-apply{color:#71e3a1}\n.ft-filter-rack .ft-facet{padding:0;border:0;position:relative;min-width:0}\n.ft-filter-rack .ft-facet summary{display:grid;gap:4px;list-style:none;color:var(--ft-ink)}\n.ft-filter-rack .ft-facet summary::-webkit-details-marker{display:none}\n.ft-select-face{min-height:33px;display:flex;justify-content:space-between;align-items:center;gap:5px;padding:4px 8px;\n border:1px solid var(--ft-line);border-radius:7px;background:var(--ft-field);overflow:hidden}\n.ft-select-face span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ft-select-face::after{content:\"⌄\";color:var(--ft-muted);flex:none}\n.ft-filter-rack .ft-values{position:absolute;z-index:13;inset:100% 0 auto;min-width:min(220px,100%);background:var(--ft-paper);\n border:1px solid var(--ft-line);border-radius:7px;padding:7px;box-shadow:0 10px 24px #0003}\n.ft-panel{position:absolute;z-index:15;inset:100% 0 auto auto;width:min(440px,100%);max-height:min(65vh,390px);overflow:auto;\n background:var(--ft-paper);box-shadow:0 12px 30px #0005;padding:10px}\n.ft-wrap .ft-panel-close{float:right;min-height:22px;padding:1px 7px;border:0;background:transparent}\n.ft-frame{border-radius:8px}\n.ft-frame .ft-table{background:transparent;font:400 13px/1.4 var(--dashboard-table-font)}\n.ft-frame .ft-table th,.ft-frame .ft-table td{padding:9px 7px;border-inline-end:0;border-bottom:1px solid var(--ft-line)}\n.ft-frame .ft-table th{padding:8px 7px;color:var(--ft-muted);font-size:12px;font-weight:400;background:var(--ft-paper);border-inline-end:1px solid var(--ft-line)}\n.ft-frame .ft-table tbody tr:nth-child(even)>td{background:color-mix(in srgb,var(--ft-paper) 94%,var(--ft-field))}\n.ft-frame .ft-table tbody tr:hover>td{background:var(--ft-soft)}\n.ft-frame .ft-table th.ft-pinned,.ft-frame .ft-table td.ft-pinned{background:var(--ft-paper)}\n.ft-heading{padding-inline-end:5px;align-items:center;gap:5px}\n.ft-heading .ft-sort{font-weight:500;padding:0;order:0}\n.ft-wrap .ft-heading .ft-sort:hover{color:var(--ft-accent);background:transparent;border-color:transparent;box-shadow:none}\n.ft-heading .ft-sort span{color:inherit}\n.ft-heading:has([data-ft-sort]) .ft-move{order:1;font-size:12px}\n.ft-heading [data-ft-lock-head]{margin-inline-start:auto;padding:0;min-height:19px;border:0;background:transparent;order:2}\n.ft-heading [data-ft-lock-head] svg{width:14px;height:14px}\n.ft-frame th[aria-sort] .ft-sort{color:var(--ft-accent)}\n.ft-table[data-density=compact] td{padding-block:5px}\n.ft-table[data-density=comfortable] td{padding-block:13px}\n.ft-frame .ft-table[data-wrap=false] td{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.ft-cell-pill{display:inline-block;border:1px solid color-mix(in srgb,var(--ft-pill) 50%,transparent);border-radius:4px;\n background:color-mix(in srgb,var(--ft-pill) 9%,transparent);color:var(--ft-pill);padding:1px 5px;font-size:11px;font-weight:500;overflow-wrap:anywhere}\n.ft-cell-pill[data-tone='0']{--ft-pill:#126879}.ft-cell-pill[data-tone='1']{--ft-pill:#1c6d46}\n.ft-cell-pill[data-tone='2']{--ft-pill:#8b510b}.ft-cell-pill[data-tone='3']{--ft-pill:#6c469c}\n.ft-cell-pill[data-tone='4']{--ft-pill:#285f99}\n[data-theme=dashboard] .ft-cell-pill[data-tone='0'],[data-foundation-guide][data-theme=dark] .ft-cell-pill[data-tone='0']{--ft-pill:#82d3db}\n[data-theme=dashboard] .ft-cell-pill[data-tone='1'],[data-foundation-guide][data-theme=dark] .ft-cell-pill[data-tone='1']{--ft-pill:#78dca6}\n[data-theme=dashboard] .ft-cell-pill[data-tone='2'],[data-foundation-guide][data-theme=dark] .ft-cell-pill[data-tone='2']{--ft-pill:#ffc17c}\n[data-theme=dashboard] .ft-cell-pill[data-tone='3'],[data-foundation-guide][data-theme=dark] .ft-cell-pill[data-tone='3']{--ft-pill:#d7b8ff}\n[data-theme=dashboard] .ft-cell-pill[data-tone='4'],[data-foundation-guide][data-theme=dark] .ft-cell-pill[data-tone='4']{--ft-pill:#8bc5ff}\n@media(forced-colors:active){.ft-cell-pill{color:CanvasText;background:Canvas;border-color:ButtonText}}\n.ft-footer{padding-top:5px;margin-top:6px}\n.ft-pagination button{display:grid;place-items:center;min-width:27px;padding:2px 5px}\n.ft-pagination .ft-icon{width:14px;height:14px}\n.ft-local-resets{display:flex;justify-content:flex-end;gap:3px;margin-bottom:7px}\n.ft-local-resets button{display:flex;align-items:center;gap:5px;color:#9a4e2c}\n[data-theme=dashboard] .ft-local-resets button,[data-foundation-guide][data-theme=dark] .ft-local-resets button{color:#ffab7f}\n@media(max-width:540px){\n .ft-wrap{padding:10px}.ft-toolbar .ft-control-group{width:100%}.ft-filter-rack{padding:8px}\n .ft-filter-rack .ft-filters{grid-template-columns:repeat(2,minmax(0,1fr))}.ft-filter-rack .ft-values{min-width:100%}\n .ft-panel{width:100%}.ft-title strong{font-size:16px}\n}\n";document.head.append(parityStyle);
parityStyle.append(document.createTextNode("\n/* Use the same native scrollbar treatment on both axes. */\n:root{--foundation-scroll-thumb:rgb(76 105 133 / .74)}\n:root{--foundation-scroll-thumb:light-dark(rgb(76 105 133 / .74),rgb(153 183 214 / .56))}\n@media (forced-colors:none){\n  *,*::before,*::after{scrollbar-width:thin;scrollbar-color:var(--foundation-scroll-thumb) transparent}\n  @supports not (scrollbar-color:auto){\n    ::-webkit-scrollbar{width:7px;height:7px}\n    ::-webkit-scrollbar-thumb{background:var(--foundation-scroll-thumb);border-radius:8px}\n    ::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent}\n  }\n}\n"));
parityStyle.append(document.createTextNode("\n.ft-panel:has(.ft-export-menu){width:min(254px,100%);padding:7px}\n.ft-export-menu .ft-export-title{display:flex;align-items:center;gap:5px;margin:2px 0 4px;color:var(--ft-ink);font-size:12px;font-weight:650}\n.ft-export-title .ft-icon{color:var(--ft-accent)}\n.ft-export-menu p{margin:0 0 7px;font-size:11px;color:var(--ft-muted);line-height:1.4}\n.ft-export-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}\n.ft-export-options button{display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:4px;border-radius:5px;\n  border-color:color-mix(in srgb,var(--ft-export-tone) 28%,var(--ft-line));background:color-mix(in srgb,var(--ft-export-tone) 7%,var(--ft-paper));white-space:nowrap}\n.ft-export-options button[data-ft-export=md]{grid-column:span 2;justify-content:flex-start;padding-inline:7px}\n.ft-export-options .ft-icon{color:var(--ft-export-tone)}\n.ft-export-options button:hover,.ft-export-options button:focus-visible{\n  border-color:color-mix(in srgb,var(--ft-export-tone) 48%,var(--ft-line));background:color-mix(in srgb,var(--ft-export-tone) 13%,var(--ft-paper));\n  color:var(--ft-ink)\n}\n.ft-export-options [data-ft-export=pdf]{--ft-export-tone:#a84358}\n.ft-export-options [data-ft-export=html]{--ft-export-tone:#8b520e}\n.ft-export-options [data-ft-export=csv]{--ft-export-tone:#146540}\n.ft-export-options [data-ft-export=json]{--ft-export-tone:#68499b}\n.ft-export-options [data-ft-export=md]{--ft-export-tone:#126275}\n:is([data-theme=dashboard],[data-foundation-guide]) .ft-export-options [data-ft-export=pdf]{--ft-export-tone:#ffa6b5}\n:is([data-theme=dashboard],[data-foundation-guide]) .ft-export-options [data-ft-export=html]{--ft-export-tone:#ffc187}\n:is([data-theme=dashboard],[data-foundation-guide]) .ft-export-options [data-ft-export=csv]{--ft-export-tone:#74f0a7}\n:is([data-theme=dashboard],[data-foundation-guide]) .ft-export-options [data-ft-export=json]{--ft-export-tone:#d5c6ff}\n:is([data-theme=dashboard],[data-foundation-guide]) .ft-export-options [data-ft-export=md]{--ft-export-tone:#85edf7}\n"));
const siteRoot="https://abhijitxroy.github.io/foundation/";
function packPdf(pages,canvasWidth,canvasHeight,pageWidth,pageHeight){
 const encoder=new TextEncoder(),parts=[],offsets=[0];
 let length=0;
 function append(value){
  const bytes=typeof value==="string"?encoder.encode(value):value;
  parts.push(bytes);length+=bytes.size??bytes.byteLength;
 }
 function object(id,value,stream){
  offsets[id]=length;
  append(id+" 0 obj\n"+value);
  if(stream!==undefined){append("\nstream\n");append(stream);append("\nendstream");}
  append("\nendobj\n");
 }
 append("%PDF-1.4\n");
 object(1,"<< /Type /Catalog /Pages 2 0 R >>");
 const kids=pages.map((_,index)=>3+index*3);
 object(2,"<< /Type /Pages /Count "+pages.length+" /Kids ["+kids.map(id=>id+" 0 R").join(" ")+"] >>");
 pages.forEach((image,index)=>{
  const id=kids[index];
  const command="q "+pageWidth+" 0 0 "+pageHeight+" 0 0 cm /Im0 Do Q";
  object(id,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+pageWidth+" "+pageHeight+
   "] /Resources << /XObject << /Im0 "+(id+2)+" 0 R >> >> /Contents "+(id+1)+" 0 R >>");
  object(id+1,"<< /Length "+command.length+" >>",command);
  object(id+2,"<< /Type /XObject /Subtype /Image /Width "+canvasWidth+" /Height "+canvasHeight+
   " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+image.size+" >>",image);
 });
 const xref=length;
 append("xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+
  offsets.slice(1).map(offset=>String(offset).padStart(10,"0")+" 00000 n \n").join("")+
  "trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
 return new Blob(parts,{type:"application/pdf"});
}
async function renderSectionPdf(section,html){
 const template=document.createElement("template");
 template.innerHTML=html;
 const width=612,height=792,margin=42,scale=1.65;
 const canvas=document.createElement("canvas");
 canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
 const context=canvas.getContext("2d",{alpha:false});
 if(!context)throw new Error("PDF rendering is unavailable in this browser. You can still export HTML.");
 context.scale(canvas.width/width,canvas.height/height);
 const pages=[];
 let y;
 function beginPage(){
  context.fillStyle="#fff";context.fillRect(0,0,width,height);
  context.strokeStyle="#aec8d4";context.lineWidth=.7;context.beginPath();
  context.moveTo(margin,34);context.lineTo(width-margin,34);context.stroke();
  context.font="600 9px system-ui";context.fillStyle="#44677d";context.textAlign="left";
  context.fillText("FOUNDATION",margin,26);
  context.textAlign="right";context.fillText(String(pages.length+1),width-margin,height-21);
  context.textAlign="left";y=48;
 }
 async function savePage(){
  const image=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.84));
  if(!image)throw new Error("The browser could not generate the PDF page.");
  pages.push(image);beginPage();
 }
 const widthOf=text=>context.measureText(text).width;
 function wrap(text,maxWidth){
  const result=[];
  for(const line of text.split("\n")){
   let buffered="";
   for(const part of line.split(/(\s+)/u)){
    if(!part)continue;
    const candidate=buffered+part;
    if(widthOf(candidate)<=maxWidth){buffered=candidate;continue;}
    if(buffered.trim())result.push(buffered.trimEnd());
    buffered="";
    if(!part.trim())continue;
    if(widthOf(part)<=maxWidth){buffered=part;continue;}
    const units=typeof Intl.Segmenter==="function"
     ?[...new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(part)].map(item=>item.segment)
     :Array.from(part);
    for(const unit of units){
     if(buffered&&widthOf(buffered+unit)>maxWidth){result.push(buffered);buffered="";}
     buffered+=unit;
    }
   }
   if(buffered||!line)result.push(buffered);
  }
  return result;
 }
 async function textBlock(text,options={}){
  const {size=11,bold=false,indent=0,color="#1c2c3b",mono=false,gap=4}=options;
  const font=(bold?"650 ":"")+size+"px "+(mono?'Consolas,"Courier New",monospace':'system-ui,"Segoe UI",sans-serif');
  context.font=font;
  const lineHeight=size*1.42;
  const lines=wrap(text,width-2*margin-indent);
  for(const line of lines){
   if(y+lineHeight>height-margin)await savePage();
   context.font=font;context.fillStyle=color;context.fillText(line,margin+indent,y+size);
   y+=lineHeight;
  }
  y+=gap;
 }
 function flatText(node){
  if(node.nodeType===Node.TEXT_NODE)return node.textContent;
  if(node.nodeName==="BR")return "\n";
  if(node.nodeName==="IMG")return "[Image: "+(node.getAttribute("alt")||node.getAttribute("src")||"illustration")+"]";
  return [...node.childNodes].map(flatText).join("");
 }
 async function imageBlock(node,indent){
  const src=node.getAttribute("src"),description=node.getAttribute("alt")||"Illustration";
  if(src?.startsWith(siteRoot)){
   try{
    const image=new Image();
    if(new URL(src).origin!==location.origin)image.crossOrigin="anonymous";
    image.src=src;
    await Promise.race([image.decode(),new Promise((_,reject)=>setTimeout(()=>reject(new Error()),4500))]);
    const factor=Math.min((width-margin*2-indent)/image.naturalWidth,330/image.naturalHeight,1);
    const drawnHeight=image.naturalHeight*factor;
    if(y+drawnHeight>height-margin)await savePage();
    context.drawImage(image,margin+indent,y,image.naturalWidth*factor,drawnHeight);y+=drawnHeight+6;
    if(node.alt)await textBlock(node.alt,{size:9,indent,color:"#536b7e"});
    return;
   }catch{}
  }
  await textBlock("[Image: "+description+"]"+(src?" "+src:""),{size:9,indent,color:"#536b7e"});
 }
 async function block(node,indent=0){
  const tag=node.nodeName;
  if(node.nodeType===Node.TEXT_NODE){
   if(node.textContent.trim())await textBlock(node.textContent.trim(),{indent});
   return;
  }
  if(tag==="IMG"){await imageBlock(node,indent);return;}
  if(tag==="PRE"){await textBlock(node.textContent,{size:9,mono:true,indent,gap:7});return;}
  if(tag==="TABLE"){
   for(const row of node.querySelectorAll("tr")){
    const values=[...row.cells].map(cell=>flatText(cell).trim());
    await textBlock(values.join("  |  "),{size:9,indent,bold:row.cells[0]?.tagName==="TH"});
   }
   return;
  }
  if(tag==="OL"||tag==="UL"){
   let index=0;
   for(const item of node.children){
    await textBlock((tag==="OL"?++index+". ":"• ")+flatText(item).trim(),{indent:indent+11});
   }
   return;
  }
  if(/^H[1-6]$/.test(tag)){
   const size=tag==="H1"?24:tag==="H2"?17:13;
   if(y+size*3>height-margin)await savePage();
   await textBlock(flatText(node).trim(),{size,bold:true,indent,color:"#154666",gap:7});
   return;
  }
  if(tag==="A"){
   const href=node.getAttribute("href");
   await textBlock(flatText(node).trim()+(href?" · "+href:""),{size:10,indent,color:"#145f80"});
   return;
  }
  if(tag==="P"||tag==="BLOCKQUOTE"){
   const images=node.querySelectorAll("img");
   if(images.length){
    const copy=node.cloneNode(true);
    copy.querySelectorAll("img").forEach(image=>image.remove());
    if(copy.textContent.trim())await textBlock(flatText(copy).trim(),{indent});
    for(const image of images)await imageBlock(image,indent);
   }else await textBlock(flatText(node).trim(),{indent:tag==="BLOCKQUOTE"?indent+12:indent});
   return;
  }
  for(const child of node.childNodes)await block(child,indent);
 }
 beginPage();
 for(const child of template.content.childNodes)await block(child);
 await savePage();
 return packPdf(pages,canvas.width,canvas.height,width,height);
}


const sizes = [10, 20, 30, 50, 100];
const mounts = new WeakMap();
const ftIcons={"table":"<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M4 10h16M9 10v9m4-6h4m-4 3h4\"/>","filters":"<path d=\"M4 6h16M7 11h10m-7 5h4\"/>","columns":"<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M9 5v14m6-14v14\"/>","download":"<path d=\"M12 3v12m-4-4 4 4 4-4M5 15v5h14v-5\"/>","reset":"<path d=\"M20 11a8 8 0 1 1-3.6-6.7M20 4v7h-7\"/>","view":"<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"1.5\"/><path d=\"M4 9h16m-9 0v10\"/>","check":"<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"m8.5 12 2.3 2.3 4.7-5\"/>","lock":"<rect x=\"6\" y=\"10\" width=\"12\" height=\"10\" rx=\"2\"/><path d=\"M9 10V7a3 3 0 0 1 6 0v3\"/>","unlock":"<rect x=\"6\" y=\"10\" width=\"12\" height=\"10\" rx=\"2\"/><path d=\"M9 10V7a3 3 0 0 1 5.5-1.7\"/>","left":"<path d=\"m15 6-6 6 6 6\"/>","right":"<path d=\"m9 6 6 6-6 6\"/>","first":"<path d=\"M6 6v12m11-12-6 6 6 6\"/>","last":"<path d=\"M18 6v12M7 6l6 6-6 6\"/>"};
const ftIcon = name => '<svg class="ft-icon" viewBox="0 0 24 24" aria-hidden="true">'+ftIcons[name]+'</svg>';
const collator = new Intl.Collator(undefined, {numeric:true, sensitivity:"base"});
const numberText = /^[-+]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?$/;
const textOf = element => element?.textContent.trim() || "";
const html = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const unique = values => [...new Set(values)];
const clamp = (n, minimum, maximum) => Math.min(maximum, Math.max(minimum, n));
const getBy = (root, selector) => root.querySelector(selector);
let instanceId = 0, openTablePopup=null;
document.addEventListener("pointerdown",event=>{
  if(openTablePopup&&!openTablePopup.contains(event.target))openTablePopup.close();
});

function make(tag, cls) {
  const element = document.createElement(tag);
  if (cls) element.className = cls;
  return element;
}
function snapshotRows(rows, columns) {
  return Array.from(rows, (row, index) => ({
    index,
    searchText:row.dataset.text||"",
    recordId:row.dataset.bookId||"",
    cells: Array.from({length:columns.length}, (_, col) => row.cells[col]?.cloneNode(true) || make("td")),
    texts: Array.from({length:columns.length}, (_, col) => textOf(row.cells[col])),
    sort: Array.from({length:columns.length}, (_, col) => row.cells[col]?.dataset.sortValue ?? textOf(row.cells[col])),
  }));
}
function distinctParts(value, label) {
  if (!value) return [""];
  return /^(?:used in|pos|tags?|categor(?:y|ies)|subjects?|collections?|domains?)$/i.test(label)
    ? unique(value.split(/[,;\/]/).map(piece => piece.trim()).filter(Boolean))
    : [value];
}
function signedNumber(value) {
  return numberText.test(value) ? Number(value.replaceAll(",", "")) : null;
}
function compareText(left, right) {
  if (!left || !right) return left ? -1 : right ? 1 : 0;
  const a = signedNumber(left), b = signedNumber(right);
  return a !== null && b !== null ? a - b : collator.compare(left, right);
}
function viewKey(table, columns, name) {
  const scope = name || table.dataset.tableKey || location.pathname + location.hash;
  const header = columns.map(column => column.label).join("|");
  const ordinal = table.dataset.tableOrdinal || "";
  return "foundation-table-v1:" + scope + ":" + ordinal + ":" + header;
}
function readView(key, defaults) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved) return defaults();
    const base = defaults(), ids = new Set(base.order);
    const choose = value => Array.isArray(value) ? unique(value.filter(id => ids.has(id))) : [];
    const widths = {};
    for (const [id, width] of Object.entries(saved.widths || {}))
      if (ids.has(id) && Number.isFinite(width)) widths[id] = clamp(width, 72, 1200);
    const order = choose(saved.order);
    const hidden = choose(saved.hidden).slice(0, Math.max(0, ids.size - 1));
    const sort = saved.sort && ids.has(saved.sort.id) && ["ascending","descending"].includes(saved.sort.direction) ? saved.sort : null;
    return {
      order:[...order, ...base.order.filter(id => !order.includes(id))], hidden,
      pinned:choose(saved.pinned), filters:saved.filters === undefined ? base.filters : choose(saved.filters),
      widths, locked:saved.locked === true, sort, size:sizes.includes(saved.size) ? saved.size : base.size,
      density:["standard","compact","comfortable"].includes(saved.density)?saved.density:"standard", wrap:saved.wrap!==false,
    };
  } catch { return defaults(); }
}
function saveView(key, state) {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}
function normalizedHead(table) {
  if (table.tHead?.rows.length === 1) return table.tHead.rows[0];
  if (table.tHead) return null;
  const first = table.rows[0];
  if (!first || ![...first.cells].some(cell => cell.tagName === "TH")) return null;
  table.createTHead().append(first);
  return first;
}

function mount(table, options = {}) {
  if (mounts.has(table)) return mounts.get(table);
  const header = normalizedHead(table);
  const body = table.tBodies[0] || table.createTBody();
  if (!header?.cells.length || [...table.rows].some(row =>
    [...row.cells].some(cell => cell.colSpan !== 1 || cell.rowSpan !== 1))) return null;
  const id = ++instanceId;
  const columns = [...header.cells].map((cell, index) => ({
    id:"c" + index, index, label:textOf(cell) || "Column " + (index + 1),
  }));
  const columnMap = new Map(columns.map(column => [column.id, column]));
  const ids = columns.map(column => column.id);
  const authoredOrder=table.hasAttribute("data-authored-order");
  const defaultState = () => ({order:[...ids],hidden:[],pinned:authoredOrder?[ids[0]]:[],filters:[...ids],widths:{},locked:true,sort:null,size:20,density:"standard",wrap:true});
  const key = viewKey(table, columns, options.key);
  let view = readView(key, defaultState);
  if(authoredOrder)view.sort=null;
  let sourceRows = snapshotRows([...table.tBodies].flatMap(group => [...group.rows]), columns);
  let active = new Map(), draft = new Map(), page = 0, matched = [], query = "", activePanel = "";
  let values = new Map(), defaults = new Map();
  const names = options.caption || table.caption?.textContent.trim() || "Table details";
  const pageResets=!!document.querySelector("#foundationTableResets");
  const pillColumn=column=>/^(?:status|category|collection|difficulty|theme|pos|used in|type|level|area|stage|environment|os|language|priority|phase)$/i.test(column.label);

  const wrapper = make("section","ft-wrap");
  const toolbar = make("div","ft-toolbar");
  toolbar.innerHTML = `
    <div class="ft-title"><strong>${ftIcon("table")}${html(names)}</strong></div>
    <div class="ft-actions ft-control-group">
      <label><span class="ft-visually-hidden">Table view</span><select data-ft-density>
        <option value="standard">Standard view</option><option value="compact">Compact view</option><option value="comfortable">Comfortable view</option></select></label>
      <button type="button" data-ft-panel="filters" aria-controls="ft-panel-${id}" aria-expanded="false">${ftIcon("filters")}Filters</button>
      <button type="button" data-ft-panel="columns" aria-controls="ft-panel-${id}" aria-expanded="false">${ftIcon("columns")}Columns</button>
      <button type="button" data-ft-panel="export" aria-controls="ft-panel-${id}" aria-expanded="false">${ftIcon("download")}Export report</button>
    </div>`;
  const panel = make("div","ft-panel");
  panel.id = "ft-panel-" + id;
  panel.hidden = true;
  toolbar.append(panel);
  const filterRack=make("div","ft-filter-rack");
  const searchLabel=make("label","ft-search-label");
  searchLabel.innerHTML='<span>Search table</span><input type="search" class="ft-search" placeholder="Search all columns…" aria-label="Search this table">';
  const filters=make("div","ft-filters");
  filterRack.append(filters);
  const filterActions=make("div","ft-filter-toolbar");
  filterActions.innerHTML=`<button type="button" class="ft-apply" data-ft-filter-action="apply">${ftIcon("check")}Apply filters</button>`;
  filterActions.prepend(searchLabel);
  filterRack.append(filterActions);
  const resets=make("div","ft-local-resets");
  if(!pageResets)resets.innerHTML=`<button type="button" data-ft-reset="filters">${ftIcon("reset")}Reset filters</button><button type="button" data-ft-reset="view">${ftIcon("view")}Reset view</button>`;
  const applied = make("div","ft-applied");
  const frame = make("div","ft-frame");
  frame.tabIndex = 0; frame.setAttribute("role","region");frame.setAttribute("aria-label",names + ", scrollable");
  const empty = make("p","ft-empty");empty.hidden = true;empty.textContent = "No rows match these filters.";
  const footer = make("div","ft-footer");
  footer.innerHTML = `<p class="ft-count" role="status"></p>
    <label class="ft-page-size">Rows per page <select>${sizes.map(size => `<option value="${size}">${size}</option>`).join("")}</select></label>
    <nav class="ft-pagination" aria-label="Table pagination">
      <button type="button" data-ft-page="first" aria-label="First page">${ftIcon("first")}</button>
      <button type="button" data-ft-page="prev" aria-label="Previous page">${ftIcon("left")}</button>
      <label class="ft-page-number"><span class="ft-visually-hidden">Page number</span><input type="number" min="1" inputmode="numeric"></label>
      <span class="ft-page-total"></span>
      <button type="button" data-ft-page="next" aria-label="Next page">${ftIcon("right")}</button>
      <button type="button" data-ft-page="last" aria-label="Last page">${ftIcon("last")}</button>
    </nav>${authoredOrder?'<button type="button" data-ft-reset="order" hidden>Restore source order</button>':""}`;
  const notice = make("p","ft-notice");notice.setAttribute("role","status");
  const existingFrame = table.parentElement?.classList.contains("reader-table") ? table.parentElement : null;
  (existingFrame || table).before(wrapper);
  wrapper.append(toolbar);
  if(!pageResets)wrapper.append(resets);
  wrapper.append(filterRack, applied, frame, empty, footer, notice);
  frame.append(table);
  if (existingFrame && !existingFrame.children.length) existingFrame.remove();
  table.classList.add("ft-table");
  for (const old of table.querySelectorAll(":scope > colgroup")) old.remove();
  for (const group of [...table.tBodies]) if (group !== body) group.remove();
  const cols = make("colgroup");
  table.tHead.before(cols);
  const search = getBy(searchLabel, ".ft-search");
  const density=getBy(toolbar,"[data-ft-density]");
  const sizeSelect = getBy(footer,"select");

  function visibleColumns() {
    const visible = view.order.filter(col => !view.hidden.includes(col));
    return [...visible.filter(col => view.pinned.includes(col)), ...visible.filter(col => !view.pinned.includes(col))];
  }
  function initializeValues() {
    values = new Map(columns.map(col => [col.id, unique(sourceRows.flatMap(row => distinctParts(row.texts[col.index], col.label))).sort(collator.compare)]));
    defaults = new Map(columns.map(col => {
      const lengths = sourceRows.slice(0,100).map(row => row.texts[col.index].length).sort((a,b) => a-b);
      const representative = lengths[Math.floor(lengths.length * .68)] || 0;
      return [col.id,clamp(Math.max(col.label.length*8 + 43, representative*6 + 20),90,310)];
    }));
  }
  function widthOf(col) {
    return view.widths[col] ?? defaults.get(col);
  }
  function syncPinOffsets() {
    let offset = 0;
    for (const heading of header.cells) {
      if (!view.pinned.includes(heading.dataset.ftCol)) continue;
      table.querySelectorAll('[data-ft-col="' + heading.dataset.ftCol + '"]').forEach(cell => {
        cell.classList.add("ft-pinned");
        cell.style.setProperty("--ft-pin",offset + "px");
      });
      offset += heading.getBoundingClientRect().width;
    }
  }
  function syncWidths() {
    const shown=visibleColumns();
    const minimum = shown.reduce((sum, col) => sum + widthOf(col), 0);
    table.style.width = "max(100%, " + minimum + "px)";
    for (const [index, col] of shown.entries()) cols.children[index].style.width = widthOf(col) + "px";
    syncPinOffsets();
  }
  function matches(row, filter = active, omit = "") {
    if(query&&!(options.matchSearch?options.matchSearch(row,query):row.texts.some(value=>value.toLocaleLowerCase().includes(query))))return false;
    for (const [id, chosen] of filter) {
      if (id === omit || !chosen.size) continue;
      const column = columnMap.get(id);
      if (!column || !distinctParts(row.texts[column.index], column.label).some(value => chosen.has(value))) return false;
    }
    return true;
  }
  function moveColumn(from, to) {
    if (view.locked || from === to || view.pinned.includes(from) !== view.pinned.includes(to)) return;
    const before = view.order.indexOf(from), after = view.order.indexOf(to);
    if (before < 0 || after < 0) return;
    view.order.splice(before,1);
    view.order.splice(after,0,from);
    syncView();
    getBy(header, '[data-ft-move="' + from + '"]')?.focus({preventScroll:true});
  }
  function freezeWidths() {
    for (const cell of header.cells) {
      const size=cell.getBoundingClientRect().width;
      if(size)view.widths[cell.dataset.ftCol]=size;
    }
  }
  function setWidth(column, value) {
    view.widths[column] = clamp(Math.round(value),72,1200);
    const separator = getBy(header,'[data-ft-resize="' + column + '"]');
    separator?.setAttribute("aria-valuenow",String(view.widths[column]));
    syncWidths();
  }
  function sortedRows() {
    const rows = sourceRows.filter(row => matches(row));
    if (view.sort) {
      const column = columnMap.get(view.sort.id);
      const sign = view.sort.direction === "ascending" ? 1 : -1;
      rows.sort((a,b) => compareText(a.sort[column.index],b.sort[column.index])*sign || a.index-b.index);
    }
    return rows;
  }
  function pages() { return Math.max(1, Math.ceil(matched.length / view.size)); }
  function renderRows() {
    matched = sortedRows();
    page = clamp(page,0,pages()-1);
    const shown = visibleColumns();
    const fragment = document.createDocumentFragment();
    const end = Math.min(matched.length,(page+1)*view.size);
    for (const row of matched.slice(page*view.size,end)) {
      const tr = make("tr");
      for (const id of shown) {
        const cell = row.cells[columnMap.get(id).index].cloneNode(true);
        cell.dataset.ftCol = id;
        if (view.pinned.includes(id)) cell.classList.add("ft-pinned");
        const value=row.texts[columnMap.get(id).index];
        if(value&&value.length<=52&&pillColumn(columnMap.get(id))&&!cell.children.length){
          const badge=make("span","ft-cell-pill");
          badge.dataset.tone=String(Array.from(value.toLowerCase()).reduce((sum,char)=>sum+char.codePointAt(0),0)%5);
          badge.textContent=value;cell.replaceChildren(badge);
        }
        options.decorateCell?.(cell, query);
        tr.append(cell);
      }
      fragment.append(tr);
    }
    body.replaceChildren(fragment);
    empty.hidden = matched.length > 0 || sourceRows.length === 0;
    getBy(footer,".ft-count").textContent = matched.length
      ? "Showing " + (page*view.size+1).toLocaleString() + "–" + end.toLocaleString() + " of " + matched.length.toLocaleString()
      : sourceRows.length ? "0 matching rows" : "No rows";
    getBy(footer,".ft-pagination").hidden = pages() === 1;
    getBy(footer,".ft-page-total").textContent = "of " + pages();
    const pageNumber = getBy(footer,'input[type="number"]');
    pageNumber.value = String(page+1); pageNumber.max = String(pages());pageNumber.disabled = pages()===1;
    for (const control of footer.querySelectorAll("[data-ft-page]")) {
      control.disabled = ["first","prev"].includes(control.dataset.ftPage) ? page === 0 : page >= pages()-1;
    }
    sizeSelect.value=String(view.size);
    density.value=view.density;
    table.dataset.density=view.density;
    table.dataset.wrap=String(view.wrap);
    applied.hidden=!active.size;
    applied.innerHTML = [...active].filter(([,values]) => values.size).map(([id,values]) => {
      const label = columnMap.get(id)?.label || "";
      const picked = [...values].map(value => value || "(Blank)").join(", ");
      return `<button type="button" data-ft-clear="${id}" title="${html(picked)}">${html(label)} · ${values.size} <span aria-hidden="true">×</span><span class="ft-visually-hidden"> Clear filter</span></button>`;
    }).join("");
    syncPinOffsets();
  }
  function renderHeaders() {
    const restore=getBy(footer,'[data-ft-reset="order"]');
    if(restore)restore.hidden=!view.sort;
    const shown = visibleColumns();
    cols.replaceChildren(...shown.map(() => make("col")));
    header.innerHTML = shown.map((id,index) => {
      const {label} = columnMap.get(id);
      const sort = view.sort?.id === id ? view.sort.direction : "";
      const pin = view.pinned.includes(id);
      return `<th scope="col" data-ft-col="${id}" ${sort?`aria-sort="${sort}"`:""} class="${pin?"ft-pinned":""}">
        <div class="ft-heading">
          <button type="button" class="ft-move" data-ft-move="${id}" ${view.locked?"hidden":""}
            aria-label="Move ${html(label)} column" title="Drag or use Left and Right arrow keys">⠿</button>
          <button type="button" class="ft-sort" data-ft-sort="${id}" title="Sort by ${html(label)}">${html(label)} <span aria-hidden="true">${sort==="ascending"?"↑":sort==="descending"?"↓":"↕"}</span></button>
          ${pin?'<span class="ft-pin-mark" title="Pinned">●</span>':""}
          ${index===shown.length-1?`<button type="button" role="switch" aria-checked="${view.locked}" aria-label="Lock columns" data-ft-lock-head>${ftIcon(view.locked?"lock":"unlock")}</button>`:""}
          <span class="ft-resize" data-ft-resize="${id}" role="separator" aria-orientation="vertical"
            aria-label="Resize ${html(label)} column" title="Drag or use Left and Right arrow keys to resize" tabindex="${view.locked?"-1":"0"}"
            aria-disabled="${view.locked}" aria-valuemin="72" aria-valuemax="1200" aria-valuenow="${widthOf(id)}"></span>
        </div></th>`;
    }).join("");
    syncWidths();
  }
  function syncView() {
    saveView(key,view);
    renderHeaders();
    renderRows();
  }
  function sortBy(id) {
    view.sort = view.sort?.id === id && view.sort.direction === "ascending"
      ? {id,direction:"descending"} : {id,direction:"ascending"};
    page=0;syncView();
    getBy(header,'[data-ft-sort="' + id + '"]')?.focus({preventScroll:true});
  }
  function activateTablePopup(element,close){
    const previous=openTablePopup;
    if(previous&&previous.element!==element)previous.close();
    openTablePopup={element,close,contains:target=>element.contains(target)};
  }
  function setPanel(name, focus=false) {
    if(name)activateTablePopup(toolbar,()=>setPanel(""));
    else if(openTablePopup?.element===toolbar)openTablePopup=null;
    activePanel=name;
    panel.hidden=!name;
    for (const button of toolbar.querySelectorAll("[data-ft-panel]"))
      button.setAttribute("aria-expanded",String(button.dataset.ftPanel===name));
    if (!name) { panel.replaceChildren();return; }
    if(name==="columns")renderColumns();
    else if(name==="filters")renderFilterSettings();
    else renderExport();
    const close=make("button","ft-panel-close");
    close.type="button";close.dataset.ftClose="";close.setAttribute("aria-label","Close "+name+" settings");close.textContent="×";panel.prepend(close);
    if(focus)panel.querySelector("input,button")?.focus();
  }
  function renderColumns() {
    const searchValue=getBy(panel,'[data-ft-column-search]')?.value || "";
    panel.innerHTML = `<fieldset class="ft-settings"><legend>Choose table columns</legend>
      <label class="ft-visually-hidden" for="ft-col-search-${id}">Search columns</label>
      <input id="ft-col-search-${id}" data-ft-column-search type="search" placeholder="Search columns…">
      <div class="ft-actions"><button type="button" data-ft-columns="all">Select all</button><button type="button" data-ft-columns="none">Unselect all</button>
        <button type="button" data-ft-columns="default">Default</button><button type="button" data-ft-columns="widths">Reset widths</button>
        </div><details class="ft-filter-settings"><summary>Advanced</summary>
        <label class="ft-option"><input type="checkbox" data-ft-wrap ${view.wrap?"checked":""}> Wrap long values</label>
        <label class="ft-option"><input type="checkbox" role="switch" data-ft-lock ${view.locked?"checked":""}> Lock column layout</label></details>
      <div class="ft-column-list">${view.order.map(id=>{
        const label=columnMap.get(id).label,visible=!view.hidden.includes(id);
        return `<div class="ft-column-option" data-ft-option><label class="ft-option">
          <input type="checkbox" data-ft-visible="${id}" ${visible?"checked":""} ${visible&&visibleColumns().length===1?"disabled":""}> ${html(label)}</label>
          <label class="ft-option"><input type="checkbox" data-ft-pin="${id}" ${view.pinned.includes(id)?"checked":""} ${view.locked?"disabled":""}>
          <span>Pin<span class="ft-visually-hidden"> ${html(label)} column</span></span></label></div>`;
      }).join("")}</div></fieldset>`;
    const input=getBy(panel,'[data-ft-column-search]');
    input.value=searchValue;filterOptions(input,"[data-ft-option]");
  }
  function renderFilterSettings(){
    panel.innerHTML=`<fieldset class="ft-settings"><legend>Choose visible filters</legend>
      <label class="ft-visually-hidden" for="ft-filter-search-${id}">Search filters</label>
      <input id="ft-filter-search-${id}" type="search" data-ft-filter-search placeholder="Search filters…">
      <div class="ft-actions"><button type="button" data-ft-filter-action="all">Select all</button>
      <button type="button" data-ft-filter-action="none">Unselect all</button>
      <button type="button" data-ft-filter-action="default">Default</button></div>
      <div class="ft-column-list">${columns.map(({id,label})=>`<label class="ft-option" data-ft-filter-option>
      <input type="checkbox" data-ft-filter-visible="${id}" ${view.filters.includes(id)?"checked":""}> ${html(label)}</label>`).join("")}</div></fieldset>`;
  }
  function renderFilters(){
    const enabled=view.filters.map(id=>columnMap.get(id)).filter(Boolean);
    filters.replaceChildren();
    filters.insertAdjacentHTML("beforeend",enabled.map(column=>`<details class="ft-facet" data-ft-facet="${column.id}">
       <summary><span class="ft-filter-name">${html(column.label)}</span>
       <span class="ft-select-face"><span data-ft-facet-count></span></span></summary></details>`).join(""));
    syncFacetCounts();
  }
  function syncFacetCounts(){
    for(const details of filters.querySelectorAll("[data-ft-facet]")){
      const column=columnMap.get(details.dataset.ftFacet), count=draft.get(column.id)?.size||0;
      const defaults={book:"All books",author:"All authors",collection:"All collections",difficulty:"All levels",theme:"All themes",status:"All statuses",notes:"Any notes","#":"Any number"};
      getBy(details,"[data-ft-facet-count]").textContent=count?count+" selected":defaults[column.label.toLowerCase()]||"All values";
    }
  }
  function buildFacet(details) {
    if (getBy(details,".ft-values")) return;
    const id=details.dataset.ftFacet, column=columnMap.get(id);
    const choices=values.get(id)||[];
    const counts=new Map();
    for(const row of sourceRows){
      if(!matches(row,draft,id))continue;
      for(const piece of distinctParts(row.texts[column.index],column.label))counts.set(piece,(counts.get(piece)||0)+1);
    }
    const block=make("div","ft-values");
    block.innerHTML=`<input type="search" data-ft-value-search aria-label="Search ${html(column.label)} values" placeholder="Search values…">
      <div class="ft-actions"><button type="button" data-ft-value-action="all">Select visible</button><button type="button" data-ft-value-action="clear">Clear selection</button></div>
      <div class="ft-value-list">${choices.map(value=>`<label class="ft-option" data-ft-value-option>
        <input type="checkbox" data-ft-value="${html(value)}" ${draft.get(id)?.has(value)?"checked":""}> <span>${html(value||"(Blank)")}</span><small>${counts.get(value)||0}</small>
      </label>`).join("")||'<p>No values available.</p>'}</div>`;
    details.append(block);
  }
  function filterOptions(input, selector) {
    const query=input.value.trim().toLocaleLowerCase();
    const root=input.closest(".ft-values, fieldset");
    for(const option of root.querySelectorAll(selector))option.hidden=!textOf(option).toLocaleLowerCase().includes(query);
  }
  function filterControlChanged(){
    const opened=[...filters.querySelectorAll("[data-ft-facet][open]")].map(element=>element.dataset.ftFacet);
    renderFilters();
    for(const id of opened){
      const facet=getBy(filters,'[data-ft-facet="'+id+'"]');
      if(facet){facet.open=true;buildFacet(facet);}
    }
  }
  function refreshSettings(name){
    setPanel(name);
  }
  function resetFilters(){
    query="";search.value="";active=new Map();draft=new Map();page=0;renderRows();filterControlChanged();showNotice("");
  }
  function resetView(){
    view=defaultState();page=0;syncView();filterControlChanged();
    if(activePanel)setPanel(activePanel);
  }
  function handleReset(event){
    const key=event.target.closest("[data-ft-reset]")?.dataset.ftReset;
    if(key==="filters")resetFilters();
    if(key==="view")resetView();
    if(key==="order"){
      const previous=view.sort?.id;
      view.sort=null;page=0;syncView();showNotice("Source order restored.");
      if(previous)getBy(header,'[data-ft-sort="'+previous+'"]')?.focus();
    }
  }
  resets.addEventListener("click",handleReset);
  footer.addEventListener("click",handleReset);
  function renderExport(){
    const formats={"pdf":{"label":"PDF","icon":"<svg class=\"ft-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3h9l5 5v13H5zM14 3v6h5M8 14h8m-8 3h6\"/></svg>"},"html":{"label":"HTML","icon":"<svg class=\"ft-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14\"/></svg>"},"csv":{"label":"CSV","icon":"<svg class=\"ft-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 10h18M3 14h18M9 5v14m6-14v14\"/></svg>"},"json":{"label":"JSON","icon":"<svg class=\"ft-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 5H8a2 2 0 0 0-2 2v3l-2 2 2 2v3a2 2 0 0 0 2 2h2m4-14h2a2 2 0 0 1 2 2v3l2 2-2 2v3a2 2 0 0 1-2 2h-2\"/></svg>"},"md":{"label":"Markdown","icon":"<svg class=\"ft-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17V7l5 5 5-5v10m5-10v9m-3-3 3 3 3-3\"/></svg>"}};
    const options=Object.entries(formats).map(([key,format])=>
      `<button type="button" data-ft-export="${key}" aria-label="Export ${format.label}">${format.icon}<span>${format.label}</span></button>`).join("");
    panel.innerHTML=`<div class="ft-settings ft-export-menu">
      <strong class="ft-export-title">${ftIcon("download")}<span>Export table</span></strong>
      <p>All matching rows, with visible columns in their current order.</p>
      <div class="ft-export-options" role="group" aria-label="Export formats">${options}</div></div>`;
  }
  function showNotice(content) {
    notice.textContent=content;
  }
  async function exportTable(format){
    const columns=visibleColumns().map(id=>columnMap.get(id)),labels=columns.map(column=>column.label);
    const rows=matched.map(row=>columns.map(column=>row.texts[column.index]));
    const base="foundation-"+(options.exportName||"table").replace(/[^a-z0-9_-]+/gi,"-").toLowerCase();
    try{
      let blob;
      if(format==="json")blob=new Blob([JSON.stringify({columns:labels,rows},null,2)],{type:"application/json"});
      else if(format==="csv"){
        const cell=value=>'"'+(/^(?:[\t\r\n]|\s*[=+@-])/.test(value)?"'":"")+value.replaceAll('"','""')+'"';
        blob=new Blob(["\ufeff"+[labels,...rows].map(row=>row.map(cell).join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"});
      }else if(format==="md"){
        const cell=value=>value.replace(/[\\|`*_[\]~<>]/g,char=>"\\"+char).replace(/\r\n?|\n/g,"<br>");
        const renderRow=row=>"| "+row.map(cell).join(" | ")+" |";
        const delimiter="| "+labels.map(()=>"---").join(" | ")+" |";
        blob=new Blob([[renderRow(labels),delimiter,...rows.map(renderRow)].join("\n")+"\n"],{type:"text/markdown;charset=utf-8"});
      }else{
        const markup=`<h1>${html(names)}</h1><table><thead><tr>${labels.map(label=>'<th scope="col">'+html(label)+"</th>").join("")}</tr></thead><tbody>${rows.map(row=>"<tr>"+row.map(cell=>"<td>"+html(cell)+"</td>").join("")+"</tr>").join("")}</tbody></table>`;
        if(format==="html"){
          const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(names)}</title><style>
            body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#182536}h1{font-size:22px}.table-region{overflow:auto}
            table{border-collapse:collapse;min-width:100%}th,td{padding:7px 9px;border:1px solid #ced8e3;text-align:left;vertical-align:top;white-space:pre-wrap;overflow-wrap:anywhere}
            th{background:#eef3f8}tbody tr:nth-child(even){background:#f7f9fc}
          </style><main class="table-region">${markup}</main></html>`;
          blob=new Blob([page],{type:"text/html;charset=utf-8"});
        }else if(format==="pdf"){
          showNotice("Preparing PDF…");
          blob=await renderSectionPdf({title:names},markup);
        }else return;
      }
      const url=URL.createObjectURL(blob),link=make("a");
      link.href=url;link.download=base+"."+format;link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      showNotice((format==="md"?"Markdown":format.toUpperCase())+" export downloaded.");
    }catch{showNotice("The export could not be generated.");}
  }
  function panelClick(event){
    const button=event.target.closest("button");
    if(!button)return;
    if(button.hasAttribute("data-ft-close")){
      const opener=getBy(toolbar,'[data-ft-panel="'+activePanel+'"]');setPanel("");opener?.focus();return;
    }
    const columnsAction=button.dataset.ftColumns,filterAction=button.dataset.ftFilterAction,valueAction=button.dataset.ftValueAction;
    if(columnsAction){
      if(columnsAction==="all"||columnsAction==="default")view.hidden=[];
      if(columnsAction==="none")view.hidden=visibleColumns().length?view.order.filter(id=>id!==visibleColumns()[0]):view.order.slice(1);
      if(columnsAction==="default"){view.order=[...ids];view.pinned=[];}
      if(columnsAction==="widths")view.widths={};
      syncView();refreshSettings("columns");getBy(panel,'[data-ft-columns="'+columnsAction+'"]')?.focus();return;
    }
    if(filterAction==="apply"){
      active=new Map([...draft].filter(([,values])=>values.size).map(([id,values])=>[id,new Set(values)]));
      page=0;renderRows();
      for(const detail of filters.querySelectorAll("[data-ft-facet][open]"))detail.open=false;
      showNotice("Filters applied. "+matched.length+" matching "+(matched.length===1?"row.":"rows."));return;
    }
    if(filterAction==="reset"){resetFilters();return;}
    if(filterAction){
      view.filters=filterAction==="none"?[]:[...ids];saveView(key,view);filterControlChanged();refreshSettings("filters");
      getBy(panel,'[data-ft-filter-action="'+filterAction+'"]')?.focus();return;
    }
    if(valueAction){
      const details=button.closest("[data-ft-facet]"),id=details.dataset.ftFacet;
      const chosen=draft.get(id)||new Set();
      if(valueAction==="clear")chosen.clear();
      for(const input of details.querySelectorAll("[data-ft-value]")){
        if(valueAction==="all"&&!input.closest("label").hidden)chosen.add(input.dataset.ftValue);
        input.checked=chosen.has(input.dataset.ftValue);
      }
      draft.set(id,chosen);syncFacetCounts();return;
    }
    if(button.dataset.ftExport)exportTable(button.dataset.ftExport);
  }
  panel.addEventListener("click",panelClick);
  filterRack.addEventListener("click",panelClick);
  filterRack.addEventListener("toggle",event=>{
    const facet=event.target;
    if(!facet.matches("[data-ft-facet]"))return;
    if(facet.open){activateTablePopup(facet,()=>{facet.open=false;});buildFacet(facet);}
    else if(openTablePopup?.element===facet)openTablePopup=null;
  },true);
  panel.addEventListener("input",event=>{
    const input=event.target;
    if(input.hasAttribute("data-ft-column-search"))filterOptions(input,"[data-ft-option]");
    if(input.hasAttribute("data-ft-filter-search"))filterOptions(input,"[data-ft-filter-option]");
  });
  filterRack.addEventListener("input",event=>{
    if(event.target.hasAttribute("data-ft-value-search"))filterOptions(event.target,"[data-ft-value-option]");
  });
  function settingsChange(event){
    const input=event.target,{ftVisible:visible,ftPin:pin,ftFilterVisible:filter,ftValue:value}=input.dataset;
    if(visible||pin||input.hasAttribute("data-ft-lock")||input.hasAttribute("data-ft-wrap")){
      if(visible)view.hidden=input.checked?view.hidden.filter(id=>id!==visible):unique([...view.hidden,visible]);
      if(pin)view.pinned=input.checked?unique([...view.pinned,pin]):view.pinned.filter(id=>id!==pin);
      if(input.hasAttribute("data-ft-lock"))view.locked=input.checked;
      if(input.hasAttribute("data-ft-wrap"))view.wrap=input.checked;
      const advanced=getBy(panel,"details")?.open;
      syncView();refreshSettings("columns");
      if(advanced)getBy(panel,"details").open=true;
      const selector=visible?'[data-ft-visible="'+visible+'"]':pin?'[data-ft-pin="'+pin+'"]':input.hasAttribute("data-ft-wrap")?"[data-ft-wrap]":"[data-ft-lock]";
      getBy(panel,selector)?.focus();return;
    }
    if(filter){
      view.filters=input.checked?unique([...view.filters,filter]):view.filters.filter(id=>id!==filter);
      saveView(key,view);filterControlChanged();refreshSettings("filters");getBy(panel,'[data-ft-filter-visible="'+filter+'"]')?.focus();return;
    }
    if(value!==undefined){
      const id=input.closest("[data-ft-facet]").dataset.ftFacet,choice=value;
      const chosen=draft.get(id)||new Set();
      if(input.checked)chosen.add(choice);else chosen.delete(choice);
      draft.set(id,chosen);syncFacetCounts();
    }
  }
  panel.addEventListener("change",settingsChange);
  filterRack.addEventListener("change",settingsChange);
  density.onchange=()=>{view.density=density.value;syncView();};
  toolbar.addEventListener("click",event=>{
    const button=event.target.closest("button");
    if(!button)return;
    if(button.dataset.ftPanel){
      const next=activePanel===button.dataset.ftPanel?"":button.dataset.ftPanel;
      setPanel(next);
    }
  });
  search.addEventListener("input",()=>{query=search.value.trim().toLocaleLowerCase();page=0;renderRows();showNotice("");});
  applied.addEventListener("click",event=>{
    const key=event.target.closest("[data-ft-clear]")?.dataset.ftClear;
    if(!key)return;
    active.delete(key);draft.delete(key);page=0;renderRows();
    filterControlChanged();
  });
  footer.addEventListener("click",event=>{
    const action=event.target.closest("[data-ft-page]")?.dataset.ftPage;
    if(!action)return;
    page={first:0,prev:page-1,next:page+1,last:pages()-1}[action];renderRows();
  });
  sizeSelect.onchange=()=>{view.size=Number(sizeSelect.value);page=0;saveView(key,view);renderRows();};
  getBy(footer,'input[type="number"]').onchange=event=>{page=clamp((Number(event.target.value)||1)-1,0,pages()-1);renderRows();};
  header.addEventListener("click",event=>{
    if(event.target.closest("[data-ft-lock-head]")){
      view.locked=!view.locked;syncView();getBy(header,"[data-ft-lock-head]")?.focus();return;
    }
    const id=event.target.closest("[data-ft-sort]")?.dataset.ftSort;
    if(id)sortBy(id);
  });
  header.addEventListener("keydown",event=>{
    if(view.locked||!["ArrowLeft","ArrowRight"].includes(event.key))return;
    const move=event.target.dataset.ftMove,resize=event.target.dataset.ftResize;
    if(!move&&!resize)return;
    event.preventDefault();
    const direction=event.key==="ArrowLeft"?-1:1;
    if(resize){freezeWidths();setWidth(resize,widthOf(resize)+(event.shiftKey?30:10)*direction);saveView(key,view);return;}
    const shown=visibleColumns(),target=shown[shown.indexOf(move)+direction];
    if(target)moveColumn(move,target);
  });
  let pointer=null;
  header.addEventListener("pointerdown",event=>{
    if(view.locked||event.button!==0)return;
    const handle=event.target.closest("[data-ft-resize],[data-ft-move]");
    if(!handle)return;
    const {ftResize:resize,ftMove:move}=handle.dataset;
    if(resize)freezeWidths();
    pointer={handle,id:event.pointerId,column:resize||move,resize:!!resize,start:event.clientX,
      width:resize?widthOf(resize):0,target:null};
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  header.addEventListener("pointermove",event=>{
    if(!pointer||event.pointerId!==pointer.id)return;
    if(pointer.resize){setWidth(pointer.column,pointer.width+event.clientX-pointer.start);return;}
    if(Math.abs(event.clientX-pointer.start)<4)return;
    const target=document.elementFromPoint(event.clientX,event.clientY)?.closest("th[data-ft-col]");
    const valid=target?.closest("table")===table&&view.pinned.includes(target.dataset.ftCol)===view.pinned.includes(pointer.column);
    pointer.target?.classList.remove("ft-drop");
    pointer.target=valid?target:null;
    pointer.target?.classList.add("ft-drop");
  });
  function endPointer(event,cancel=false){
    if(!pointer||event.pointerId!==pointer.id)return;
    const state=pointer;pointer=null;
    state.target?.classList.remove("ft-drop");
    if(state.handle.hasPointerCapture(event.pointerId))state.handle.releasePointerCapture(event.pointerId);
    if(state.resize)saveView(key,view);
    else if(!cancel&&state.target)moveColumn(state.column,state.target.dataset.ftCol);
  }
  header.addEventListener("pointerup",endPointer);
  header.addEventListener("pointercancel",event=>endPointer(event,true));
  wrapper.addEventListener("keydown",event=>{
    if(event.key!=="Escape")return;
    const facet=getBy(filters,"[data-ft-facet][open]");
    if(facet){
      const id=facet.dataset.ftFacet, previous=active.get(id);
      if(previous?.size)draft.set(id,new Set(previous));else draft.delete(id);
      getBy(facet,".ft-values")?.remove();
      syncFacetCounts();
      facet.open=false;getBy(facet,"summary")?.focus();event.stopPropagation();return;
    }
    if(!activePanel)return;
    const opener=getBy(toolbar,'[data-ft-panel="'+activePanel+'"]');
    setPanel("");opener?.focus();event.stopPropagation();
  });
  if(typeof ResizeObserver==="function"){
    const observer=new ResizeObserver(()=>{
      if(!frame.isConnected){observer.disconnect();return;}
      syncPinOffsets();
    });
    observer.observe(frame);
  }
  initializeValues();renderFilters();syncView();
  const api={
    resetFilters,resetView,
    replaceRows(rows){
      sourceRows=snapshotRows(rows,columns);initializeValues();syncWidths();renderRows();
    },
  };
  mounts.set(table,api);
  return api;
}

function enhance(root=document, prefix=""){
  root.querySelectorAll("table").forEach((table,index)=>{
    if(!table.dataset.tableOrdinal)table.dataset.tableOrdinal=String(index+1);
    mount(table,{key:prefix||undefined,exportName:"table-"+(index+1)});
  });
}
function reset(root,mode){
  let count=0;
  for(const table of root.querySelectorAll("table")){
    const grid=mounts.get(table);
    if(!grid)continue;
    if(mode==="filters")grid.resetFilters();
    if(mode==="view")grid.resetView();
    count++;
  }
  return count;
}
window.FoundationTables=Object.freeze({mount,enhance,reset});
})();

(() => {const style=document.createElement("style");style.textContent="\n:root{--interaction-tone:var(--focus,var(--accent,#4097c5))}\n:where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{\n outline:2px solid color-mix(in srgb,var(--interaction-tone) 68%,var(--line,#61758b));outline-offset:2px\n}\n.module-card,.stat{--interaction-tone:var(--tile-tone,var(--focus,var(--accent,#4097c5)))}\n.info-pill{--interaction-tone:var(--pill-tone,var(--focus,var(--accent,#4097c5)))}\n.library-root-row,.library-child-row{--interaction-tone:var(--sidebar-icon-color,var(--focus,var(--accent,#4097c5)))}\n.area-header,.area-view .doc-card{--interaction-tone:var(--entry-tone,var(--area-tone,var(--focus,var(--accent,#4097c5))))}\n.search-line:is(:hover,:focus-within){\n border-color:color-mix(in srgb,var(--interaction-tone) 50%,var(--line));outline:none;\n box-shadow:0 0 0 2px color-mix(in srgb,var(--interaction-tone) 14%,transparent)\n}\n.search-line input:focus-visible{outline:none}\n:where(.module-card,.doc-card,.info-pill,.icon-control,.reader-nav-link,.area-filter .text-filter,\n .text-filter,.personal-form input:not([type=\"checkbox\"]),.personal-form textarea,.ft-wrap button,.ft-wrap input:not([type=\"checkbox\"]),.ft-wrap select):is(:hover,:focus-visible):not(:disabled){\n border-color:color-mix(in srgb,var(--interaction-tone) 45%,var(--line,#61758b));\n box-shadow:0 0 0 2px color-mix(in srgb,var(--interaction-tone) 12%,transparent)\n}\n[data-theme=\"dashboard\"] :is(.module-card,.doc-card):is(:hover,:focus-visible){\n border-color:color-mix(in srgb,var(--interaction-tone) 52%,var(--line))\n}\n.appearance-dialog{--interaction-tone:var(--dialog-accent)}\n.appearance-dialog :is(button,select):is(:hover,:focus-visible,.appearance-tile[aria-pressed=\"true\"],[data-content-width][aria-pressed=\"true\"]){\n border-color:color-mix(in srgb,var(--dialog-accent) 58%,var(--dialog-line));\n box-shadow:0 0 0 2px color-mix(in srgb,var(--dialog-accent) 13%,transparent)\n}\n.library-root-row:has(.nav-item.active),.library-child-row:has([aria-current]){\n background:color-mix(in srgb,var(--interaction-tone) 8%,var(--nav));\n box-shadow:inset 2px 0 color-mix(in srgb,var(--interaction-tone) 55%,var(--nav))\n}\n:where(.settings-panel a,.library-overflow,.library-caret,.library-topic):is(:hover,:focus-visible){\n box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--interaction-tone) 24%,transparent)\n}\n@media(forced-colors:active){\n .search-line:focus-within{outline:2px solid Highlight;outline-offset:2px}\n :where(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline-color:Highlight}\n}\n";document.head.append(style);})();
