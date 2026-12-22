'use strict';
const $ = selector=>document.querySelector(selector);
const $$ = selector=>[...document.querySelectorAll(selector)];
const icon = name=>'<svg aria-hidden="true" class="icon"><use href="#'+name+'"/></svg>';
const external = (url,body,cls='')=>'<a href="'+url+'" target="_blank" rel="noopener" class="'+cls+'">'+body+'</a>';
const root=document.documentElement;
const themeButton=$('#switch-theme');
function setTheme(dark){
  root.dataset.theme=dark?'dark':'light';
  themeButton.title='Switch to '+(dark?'light':'dark')+' mode';
  themeButton.setAttribute('aria-label',themeButton.title);
  $('meta[name=theme-color]').content=dark?'#0e1a29':'#ffffff';
}
setTheme(root.dataset.theme==='dark');
themeButton.onclick=()=>{
  setTheme(root.dataset.theme!=='dark');
  try{localStorage.setItem('zw-theme',root.dataset.theme)}catch(e){}
};

const navbar=$('#navigation'), more=$('.more-toggle'), menu=$('#hamburger'), small=matchMedia('(max-width: 800px)');
function setMore(show){
  more.setAttribute('aria-expanded',String(show));
  $('#secondary-nav').hidden=!show;
}
function openMenu(show){
  navbar.classList.toggle('open',show);
  menu.setAttribute('aria-expanded',String(show));
  menu.setAttribute('aria-label',show?'Close navigation':'Open navigation');
  menu.querySelector('use').setAttribute('href',show?'#close':'#bars');
  setMore(false);
}
more.onclick=()=>setMore($('#secondary-nav').hidden);
menu.onclick=()=>openMenu(!navbar.classList.contains('open'));
small.addEventListener('change',()=>openMenu(false));
document.addEventListener('click',ev=>{
  if (ev.composedPath().includes(menu))return;
  if (!ev.target.closest('.more')) setMore(false);
  if (!ev.target.closest('.navigation')||ev.target.closest('.navigation a')){
    if(navbar.classList.contains('open'))openMenu(false);
    setMore(false);
  }
});
document.addEventListener('keydown',ev=>{
  if (ev.key!=='Escape')return;
  if(!$('#secondary-nav').hidden){setMore(false);more.focus()}
  else if(navbar.classList.contains('open')){openMenu(false);menu.focus()}
});
document.addEventListener('focusin',ev=>{
  if(!ev.target.closest('.more'))setMore(false);
  if(!ev.target.closest('.navigation')&&navbar.classList.contains('open'))openMenu(false);
});
const sections=$$('nav a').map(a=>[a,$(a.hash)]);
function selectAnchor(){
  let hash='#about', best=-Infinity;
  const pointed=location.hash;
  for (const [a,s] of sections){
    const y=s.getBoundingClientRect().top;
    if(y<=innerHeight*.29&&(y>best+1||(Math.abs(y-best)<=1&&pointed===a.hash))){
      hash=a.hash;best=y;
    }
  }
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-2) hash=('#service'===pointed)?'#service':'#contact';
  for(const [a] of sections){
    if(a.hash===hash)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  more.classList.toggle('current',Boolean($('#secondary-nav [aria-current]')));
}
let ticking=false;
function queueAnchor(){
  if(ticking)return;
  ticking=true;
  requestAnimationFrame(()=>{ticking=false;selectAnchor()});
}
addEventListener('hashchange',queueAnchor);
addEventListener('scroll',queueAnchor,{passive:true});
addEventListener('resize',queueAnchor,{passive:true});

