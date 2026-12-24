const el=s=>document.querySelector(s);
const url=el('#url'), titleField=el('#title'), format=el('select'), out=el('#out'), copy=el('button'), note=el('#note');
function clean(raw){
 try{
 const u=new URL(raw);
 if(u.protocol!=='https:' || !['jarwalnews.com','www.jarwalnews.com'].includes(u.host)||u.username||u.password)return '';
 for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid$|gclid$)/i.test(k))u.searchParams.delete(k);
 return u.href;
 }catch{return ''}
}
function render(){
 const href=clean(url.value), label=titleField.value.trim();
 copy.disabled=!href||!label;
 copy.textContent='Copy '+format.value;
 note.textContent=!href?'Paste a public https://jarwalnews.com/ link.':!label?'Enter link text.':'Check the source and link text before copying.';
 const a=document.createElement('a');
 a.href=href;a.textContent=label;
 const md='['+Array.from(label,c=>'\\[]*_<>~`&'.includes(c)?'\\'+c:c).join('')+'](<'+href+'>)';
 out.value=copy.disabled?'':[a.outerHTML,md,href][format.selectedIndex];
}
document.oninput=render;
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(out.value);note.textContent='Copied. Paste into your editor.'}
 catch{out.select();note.textContent='Press Ctrl+C or ⌘C to copy.'}
};
render();
chrome.tabs.query({active:true,currentWindow:true}).then(([tab])=>{
 const link=clean(tab?.url);
 if(!link||url.value)return;
 url.value=link;
 if(new URL(link).pathname!=='/'&&tab.title)titleField.value=tab.title.replace(/\s+[|–—-]\s+Jarwal News$/i,'');
 render();
}).catch(()=>{});
