const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const closeMenu = () => {menu?.setAttribute('aria-expanded','false'); nav?.classList.remove('is-open');};
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded',String(open)); nav.classList.toggle('is-open',open);
});
nav?.addEventListener('click',e=>{if(e.target.closest('a')) closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header')) closeMenu();});

const tabs = [...document.querySelectorAll('[data-preview]')];
function selectPreview(index,focus=false) {
  tabs.forEach((tab,i)=>{
    tab.setAttribute('aria-selected',String(i===index));
    tab.tabIndex=i===index?0:-1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index;
    if(i===index && focus) tab.focus();
  });
}
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>selectPreview(i));
  tab.addEventListener('keydown',e=>{
    let next=i; const rtl=document.documentElement.dir==='rtl';
    if(e.key==='ArrowRight') next=(i+(rtl?-1:1)+tabs.length)%tabs.length;
    else if(e.key==='ArrowLeft') next=(i+(rtl?1:-1)+tabs.length)%tabs.length;
    else if(e.key==='Home') next=0;
    else if(e.key==='End') next=tabs.length-1;
    else return;
    e.preventDefault();selectPreview(next,true);
  });
});
document.querySelectorAll('[data-select-preview]').forEach(link=>link.addEventListener('click',()=>selectPreview(Number(link.dataset.selectPreview))));

const cards=[...document.querySelectorAll('.component-card')];
const filters=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('.search input');
const more=document.querySelector('.show-more');
let selectedGroup=0, expanded=false;
const normalize=s=>s.toLocaleLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,'').replace(/[إأآ]/g,'ا').trim();
function filterCards() {
  const query=normalize(search?.value||'');
  const matches=cards.filter(c=>(!selectedGroup||Number(c.dataset.group)===selectedGroup)&&normalize(c.dataset.name).includes(query));
  const limited=!expanded&&!query&&!selectedGroup;
  cards.forEach(c=>{const index=matches.indexOf(c);c.hidden=index<0||(limited&&index>=6);});
  const counter=document.querySelector('.result-count');
  if(counter) counter.textContent=`${matches.length} ${counter.dataset.unit}`;
  const empty=document.querySelector('.no-results');if(empty) empty.hidden=matches.length>0;
  if(more) {more.hidden=!!query||!!selectedGroup||matches.length<=6;more.firstChild.textContent=expanded?more.dataset.less:more.dataset.more;more.setAttribute('aria-expanded',String(expanded));}
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  selectedGroup=Number(btn.dataset.filter);expanded=false;
  filters.forEach(f=>f.setAttribute('aria-pressed',String(f===btn)));filterCards();
}));
search?.addEventListener('input',filterCards);
more?.addEventListener('click',()=>{expanded=!expanded;filterCards();if(!expanded) document.querySelector('#components').scrollIntoView();});
filterCards();

const dialog=document.querySelector('.lightbox');
let opener;
document.querySelectorAll('[data-image]').forEach(btn=>btn.addEventListener('click',()=>{
  if(!dialog) return;
  opener=btn;dialog.querySelector('h2').textContent=btn.dataset.title;
  const image=dialog.querySelector('img');image.src=btn.dataset.image;image.alt=btn.dataset.title;
  dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close-dialog').focus();
}));
dialog?.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();}});
dialog?.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus({preventScroll:true});});

// Keep the same section when switching language. All section IDs are shared.
const language=document.querySelector('.language');
language?.addEventListener('click',()=>{if(location.hash) language.hash=location.hash;});