$('#topics').innerHTML=topics.map(t=>'<a class="topic" href="#publications" data-topic="'+t.id+'" aria-label="Papers on '+t.title+'">'+plates.topic(t.id)+'<div><h3>'+t.title+'</h3><p>'+t.body+'</p></div></a>').join('');
const newsToggle=$('#news-toggle');
const month=new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
$('#timeline').innerHTML=news.map(([date,text],i)=>'<li'+(i>4?' class="extra" hidden':'')+'><time datetime="'+date+'">'+month.format(new Date(date+'-01T00:00:00Z'))+'</time><div>'+text+'</div></li>').join('');
newsToggle.onclick=()=>{
  const show=newsToggle.getAttribute('aria-expanded')==='false';
  $$('.timeline .extra').forEach(item=>item.hidden=!show);
  newsToggle.setAttribute('aria-expanded',show);
  newsToggle.innerHTML=(show?'Show less':'View all')+icon('chevron');
};
$('#honors').innerHTML=awards.map(([award,date])=>'<li><span>'+award+'</span><span>'+date+'</span></li>').join('');
$('#journals').innerHTML=journals.map(j=>'<span>'+j+'</span>').join(' ');

const arxivURL=p=>'https://arxiv.org/abs/'+p.arxiv;
const pageURL=p=>p.url||arxivURL(p);
function authorsHtml(p){
  return p.authors.split(', ').map(a=>{
    const name=a.replace(/[†*]/g,'');
    const symbol=a.slice(name.length);
    return (name==='Zhiyuan Wang'?'<strong>'+name+'</strong>':name)+(symbol?'<sup>'+symbol+'</sup>':'');
  }).join(', ');
}
function publication(p){
  let actions=external(pageURL(p),icon('file')+'Paper');
  if(p.arxiv&&p.url)actions+=external(arxivURL(p),'arXiv');
  if(p.code)actions+=external(p.code,icon('github')+'Code');
  actions+='<button type="button" data-cite="'+p.id+'" aria-haspopup="dialog" aria-label="BibTeX for '+p.label+'">'+icon('cite')+'BibTeX</button>';
  actions+='<button type="button" data-summary="'+p.id+'" aria-expanded="false" aria-controls="summary-'+p.id+'">Summary '+icon('chevron')+'</button>';
  return '<article class="paper" id="paper-'+p.id+'">'+
    '<div class="paper-figure">'+plates.paper(p.id)+'</div><div class="paper-content">'+
    '<div class="venue"><span class="'+(p.venue==='Preprint'?'pre':'')+'">'+p.venue+' '+p.year+'</span>'+(p.track?'<span>'+p.track+'</span>':'')+'</div>'+
    '<h3>'+external(pageURL(p),p.title)+'</h3><p class="authors">'+authorsHtml(p)+'</p>'+
    '<div class="actions">'+actions+'</div><p class="synopsis" id="summary-'+p.id+'" hidden>'+p.summary+'</p></div></article>';
}
const paperList=$('#papers'),field=$('#search-field'),topicBar=$('#topic-state');
let kind='all', area='';
const filterMatches=p=>(!area||p.topics.includes(area))&&(kind==='all'||kind===p.venue.toLowerCase()||String(p.year)===kind);
const normalized=s=>s.toLowerCase().replaceAll('²','2').replace(/[^a-z0-9]/g,'');
// Keep field boundaries so a title ending in "s" cannot turn ConU into SConU.
const indexes=papers.map(p=>[p.title,p.label,p.year,p.venue,p.authors,p.track,p.journal,p.booktitle,p.arxiv,p.citationAuthors,p.citationTitle,p.doi,...p.topics]
  .filter(Boolean).map(value=>normalized(String(value))).join(' '));
const labels=papers.map(p=>normalized(p.label));
paperList.innerHTML=papers.map(publication).join('');
function updatePapers(){
  const words=field.value.trim().split(/\s+/).map(normalized).filter(Boolean);
  const exactLabel=words.join('');
  const byLabel=exactLabel!==''&&labels.includes(exactLabel);
  let n=0;
  papers.forEach((p,i)=>{
    const visible=filterMatches(p)&&(byLabel?labels[i]===exactLabel:words.every(w=>indexes[i].includes(w)));
    $('#paper-'+p.id).hidden=!visible;
    if(visible)n++;
  });
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(kind===b.dataset.filter)));
  topicBar.hidden=!area;
  if(area){
    const topic=topics.find(t=>t.id===area);
    $('.clear-topic').innerHTML=topic.title+icon('close');
    $('#topic-overview').textContent=topic.context;
  }
  $('#zero-results').hidden=n>0;
  $('#pub-count').textContent=n+' publication'+(n===1?'':'s')+' shown';
}
function resetPapers(topic=''){
  field.value='';kind='all';area=topic;
  updatePapers();
}
$$('.topic').forEach(link=>link.addEventListener('click',()=>resetPapers(link.dataset.topic)));
$('nav a[href="#publications"]').addEventListener('click',()=>resetPapers());
$$('.filters button').forEach(b=>b.onclick=()=>{kind=b.dataset.filter;updatePapers()});
$('.clear-topic').onclick=()=>{area='';updatePapers();$('.filters [aria-pressed=true]').focus({preventScroll:true})};
$('#see-all').onclick=()=>{resetPapers();$('.filters button').focus({preventScroll:true})};
$('#clear-search').onclick=()=>{resetPapers();field.focus({preventScroll:true})};
field.oninput=updatePapers;
updatePapers();

