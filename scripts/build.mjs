import { mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { content } from './content.mjs';
import config from '../site.config.mjs';
const components = JSON.parse(await readFile(new URL('./components.json', import.meta.url)));
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for (const [key,value] of Object.entries(config)) if (value && !/^https:\/\//.test(value)) throw new Error(`${key} must be an HTTPS URL`);
const icons = {
  arrow:'<path d="M19 12H5m6-6-6 6 6 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  sliders:'<path d="M4 7h7m5 0h4M4 17h3m5 0h8"/><circle cx="13" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  article:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>'
};
const icon = n => `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const files = ['01-electro-storefront','02-categories-and-products','03-product-details','04-featured-products','05-blog-and-buying-guides','06-homepage-components'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true});
await cp('src/style.css','dist/assets/style.css');
await cp('src/app.js','dist/assets/app.js');
await writeFile('dist/.nojekyll','');

function page(lang, route, guide=false) {
  const t=content[lang], ar=lang==='ar', depth=route.split('/').filter(Boolean).length;
  const base='../'.repeat(depth), asset=f=>base+'assets/'+f;
  const home=base+lang+'/', guideUrl=home+'guide/', other=base+(ar?'en':'ar')+'/'+(guide?'guide/':'');
  const image=(file,alt,cls='',eager=false)=>`<img class="${cls}" src="${asset('previews/'+file)}" alt="${escape(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="1600" height="900">`;
  const logo=`<img src="${asset('brand/electro-logo.svg')}" width="140" height="36" alt="Electro" class="logo">`;
  const action=(href,text,cls='button')=>`<a class="${cls}" href="${escape(href)}">${text}${icon('arrow')}</a>`;
  const optionalLinks=[config.themeStoreUrl&&action(config.themeStoreUrl,t.storeLink),config.demoUrl&&action(config.demoUrl,t.demoLink,'button button-outline')].filter(Boolean).join('');
  const canonical=config.siteUrl ? new URL(route,config.siteUrl.replace(/\/?$/,'/')).href : '';
  const head=`<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${guide?t.guideTitle+' — Electro':t.title}</title><meta name="description" content="${escape(guide?t.guideIntro:t.description)}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(guide?t.guideTitle:t.title)}"><meta property="og:description" content="${escape(t.description)}">${canonical?`<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${escape(new URL('assets/previews/01-electro-storefront.webp',config.siteUrl.replace(/\/?$/,'/')).href)}">`:''}<meta name="theme-color" content="#132b45"><link rel="icon" href="${asset('brand/favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${asset('style.css')}">${config.fontStylesheet?`<link rel="preconnect" href="https://cdn.salla.network" crossorigin><link rel="stylesheet" href="${escape(config.fontStylesheet)}">`:''}<script src="${asset('app.js')}" defer></script></head><body>
  <a class="skip" href="#main">${t.skip}</a><header class="site-header"><div class="container nav-inner"><a href="${home}" aria-label="${t.name}">${logo}</a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation">${icon('grid')}<span>${t.menu}</span></button><nav id="navigation" aria-label="${t.menu}"><a href="${guide?home:''}#design">${t.nav[0]}</a><a href="${guide?home:''}#components">${t.nav[1]}</a><a href="${guideUrl}" ${guide?'aria-current="page"':''}>${t.nav[2]}</a></nav><a class="language" href="${other}" lang="${ar?'en':'ar'}" hreflang="${ar?'en':'ar'}">${t.language}</a></div></header>`;
  const footer=`<footer><div class="container footer-top"><a href="${home}">${logo}</a><p>${t.footer}</p><a href="${guideUrl}">${t.guideLink}</a>${config.supportUrl?`<a href="${escape(config.supportUrl)}">${t.support}</a>`:''}</div><div class="container footer-bottom"><small>© ${new Date().getFullYear()} Electro</small><small>${t.rights}</small></div></footer>`;
  if (guide) return head+`<main id="main" class="guide container"><div class="guide-intro">${action(home,t.back,'text-link')}<h1>${t.guideTitle}</h1><p>${t.guideIntro}</p></div><div class="guide-layout"><aside><nav aria-label="${t.guideNav}">${t.guideSections.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}</nav></aside><article>${t.guideSections.map(([id,title,text])=>`<section id="${id}"><h2>${title}</h2><p>${text}</p>${id==='layout'?image('06-homepage-components.webp',t.previewTabs[5]):id==='products'?image('02-categories-and-products.webp',t.previewTabs[1]):''}</section>`).join('')}</article></div></main>`+footer+'</body></html>';
  return head+`<main id="main">
  <section class="hero"><div class="container hero-content"><p class="platform"><span class="status-dot"></span>${t.platform}</p><h1>${t.hero}</h1><p class="hero-intro">${t.intro}</p><div class="hero-actions">${action('#design',t.explore)}<a class="text-link" href="#components">${t.components}</a></div></div><div class="container hero-stage"><div class="browser-frame"><div class="browser-chrome"><span></span><span></span><span></span><p>Electro</p>${icon('grid')}</div>${image('home-desktop.png',t.previewTabs[0],'desktop-shot',true)}</div><div class="phone-frame hero-phone"><img src="${asset('previews/home-mobile.png')}" width="780" height="1688" alt="${t.mobileLabel}" decoding="async"></div></div><div class="container stats">${t.stats.map(([n,label])=>`<div><strong dir="auto">${n}</strong><span>${label}</span></div>`).join('')}</div></section>
  <section id="design" class="section container design"><div class="section-heading"><h2>${t.previewTitle}</h2><p>${t.previewText}</p></div><div class="preview-tabs" role="tablist" aria-label="${t.nav[0]}">${t.previewTabs.map((name,i)=>`<button type="button" role="tab" id="preview-tab-${i}" aria-controls="preview-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" data-preview="${i}">${name}</button>`).join('')}</div><div class="preview-panels">${files.map((f,i)=>`<div role="tabpanel" id="preview-panel-${i}" aria-labelledby="preview-tab-${i}" tabindex="0" ${i?'hidden':''}><button class="image-open" data-image="${asset('previews/'+f+'.webp')}" data-title="${escape(t.previewTabs[i])}" aria-label="${t.expand} — ${t.previewTabs[i]}">${image(f+'.webp',t.previewTabs[i],'preview-image')}<span class="expand-label">${icon('expand')}${t.expand}</span></button></div>`).join('')}</div><p class="caption">${t.screenshotNote}</p></section>
  <section class="section feature-section"><div class="container feature-layout"><div class="section-heading"><h2>${t.featuresTitle}</h2><p>${t.featuresText}</p></div><div class="feature-list">${t.features.map(([ic,title,text])=>`<article>${icon(ic)}<div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div></div></section>
  <section id="components" class="section container components"><div class="section-heading"><h2>${t.blocksTitle}</h2><p>${t.blocksText}</p></div><div class="gallery-tools"><div class="filters" aria-label="${t.components}">${t.filters.map((name,i)=>`<button type="button" data-filter="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div><label class="search">${icon('search')}<input type="search" placeholder="${t.search}" aria-label="${t.search}"></label></div><p class="result-count" aria-live="polite" data-unit="${t.count}">22 ${t.count}</p><div class="component-grid">${components.map(c=>`<button type="button" class="component-card" data-group="${c.group}" data-name="${escape(c[lang])}" data-image="${asset('components/'+c.file)}" data-title="${escape(c[lang])}"><span class="component-image"><img src="${asset('components/'+c.file)}" alt="" width="1200" height="750" loading="lazy" decoding="async"></span><span class="component-title">${escape(c[lang])}${icon('expand')}</span></button>`).join('')}</div><p class="no-results" hidden>${t.noResults}</p><button class="button button-outline show-more" type="button" hidden data-more="${t.showMore}" data-less="${t.showLess}" aria-expanded="false">${t.showMore}${icon('plus')}</button></section>
  <section class="section product-section"><div class="container editorial"><div class="editorial-copy"><h2>${t.productTitle}</h2><p>${t.productText}</p><ul class="check-list">${t.productPoints.map(x=>`<li>${icon('check')}${x}</li>`).join('')}</ul></div><button class="editorial-image image-open" data-image="${asset('previews/03-product-details.webp')}" data-title="${t.previewTabs[2]}" aria-label="${t.expand} — ${t.previewTabs[2]}">${image('03-product-details.webp',t.previewTabs[2])}<span class="expand-label">${icon('expand')}</span></button></div></section>
  <section class="mobile-section"><div class="container mobile-layout"><div class="mobile-copy"><h2>${t.mobileTitle}</h2><p>${t.mobileText}</p><dl>${t.mobilePoints.map(([title,text])=>`<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl></div><div class="mobile-visual"><div class="phone-frame back-phone"><img src="${asset('previews/product-mobile.png')}" width="780" height="1688" loading="lazy" alt="${t.previewTabs[2]}"></div><div class="phone-frame front-phone"><img src="${asset('previews/home-mobile.png')}" width="780" height="1688" loading="lazy" alt="${t.mobileLabel}"></div></div></div></section>
  <section class="section container editorial blog-section"><div class="editorial-copy"><h2>${t.blogTitle}</h2><p>${t.blogText}</p><a href="#design" class="text-link" data-select-preview="4">${t.previewTabs[4]}${icon('arrow')}</a></div><button class="editorial-image image-open" data-image="${asset('previews/05-blog-and-buying-guides.webp')}" data-title="${t.previewTabs[4]}" aria-label="${t.expand} — ${t.previewTabs[4]}">${image('05-blog-and-buying-guides.webp',t.previewTabs[4])}<span class="expand-label">${icon('expand')}</span></button></section>
  <section class="section setup-section"><div class="container"><div class="section-heading"><h2>${t.setupTitle}</h2><p>${t.setupText}</p></div><ol class="setup-steps">${t.steps.map(([title,text],i)=>`<li><span class="step-number">${ar?['١','٢','٣'][i]:i+1}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>${action(guideUrl,t.guideLink,'button button-outline')}</div></section>
  <section class="section container faq"><h2>${t.faqTitle}</h2><div>${t.faq.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>
  <section class="final-section"><div class="container"><h2>${t.finalTitle}</h2><p>${t.finalText}</p><div class="final-actions">${optionalLinks||action('#design',t.explore)}${action(guideUrl,t.guideLink,'text-link')}</div></div></section>
  </main>${footer}<dialog class="lightbox" aria-labelledby="lightbox-title"><div class="lightbox-head"><h2 id="lightbox-title"></h2><button class="close-dialog" aria-label="${t.close}">${icon('close')}</button></div><img class="lightbox-image" alt=""></dialog></body></html>`;
}
for (const lang of ['ar','en']) {
  for(const guide of [false,true]) {
    const route=lang+'/'+(guide?'guide/':'');
    await mkdir('dist/'+route,{recursive:true});
    await writeFile('dist/'+route+'index.html',page(lang,route,guide));
  }
}
await writeFile('dist/index.html',page('ar',''));
if(config.siteUrl) {
  const urls=['ar/','en/','ar/guide/','en/guide/'].map(p=>new URL(p,config.siteUrl.replace(/\/?$/,'/')).href);
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${escape(u)}</loc></url>`).join('')}</urlset>`);
}
console.log('Built Arabic and English landing pages and setup guides in dist/');
