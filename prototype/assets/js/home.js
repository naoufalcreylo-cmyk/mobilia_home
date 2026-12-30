/* Mobilia Home — homepage. Each function mirrors one Shopify section (sections/*.liquid).
   Layout rules (owner, Dec 2026): tight spacing between sections, one-line titles, no full stops in
   titles, no product counts, sale price red/bold with the saving shown on cards. */
import { SITE, $, $$, esc, money, img, productUrl, collectionUrl, wa, observeList, markLoaded, jsonld } from './core.js';
import { icon } from './icons.js';
import { card } from './card.js';
import { accordion, reveal } from './ui.js';

let DB;
const head = (eyebrow, title, aside = '', id = '') => `<div class="section-head">
  <div>${eyebrow ? `<span class="label">${eyebrow}</span>` : ''}<h2 class="h2 section-head__title"${id ? ` id="${id}"` : ''}>${title}</h2></div>
  ${aside ? `<div class="section-head__aside">${aside}</div>` : ''}</div>`;
const railNav = (id, label) => `<div class="rail__nav" data-rail-nav="${id}">
  <button class="icon-btn" type="button" data-rail-prev aria-label="${label} précédents" disabled>${icon('arrow')}</button>
  <button class="icon-btn" type="button" data-rail-next aria-label="${label} suivants">${icon('arrow')}</button></div>`;
const priceTag = p => `${p.cp > p.p ? `<span class="price--sale">${money(p.p)}</span> <s class="muted">${money(p.cp)}</s>` : money(p.p)}`;