function bibtex(p){
  const type=p.venue==='Preprint'?'misc':p.journal?'article':'inproceedings';
  const authors=(p.citationAuthors||p.authors).replace(/[†*]/g,'').split(', ').map(a=>{
    let parts=a.split(' ');
    return parts.length===1?a:parts.pop()+', '+parts.join(' ');
  }).join(' and ');
  const fields={title:'{'+(p.citationTitle||p.title)+'}',author:authors,booktitle:p.booktitle,
    journal:p.journal,year:p.year,series:p.series,volume:p.volume,number:p.number,pages:p.pages,doi:p.doi};
  if(type==='misc'){fields.eprint=p.arxiv;fields.archivePrefix='arXiv'}
  fields.url=pageURL(p);
  return '@'+type+'{'+p.key+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
const modal=$('#citation');
let bibURL, resetCopy, resetMessage;
function cite(p){
  const bib=bibtex(p);
  $('#bibtex').textContent=bib;
  $('#copy-cite').innerHTML=icon('copy')+'Copy BibTeX';
  $('#cite-feedback').textContent='';
  bibURL=URL.createObjectURL(new Blob([bib+'\n'],{type:'text/plain;charset=utf-8'}));
  $('#save-cite').href=bibURL;
  $('#save-cite').download=p.key+'.bib';
  modal.showModal();
  document.body.classList.add('locked');
  $('#bibtex').scrollTop=0;
}
paperList.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');
  if(!btn)return;
  if(btn.dataset.cite) cite(papers.find(p=>p.id===btn.dataset.cite));
  if(btn.dataset.summary){
    const text=$('#summary-'+btn.dataset.summary);
    text.hidden=!text.hidden;
    btn.setAttribute('aria-expanded',!text.hidden);
  }
});
modal.addEventListener('close',()=>{
  document.body.classList.remove('locked');
  if(bibURL)URL.revokeObjectURL(bibURL);
  clearTimeout(resetCopy);
});
$('#close-cite').onclick=()=>modal.close();
modal.onclick=ev=>{if(ev.target===modal)modal.close()};
async function copyText(element){
  try{await navigator.clipboard.writeText(element.textContent);return true}
  catch(e){
    const selection=getSelection(),range=document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();selection.addRange(range);
    try{if(document.execCommand('copy')){selection.removeAllRanges();return true}}catch(e){}
    return false;
  }
}
$('#copy-cite').onclick=async()=>{
  const ok=await copyText($('#bibtex'));
  $('#copy-cite').innerHTML=ok?icon('check')+'Copied':'Text selected';
  $('#cite-feedback').textContent=ok?'Citation copied':'Citation selected. Use your copy shortcut.';
  clearTimeout(resetCopy);
  resetCopy=setTimeout(()=>$('#copy-cite').innerHTML=icon('copy')+'Copy BibTeX',2200);
};
$('#copy-address').onclick=async()=>{
  const ok=await copyText($('.email-line a'));
  const note=$('#message');
  note.textContent=ok?'Email address copied':'Address selected. Use your copy shortcut.';
  note.classList.add('visible');
  clearTimeout(resetMessage);
  resetMessage=setTimeout(()=>note.classList.remove('visible'),2400);
};
selectAnchor();
