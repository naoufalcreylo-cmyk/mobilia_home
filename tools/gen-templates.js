// Generates theme/templates/*.json from prototype/data/site.js so the prototype and the
// Shopify theme share one verified content source (real handles, FAQ answers, pack compositions).
const fs = require('fs');
const path = require('path');
global.window = {};
require('../prototype/data/site.js');
const S = window.MOBILIA_SITE;
const T = path.join(__dirname, '..', 'theme', 'templates');
fs.mkdirSync(path.join(T, 'customers'), { recursive: true });

const ROOM_COLLECTION = { 'room=salon': 'salons-d-angle-sur-mesure', 'room=sejour': 'table-a-manger-1', 'room=chambre': 'lits-adulte-1', 'room=enfant': 'lits-enfants' };
const blocks = (type, list, map) => {
  const b = {}; const order = [];
  list.forEach((x, i) => { const id = `${type}_${i + 1}`; b[id] = { type, settings: map(x, i) }; order.push(id); });
  return { blocks: b, block_order: order };
};
const href = h => h.replace(/^collection\.html\?c=/, 'shopify://collections/').replace(/^index\.html/, '/').replace(/^#/, '/#');
const strip = s => s.replace(/<[^>]+>/g, '');

// Homepage (owner layout rules, Dec 2026): tight spacing, one-line titles without full stops, no product
// counts. Removed sections: selection, packs, outlet, stores, journal, final CTA.
const CAT = require('../prototype/data/catalog.json');
// Menu label of a collection (e.g. 'buffets' -> 'Buffet'): the kind of piece expected from it
const labelOf = h => { for (const n of CAT.nav) for (const gr of n.groups || []) for (const [hh, l] of gr.items) if (hh === h) return l; return (CAT.collections.find(c => c.h === h) || {}).t || ''; };
const navTitle = h => { for (const n of CAT.nav) for (const g of n.groups || []) for (const [hh, l] of g.items) if (hh === h) return l; return h; };
const firstProduct = h => (CAT.products.find(p => p.a && p.i.length && p.cl.includes(h)) || {}).h || '';
const lookSpots = l => {
  const s = {}; (l.pair || []).slice(0, 4).forEach((h, i) => { const p = (l.spots || {})[h]; s['m' + (i + 1) + '_x'] = p ? p.x : 0; s['m' + (i + 1) + '_y'] = p ? p.y : 50; });
  return s;
};
const index = {
  sections: {
    hero: {
      type: 'hero-shoppable',
      settings: { interval: 6.5 },
      ...blocks('slide', S.hero, h => ({
        eyebrow: h.eyebrow, title: h.title, text: h.text,
        cta1_label: h.primary.label, cta1_link: href(h.primary.href),
        cta2_label: h.secondary.label, cta2_link: href(h.secondary.href),
        product: h.product, hotspot_x: h.hotspot.x, hotspot_y: h.hotspot.y,
        image_alt: strip(h.title),
      })),
    },
    trust: { type: 'trust-bar', settings: { aria_label: 'Nos engagements' }, ...blocks('item', S.trust, t => ({ key: t.k, value: t.v })) },
    rooms: {
      type: 'rooms-grid',
      settings: { background: 'ivory', eyebrow: '', title: 'Aménagez chaque <em>espace</em>' },
      ...blocks('room', [
        ...S.rooms.map(r => {
          const q = r.href.split('?')[1] || '';
          return { title: r.title, collection: ROOM_COLLECTION[q] || (q.startsWith('c=') ? q.slice(2) : r.collections[0]), image_product: r.image, image_asset: r.src ? r.src.split('/').pop() : '' };
        }),
        ...(S.roomsExtra || []).map(h => ({ title: navTitle(h), collection: h, image_product: firstProduct(h) })),
      ], r => ({ title: r.title, collection: r.collection, image_asset: r.image_asset || '', image_product: r.image_product, link: '' })),
    },
    campaign: {
      type: 'campaign',
      settings: { background: 'latte', eyebrow: S.campaign.eyebrow, title: 'Les soldes', show_upto: true, panel_color: '#6E0712', text_color: '#FAF8F4', products: S.campaign.products, collection: 'super-deals', limit: Math.min(24, S.campaign.products.length), cta_label: S.campaign.cta.label, cta_link: 'shopify://collections/super-deals', list_name: 'campaign_soldes' },
    },
    delivery: {
      type: 'delivery-banner',
      settings: { eyebrow: S.delivery.eyebrow, title: S.delivery.title, text: S.delivery.text, image_asset: S.delivery.image.split('/').pop(), cta_label: S.delivery.cta.label, cta_link: '/pages/livraison-express', cta2_label: S.delivery.cta2.label, cta2_link: '/pages/montage-gratuit' },
      ...blocks('point', S.delivery.points, p => ({ icon: p.i, text: p.t })),
    },
    story: {
      type: 'brand-story',
      settings: {
        background: 'ivory', eyebrow: S.story.eyebrow, title: S.story.title, text: `<p>${S.story.text}</p>`, image_product: S.story.images[0], image_2_product: S.story.images[1],
        show_pins: true, pin_x: S.story.spots[0].x, pin_y: S.story.spots[0].y, pin2_x: S.story.spots[1].x, pin2_y: S.story.spots[1].y,
        cta_label: S.story.cta.label, cta_link: '/#services',
      },
      ...blocks('pillar', S.story.pillars, p => ({ title: p.t, text: p.d })),
    },
    looks: {
      type: 'shop-the-look', settings: { background: 'sand', eyebrow: '', title: 'Composez la <em>pièce</em>' },
      ...blocks('scene', S.looks, l => ({ label: l.label, title: l.title, scene_asset: l.scene ? l.scene.split('/').pop() : '', product: l.hero, x: l.spot.x, y: l.spot.y, pair: l.pair, ...lookSpots(l) })),
    },
    project: {
      type: 'interior-project',
      settings: { eyebrow: '', title: S.project.title, text: S.project.text, cta_label: 'Parler à un conseiller déco', whatsapp_message: S.project.message, cta2_label: 'Venir en showroom', cta2_link: '/#magasins' },
      ...blocks('step', S.project.steps, s => ({ icon: s.i, title: s.t, text: s.d })),
    },
    services: {
      type: 'services', settings: { background: 'ivory', eyebrow: 'Nos services', title: 'Bien plus qu’un <em>meuble</em>', text: '' },
      ...blocks('service', S.services, s => ({ icon: s.icon, title: s.t, text: s.d, tone: s.tone, link: `/pages/${s.id}` })),
    },
    faq: {
      type: 'faq', settings: { background: 'sand', eyebrow: 'Questions fréquentes', title: 'Tout savoir avant de <em>commander</em>', text: 'Livraison, montage, paiement, sur-mesure : les réponses de notre service client', cta_label: 'Poser une autre question', whatsapp_message: 'Bonjour Mobilia, j’ai une question.', open_first: true, flush_top: false },
      ...blocks('question', S.faq, f => ({ question: f.q, answer: `<p>${f.a}</p>` })),
    },
  },
  order: ['hero', 'trust', 'rooms', 'campaign', 'delivery', 'story', 'looks', 'project', 'services', 'faq'],
};

const product = {
  sections: {
    main: {
      type: 'main-product',
      blocks: {
        title: { type: 'title' }, price: { type: 'price', settings: { credit_text: 'Crédit gratuit ou classique possible' } },
        stock: { type: 'stock', settings: {} }, custom: { type: 'custom', settings: {} }, buy: { type: 'buy_buttons' },
        perks: { type: 'perks', settings: {} }, details: { type: 'details', settings: {} },
      },
      block_order: ['title', 'price', 'stock', 'custom', 'buy', 'perks', 'details'],
    },
    complete: { type: 'complete-the-room', settings: {}, ...blocks('rule', Object.entries(S.complements), ([type, cols]) => {
      const s = { product_type: type };
      cols.slice(0, 4).forEach((h, i) => { s['collection_' + (i + 1)] = h; s['kind_' + (i + 1)] = labelOf(h); });
      return s;
    }) },
    recent: { type: 'recently-viewed', settings: {} },
  },
  order: ['main', 'complete', 'recent'],
};

const simple = (type, settings = {}) => ({ sections: { main: { type, settings } }, order: ['main'] });
const files = {
  'index.json': index,
  'product.json': product,
  'collection.json': simple('main-collection'),
  'collection.outlet.json': simple('main-collection', { eyebrow: 'Roches Noires · Casablanca', show_image: false, show_tile: false }),
  'search.json': simple('main-search'),
  'cart.json': simple('main-cart'),
  '404.json': simple('main-404'),
  'page.json': simple('main-page'),
  'page.wishlist.json': simple('main-wishlist'),
  // One template for every service page (/pages/<service id>): coloured hero, FAQ tiles, the service tiles
  'page.service.json': {
    sections: {
      main: { type: 'main-service', settings: {}, ...blocks('service', S.services, s => ({ page_handle: s.id, tone: s.tone, icon: s.icon })) },
      faq: { ...index.sections.faq, settings: { ...index.sections.faq.settings, title: 'Ce qu’il faut <em>savoir</em>', text: '' } },
      services: { ...index.sections.services, settings: { ...index.sections.services.settings, title: 'Nos autres <em>services</em>' } },
    },
    order: ['main', 'faq', 'services'],
  },
  'blog.json': simple('main-blog'),
  'article.json': simple('main-article'),
  'list-collections.json': { sections: { main: { type: 'rooms-grid', settings: { eyebrow: 'Catalogue', title: 'Toutes nos <em>collections</em>' }, ...blocks('room', S.rooms, r => ({ title: r.title, collection: r.collections[0], image_product: r.image })) } }, order: ['main'] },
};
for (const [f, json] of Object.entries(files)) fs.writeFileSync(path.join(T, f), JSON.stringify(json, null, 2) + '\n');
console.log(Object.keys(files).join(', '));