/* 03 Hero — carousel: the copy, the CTAs and the photo change together */
function hero() {
  const slides = SITE.hero.map(h => ({ ...h, p: DB.get(h.product) })).filter(h => h.p);
  const slide = (h, i) => `<div class="hero__slide container hero__grid${i ? '' : ' is-active'}" role="group" aria-roledescription="diapositive" aria-label="${i + 1} sur ${slides.length}"${i ? ' inert' : ''} data-slide="${i}">
    <div class="hero__copy">
      <p class="label hero__eyebrow">${esc(h.eyebrow)}</p>
      ${i ? `<h2 class="display hero__title">${h.title}</h2>` : `<h1 class="display hero__title" id="hero-title">${h.title}</h1>`}
      <p class="body-l hero__text">${esc(h.text)}</p>
      <div class="hero__ctas">
        <a class="btn" href="${h.primary.href}">${esc(h.primary.label)} ${icon('arrow', 'i-arrow')}</a>
        <a class="link-arrow" href="${h.secondary.href}">${esc(h.secondary.label)} ${icon('arrow')}</a>
      </div>
    </div>
    <div class="hero__media">
      <div class="media">${img(h.p.i[0][0], { alt: `${h.p.c} ${h.p.n}`, sizes: '(min-width:1024px) 58vw, 100vw', eager: !i, max: 2000, w0: h.p.i[0][1], h0: h.p.i[0][2] })}</div>
      ${h.hotspot ? `<span class="hero__hotspot" style="left:${h.hotspot.x}%;top:${h.hotspot.y}%" aria-hidden="true"></span>` : ''}
      <a class="hero__tag" href="${productUrl(h.p)}" data-handle="${esc(h.p.h)}">
        <span class="pin" aria-hidden="true"></span>
        <p><span class="label muted" style="font-size:.625rem">${esc(h.p.c)}</span><strong>${esc(h.p.n)}</strong>${priceTag(h.p)}</p>
        ${icon('arrow')}
      </a>
    </div>
  </div>`;
  return `<section class="hero" aria-labelledby="hero-title" aria-roledescription="carrousel">
  <div class="hero__slides">${slides.map(slide).join('')}</div>
  ${slides.length > 1 ? `<div class="hero__controls">
    <button class="hero__arrow" type="button" data-hero="-1" aria-label="Diapositive précédente">${icon('chev-l')}</button>
    <div class="hero__dots">${slides.map((h, i) => `<button type="button" data-hero-dot="${i}" aria-label="Diapositive ${i + 1} : ${esc(h.eyebrow)}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div>
    <button class="hero__arrow" type="button" data-hero="1" aria-label="Diapositive suivante">${icon('chev-r')}</button>
  </div>` : ''}
</section>`;
}
function bindHero() {
  const slides = $$('.hero__slide'); if (slides.length < 2) return;
  const dots = $$('[data-hero-dot]'); let i = 0, timer;
  const show = n => {
    slides[i].classList.remove('is-active'); slides[i].inert = true; dots[i].removeAttribute('aria-current');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active'); slides[i].inert = false; dots[i].setAttribute('aria-current', 'true');
    markLoaded(slides[i]);
  };
  const play = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(i + 1), 6500); };
  $$('[data-hero]').forEach(b => b.addEventListener('click', () => { show(i + +b.dataset.hero); play(); }));
  dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
  const root = $('.hero');
  root.addEventListener('mouseenter', () => clearInterval(timer)); root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', () => clearInterval(timer));
  play();
}

/* 04 Trust — plain beige band */
const trust = () => `<section class="trust" aria-label="Nos engagements"><div class="container">
  <ul class="trust__list" role="list">${SITE.trust.map(t => `<li class="trust__item"><span class="trust__k">${t.k}</span><span class="trust__v">${esc(t.v)}</span></li>`).join('')}</ul>
</div></section>`;

/* 05 Shop by room — horizontal rail of tall photos, label under each image */
function rooms() {
  const extra = (SITE.roomsExtra || []).map(h => {
    const c = DB.cols.get(h); const p = DB.collection(h).find(x => x.a && x.i.length);
    return c && p ? { title: colTitle(h), href: collectionUrl(h), src: p.i[0][0] } : null;
  }).filter(Boolean);
  const items = [...SITE.rooms.map(r => ({ title: r.title, href: r.href, src: DB.get(r.image)?.i[0][0], local: r.src })), ...extra];
  return `<section class="section" aria-labelledby="rooms-title"><div class="container">
  <div class="section-head section-head--rail"><h2 class="h2 section-head__title" id="rooms-title">Aménagez chaque <em>espace</em></h2>${railNav('rooms', 'Univers')}</div>
  <div class="rail" data-rail="rooms"><ul class="rail__track rooms__rail" role="list">${items.map(r => `<li><a class="room-card" href="${r.href}">
      <div class="media">${r.local ? `<img src="${r.local}" alt="" width="800" height="800" loading="lazy" decoding="async">` : img(r.src, { alt: '', sizes: '(min-width:1024px) 22vw, 70vw', max: 900 })}</div>
      <span class="room-card__title">${esc(r.title)}</span></a></li>`).join('')}</ul></div>
</div></section>`;
}
function colTitle(h) {
  for (const n of DB.nav) for (const g of n.groups || []) for (const [hh, l] of g.items) if (hh === h) return l;
  return DB.cols.get(h)?.t || h;
}

/* 06 Campaign — compact yellow panel aligned on the product row + rail of real sale products */
function campaign() {
  const c = SITE.campaign;
  const ps = DB.list(c.products).filter(p => p.a && p.cp > p.p);
  const max = Math.max(0, ...ps.map(p => Math.round((1 - p.p / p.cp) * 100))); // ceiling of what is shown
  return `<section class="section section--latte" aria-labelledby="camp-title"><div class="container">
  <div class="campaign__grid">
    <div class="campaign__panel">
      <span class="label">${esc(c.eyebrow)}</span>
      <h2 class="campaign__title" id="camp-title">Les soldes</h2>
      ${max >= 10 ? `<p class="campaign__upto"><span>jusqu’à</span><strong>−${max}&nbsp;%</strong></p>` : ''}
      ${railNav('camp', 'Produits')}
      <a class="btn" href="${c.cta.href}">${esc(c.cta.label)} ${icon('arrow', 'i-arrow')}</a>
    </div>
    <div class="rail campaign__rail" data-rail="camp"><ul class="rail__track" role="list" data-list="super_deals">${ps.map(p => `<li>${card(p, { compact: true, sizes: '(min-width:1024px) 18vw, 60vw', list: 'super_deals' })}</li>`).join('')}</ul></div>
  </div>
</div></section>`;
}

/* Rails: prev/next scroll by one view; buttons disable at the ends */
/* Livraison et montage partout au Maroc — owner banner (sections/delivery-banner.liquid) */
function delivery() {
  const d = SITE.delivery; if (!d) return '';
  return `<section class="section ship" aria-labelledby="ship-title"><div class="container ship__grid">
  <div class="ship__copy">
    <span class="label">${esc(d.eyebrow)}</span>
    <h2 class="h2 ship__title" id="ship-title">${d.title}</h2>
    <p class="body-l">${esc(d.text)}</p>
    <ul class="ship__points" role="list">${d.points.map(p => `<li>${icon(p.i)}<span>${esc(p.t)}</span></li>`).join('')}</ul>
    <div class="ship__ctas"><a class="btn" href="${d.cta.href}">${esc(d.cta.label)}${icon('arrow')}</a><a class="link-arrow" href="${d.cta2.href}">${esc(d.cta2.label)}</a></div>
  </div>
  <a class="ship__media" href="${d.cta.href}" tabindex="-1" aria-hidden="true"><img src="${d.image}" alt="" width="1344" height="1170" loading="lazy" decoding="async"></a>
</div></section>`;
}

function bindRails() {
  $$('[data-rail]').forEach(rail => {
    const track = $('.rail__track', rail); const nav = $(`[data-rail-nav="${rail.dataset.rail}"]`); if (!nav) return;
    const prev = $('[data-rail-prev]', nav), next = $('[data-rail-next]', nav);
    const step = () => Math.max(track.clientWidth * .85, 240);
    const sync = () => { prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  });
}

/* Product pin on a photo: only the dot shows. First click opens the tag (category, name, price),
   second click on the dot — or a click on the tag — opens the product (handler in ui.js).
   Near the left/right edge the tag is anchored to that side so it never leaves the photo. */
const pinSide = x => (x < 22 ? ' pin-tag--l' : x > 78 ? ' pin-tag--r' : '');
let pinN = 0;
const pin = (p, spot) => { if (!p || !spot) return ''; const id = `pin-${++pinN}`;
  return `<div class="pin-tag${pinSide(spot.x)}" style="left:${spot.x}%;top:${spot.y}%" data-handle="${esc(p.h)}">
  <button class="pin-tag__dot" type="button" aria-expanded="false" aria-controls="${id}" data-href="${productUrl(p)}" aria-label="${esc(`${p.c} ${p.n}`)}"></button>
  <a class="pin-tag__card" id="${id}" href="${productUrl(p)}"><span class="label muted">${esc(p.c)}</span><strong>${esc(p.n)}</strong>${priceTag(p)}</a></div>`; };

/* 08 Brand story — copy column aligned top/bottom with the photos, products pinned on the photos */
function story() {
  const s = SITE.story; const [a, b] = DB.list(s.images);
  return `<section class="section" aria-labelledby="story-title"><div class="container story__grid">
  <div class="story__media">
    <div class="media story__main">${img(a.i[0][0], { alt: `${a.c} ${a.n}`, sizes: '(min-width:1024px) 45vw, 82vw', max: 1600 })}${pin(a, s.spots?.[0])}</div>
    <div class="media story__side">${img(b.i[0][0], { alt: `${b.c} ${b.n}`, sizes: '(min-width:1024px) 18vw, 40vw', max: 720 })}${pin(b, s.spots?.[1])}</div>
  </div>
  <div class="story__copy">
    <div><span class="label">${esc(s.eyebrow)}</span>
    <h2 class="h2" id="story-title">${s.title}</h2>
    <p class="body-l">${esc(s.text)}</p></div>
    <ol class="story__pillars" role="list">${s.pillars.map((p, i) => `<li><b>0${i + 1}</b><div><strong>${esc(p.t)}</strong><span>${esc(p.d)}</span></div></li>`).join('')}</ol>
    <a class="link-arrow" href="${s.cta.href}">${esc(s.cta.label)} ${icon('arrow')}</a>
  </div>
</div></section>`;
}

/* 09 Composez la pièce — every product visible in the scene photo is pinned like in the story section */
function looks() {
  const L = SITE.looks;
  return `<section class="section section--sand" aria-labelledby="looks-title"><div class="container">
  ${head('', 'Composez la <em>pièce</em>', '', 'looks-title')}
  <div class="tabs looks__tabs" role="tablist" aria-label="Scènes">${L.map((l, i) => `<button class="chip" type="button" role="tab" aria-selected="${!i}" aria-controls="look-${l.id}" id="look-tab-${l.id}" data-look="${l.id}"${i ? ' tabindex="-1"' : ''}>${esc(l.label)}</button>`).join('')}</div>
  ${L.map((l, i) => look(l, i)).join('')}
</div></section>`;
}
function look(l, i) {
  const hero = DB.get(l.hero); const pair = DB.list(l.pair).filter(p => p.a).slice(0, 4);
  if (!hero) return '';
  const all = [hero, ...pair];
  const total = all.reduce((s, p) => s + p.p, 0);
  // spots: { handle: {x, y} } in % of the displayed 4:3 scene (see docs/05-scenes-a-generer.md)
  const spots = { [hero.h]: l.spot, ...(l.spots || {}) };
  const row = (p, main) => `<li class="look__row${main ? ' is-hl' : ''}" data-handle="${esc(p.h)}">
    <div class="media">${img(p.i[0][0], { alt: '', sizes: '88px', max: 320 })}</div>
    <div><span class="look__tag">${esc(p.c)}</span><a href="${productUrl(p)}"><strong>${esc(p.n)}</strong></a>${p.cp > p.p ? `<span class="price price--sale">${money(p.p)}</span>` : `<span class="price">${money(p.p)}</span>`}</div>
    <button class="icon-btn" type="button" data-add="${esc(p.h)}" data-list="shop_the_look" aria-label="Ajouter ${esc(p.n)} au panier">${icon('plus')}</button></li>`;
  return `<div class="look" id="look-${l.id}" role="tabpanel" aria-labelledby="look-tab-${l.id}" data-list="look_${l.id}"${i ? ' hidden' : ''}>
  <div class="look__scene">
    <div class="media">${(() => { const alt = `${l.label} : ${all.filter(p => spots[p.h]).map(p => `${p.c} ${p.n}`).join(', ')}`;
      return l.scene ? `<img src="${l.scene}" alt="${esc(alt)}" width="1536" height="1024" loading="lazy" decoding="async">` : img(hero.i[0][0], { alt, sizes: '(min-width:1024px) 62vw, 100vw', max: 1600 }); })()}</div>
    ${all.filter(p => spots[p.h]).map(p => pin(p, spots[p.h])).join('')}
  </div>
  <div class="look__side">
    <h3 class="h3">${esc(l.title)}</h3>
    <ul class="look__list" role="list">${row(hero, true)}${pair.map(p => row(p)).join('')}</ul>
    <div class="look__total"><span class="small muted">L’ensemble</span><span class="price">${money(total)}</span></div>
    <button class="btn btn--block" type="button" data-add-look="${l.id}">Ajouter l’ensemble au panier</button>
  </div>
</div>`;
}
function bindLooks() {
  const tabs = $$('[data-look]');
  tabs.forEach((b, i) => {
    const sel = () => {
      tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#look-' + t.dataset.look).hidden = !on; });
      markLoaded($('#look-' + b.dataset.look));
    };
    b.addEventListener('click', sel);
    b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); });
  });
  $$('[data-add-look]').forEach(b => b.addEventListener('click', async () => {
    const l = SITE.looks.find(x => x.id === b.dataset.addLook);
    const { cart } = await import('./core.js'); const { addToCart } = await import('./ui.js');
    const hs = [l.hero, ...DB.list(l.pair).filter(p => p.a).slice(0, 4).map(p => p.h)];
    hs.slice(1).forEach(h => cart.add(h, 1));
    addToCart(hs[0], 1, 'shop_the_look');
  }));
}

/* 11 Interior project (Home Décor) — both columns share the same top and bottom lines */
const project = () => {
  const s = SITE.project;
  return `<section class="section project on-dark" aria-labelledby="proj-title"><div class="container project__grid">
  <div class="project__copy">
    <div><h2 class="h2" id="proj-title">${esc(s.title)}</h2>
    <p class="body-l">${esc(s.text)}</p></div>
    <div class="project__ctas">
      <a class="btn btn--light" href="${wa(s.message)}" target="_blank" rel="noopener" data-wa-context="project">${icon('whatsapp')}Parler à un conseiller déco</a>
      <a class="btn btn--outline-light" href="#magasins">Venir en showroom</a>
    </div>
  </div>
  <ol class="project__steps" role="list">${s.steps.map(st => `<li class="project__step"><span class="project__icon" aria-hidden="true">${icon(st.i)}</span><div><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></div></li>`).join('')}</ol>
</div></section>`;
};

/* 13 Services */
const services = () => `<section class="section" id="services" aria-labelledby="serv-title"><div class="container">
  ${head('Nos services', 'Bien plus qu’un <em>meuble</em>', '', 'serv-title')}
  <ul class="services__grid" role="list">${SITE.services.map(s => `<li><a class="service service--${s.tone}" href="service.html?s=${s.id}">
    ${icon(s.icon)}<h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
    <span class="service__more">Découvrir ${icon('arrow')}</span></a></li>`).join('')}</ul>
</div></section>`;

/* 16 FAQ */
const faq = () => `<section class="section section--sand" id="faq" aria-labelledby="faq-title"><div class="container">
  <div class="faq__head"><div><span class="label">Questions fréquentes</span><h2 class="h2" id="faq-title">Tout savoir avant de <em>commander</em></h2></div>
    <div class="faq__aside"><p>Livraison, montage, paiement, sur-mesure : les réponses de notre service client</p>
    <a class="btn btn--wa" href="${wa('Bonjour Mobilia, j’ai une question.')}" target="_blank" rel="noopener" data-wa-context="faq">${icon('whatsapp', 'wa-icon')}Poser une autre question</a></div></div>
  ${faqTiles(SITE.faq)}
</div></section>`;
/* FAQ as tiles: two columns of question cards, each opens in place (native <details>, one open at a time per page) */
export const faqTiles = (items, cls = '') => `<div class="faq__tiles${cls}">${items.map(f => `<details class="faq__tile" name="faq"><summary><span>${esc(f.q)}</span><span class="plus" aria-hidden="true"></span></summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;

function schema() {
  jsonld({
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Mobilia Home', url: SITE.shopUrl,
    logo: SITE.shopUrl + '/cdn/shop/files/mobilia-home-logo-fonce-fond-transparent.png', email: SITE.email,
    sameAs: SITE.social.map(s => s.href),
    contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.phone.tel, contactType: 'customer service', areaServed: 'MA', availableLanguage: ['fr', 'ar'] }],
  });
  SITE.stores.forEach(s => jsonld({
    '@context': 'https://schema.org', '@type': 'FurnitureStore', name: `Mobilia Home ${s.name}`, url: SITE.shopUrl,
    address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: s.city, addressCountry: 'MA' },
    telephone: s.phones.map(t => '+212' + t.replace(/\s/g, '').replace(/^0/, '')),
  }));
  jsonld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SITE.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
}

export function mountHome(db) {
  DB = db;
  $('#main').innerHTML = hero() + trust() + rooms() + campaign() + delivery() + story() + looks() + project() + services() + faq();
  bindHero(); bindRails(); bindLooks(); reveal(); markLoaded();
  $$('[data-list]').forEach(observeList);
  schema();
}
