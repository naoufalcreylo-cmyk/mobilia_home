/* Mobilia Home — one page per service (service.html?s=<id>), reached from the coloured service tiles.
   Only existing Mobilia texts are used: the service line, the related FAQ answers and, for Home Décor,
   the project steps. In the theme this is templates/page.service.json (sections/main-service.liquid). */
import { SITE, $, esc, wa, collectionUrl } from './core.js';
import { icon } from './icons.js';
import { faqTiles } from './home.js';

const extra = {
  'sur-mesure': { label: 'Voir les salons sur mesure', href: collectionUrl('salons-d-angle-sur-mesure') },
  'my-wishlist': { label: 'Voir mes favoris', href: 'collection.html?list=favoris' },
};

const tiles = list => `<ul class="services__grid" role="list">${list.map(s => `<li><a class="service service--${s.tone}" href="service.html?s=${s.id}">
    ${icon(s.icon)}<h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
    <span class="service__more">Découvrir ${icon('arrow')}</span></a></li>`).join('')}</ul>`;

/* The four services after this one (wrapping round), so the row is always full */
const next4 = s => { const all = SITE.services, i = all.indexOf(s); return [1, 2, 3, 4].map(k => all[(i + k) % all.length]); };

export function mountService() {
  const id = new URLSearchParams(location.search).get('s');
  const s = SITE.services.find(x => x.id === id);
  const main = $('#main');
  if (!s) {
    document.title = 'Nos services — Mobilia Home';
    main.innerHTML = `<section class="section"><div class="container">
      <div class="section-head"><div><span class="label">Mobilia Home</span><h1 class="h2 section-head__title">Bien plus qu’un <em>meuble</em></h1></div></div>
      ${tiles(SITE.services)}</div></section>`;
    return;
  }
  document.title = `${s.t} — Mobilia Home`;
  const msg = `Bonjour Mobilia, je souhaite en savoir plus sur le service ${s.t}.`;
  const x = extra[s.id];
  const faqs = (s.faq || []).map(i => SITE.faq[i]).filter(Boolean);
  const steps = s.id === 'home-decor' ? SITE.project.steps : [];
  main.innerHTML = `
  <section class="svc-hero service--${s.tone}" aria-labelledby="svc-title"><div class="container svc-hero__inner">
    <nav aria-label="Fil d’Ariane"><ol class="crumbs" role="list"><li><a href="index.html">Accueil</a></li><li><a href="index.html#services">Nos services</a></li><li aria-current="page">${esc(s.t)}</li></ol></nav>
    <div class="svc-hero__body">
      <span class="svc-hero__icon">${icon(s.icon)}</span>
      <div><h1 class="svc-hero__title" id="svc-title">${esc(s.t)}</h1>
      <p class="svc-hero__lead">${esc(s.d)}</p>
      <div class="svc-hero__ctas">
        <a class="btn btn--wa" href="${wa(msg)}" target="_blank" rel="noopener" data-wa-context="service_${s.id}">${icon('whatsapp', 'wa-icon')}En parler sur WhatsApp</a>
        ${x ? `<a class="btn btn--ghost" href="${x.href}">${esc(x.label)} ${icon('arrow', 'i-arrow')}</a>` : `<a class="btn btn--ghost" href="#magasins">Nos showrooms ${icon('arrow', 'i-arrow')}</a>`}
      </div></div>
    </div>
  </div></section>
  ${steps.length ? `<section class="section section--latte" aria-labelledby="svc-steps"><div class="container">
    <div class="section-head"><div><span class="label">Home Décor</span><h2 class="h2 section-head__title" id="svc-steps">Comment ça <em>marche</em></h2></div></div>
    <ol class="svc-steps" role="list">${steps.map(st => `<li><span class="svc-steps__icon" aria-hidden="true">${icon(st.i)}</span><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></li>`).join('')}</ol>
  </div></section>` : ''}
  ${faqs.length ? `<section class="section section--sand" aria-labelledby="svc-faq"><div class="container">
    <div class="section-head"><div><span class="label">Questions fréquentes</span><h2 class="h2 section-head__title" id="svc-faq">Ce qu’il faut <em>savoir</em></h2></div></div>
    ${faqTiles(faqs)}
  </div></section>` : ''}
  <section class="section" aria-labelledby="svc-more"><div class="container">
    <div class="section-head"><div><span class="label">Nos services</span><h2 class="h2 section-head__title" id="svc-more">Nos autres <em>services</em></h2></div></div>
    ${tiles(next4(s))}
  </div></section>`;
}
