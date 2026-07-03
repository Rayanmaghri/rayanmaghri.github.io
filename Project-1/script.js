const COLORWAYS = [
  {name:"Navy", hex:"#1B2338", slug:"navy"},
  {name:"Charcoal", hex:"#2B2D33", slug:"charcoal"},
  {name:"Black", hex:"#15171B", slug:"black"},
  {name:"Deep Burgundy", hex:"#3A1B22", slug:"deep-burgundy"},
];

const SUITS = [
  {brand:"Suitsupply", name:"Havana Suit", price:559, tier:"Contemporary", fabric:"p-solid", desc:"Half-canvassed, mid-weight wool. The reasonable starting point — sharp off the rack, easy to tailor further.", construction:"Half-canvas", fit:"Slim, tapered leg", occasion:"Office, interviews"},
  {brand:"Hugo Boss", name:"Slim-Fit Wool Suit", price:598, tier:"Contemporary", fabric:"p-birdseye", desc:"Machine-finished construction with a modern slim cut. Built for the office, not for decades.", construction:"Fused", fit:"Slim fit", occasion:"Office, everyday wear"},
  {brand:"Paul Smith", name:"Soho Fit Suit", price:599, tier:"Premium", fabric:"p-windowpane", desc:"British tailoring house known for playful linings and a soft, unstructured shoulder line.", construction:"Half-canvas", fit:"Soho slim fit", occasion:"Smart office, events"},
  {brand:"Boglioli", name:"K-Jacket Suit", price:798, tier:"Premium", fabric:"p-herringbone", desc:"Deconstructed Italian tailoring — barely-there canvassing for a suit that moves like a shirt.", construction:"Light canvas", fit:"Unstructured, soft", occasion:"Smart-casual, travel"},
  {brand:"Canali", name:"Impeccabile Suit", price:929, tier:"Premium", fabric:"p-pinstripe", desc:"Half-canvassed with Canali's own Italian wool. A trusted step into serious tailoring.", construction:"Half-canvas", fit:"Modern regular", occasion:"Business, formal"},
  {brand:"Ermenegildo Zegna", name:"Trofeo Wool Suit", price:959, tier:"Luxury", fabric:"p-check", desc:"Zegna's own Trofeo cloth, milled in-house. Full canvas, roped shoulder, unmistakably Italian.", construction:"Full canvas", fit:"Roped shoulder", occasion:"Business, formal events"},
  {brand:"Isaia", name:"Cortina Suit", price:999, tier:"Luxury", fabric:"p-pinstripe", desc:"Neapolitan hand-finishing throughout — spalla camicia sleeve, patch pockets, barely any padding.", construction:"Full canvas, hand-finished", fit:"Neapolitan soft", occasion:"Formal, black-tie adjacent"},
  {brand:"Tom Ford", name:"O'Connor Base Suit", price:1099, tier:"Luxury", fabric:"p-solid", desc:"Sharp, structured, unapologetically formal. Full canvas construction with Tom Ford's signature silhouette.", construction:"Full canvas", fit:"Structured, sharp waist", occasion:"Formal, red-carpet adjacent"},
  {brand:"Brioni", name:"Brunico Suit", price:1199, tier:"Bespoke-grade", fabric:"p-herringbone", desc:"Hand-cut and largely hand-sewn in Penne, Italy. One of the last houses doing this at scale.", construction:"Full canvas, hand-sewn", fit:"Made-to-measure grade", occasion:"Black-tie, boardroom"},
  {brand:"Kiton", name:"Cashmere Suit", price:1229, tier:"Bespoke-grade", fabric:"p-birdseye", desc:"Up to 220 hours of handwork per jacket. Cashmere-blend cloth, sewn almost entirely by hand.", construction:"Full canvas, entirely hand-sewn", fit:"Bespoke-adjacent", occasion:"Black-tie, occasion wear"},
];

const FABRIC_LABELS = {
  "p-solid":"Solid worsted wool",
  "p-pinstripe":"Pinstripe wool",
  "p-herringbone":"Herringbone weave",
  "p-check":"Prince of Wales check",
  "p-birdseye":"Birdseye weave",
  "p-windowpane":"Windowpane check",
};

const railList = document.getElementById('rail-list');
const filtersEl = document.getElementById('filters');
const countEl = document.getElementById('rail-count');

let sortDir = 'asc';
let activeBrand = 'All';

function fmtPrice(n){
  return '$' + n.toLocaleString('en-US');
}

function buildFilters(){
  const brands = ['All', ...new Set(SUITS.map(s=>s.brand))];
  filtersEl.innerHTML = '';
  brands.forEach(b=>{
    const chip = document.createElement('button');
    chip.className = 'chip' + (b===activeBrand ? ' active' : '');
    chip.textContent = b;
    chip.addEventListener('click', ()=>{ activeBrand = b; render(); });
    filtersEl.appendChild(chip);
  });
}

function render(){
  buildFilters();

  let data = SUITS.filter(s => activeBrand==='All' || s.brand===activeBrand);
  data.sort((a,b)=> sortDir==='asc' ? a.price-b.price : b.price-a.price);

  railList.innerHTML = '<div class="spine"></div>';

  data.forEach((s, i)=>{
    const row = document.createElement('div');
    row.className = 'rail-row ' + (i % 2 === 0 ? 'side-left' : 'side-right');
    row.style.animationDelay = (i * 0.04) + 's';

    row.innerHTML = `
      <div class="card" data-index="${SUITS.indexOf(s)}" tabindex="0" role="button" aria-haspopup="dialog">
        <div class="card-top">
          <div>
            <p class="card-brand">${s.brand}</p>
            <h3 class="card-name">${s.name}</h3>
          </div>
          <div class="swatch ${s.fabric}" title="Illustrative fabric swatch"></div>
        </div>
        <p class="card-desc">${s.desc}</p>
        <div class="card-bottom">
          <span class="price"><small>FROM</small>${fmtPrice(s.price)}</span>
          <span class="tier">${s.tier}</span>
        </div>
        <span class="view-hint">VIEW ON MODEL + DETAILS →</span>
      </div>
      <div class="tick"><span class="knot"></span></div>
    `;
    railList.appendChild(row);

    const cardEl = row.querySelector('.card');
    cardEl.addEventListener('click', ()=> goToSuit(s));
    cardEl.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); goToSuit(s); }
    });
  });

  countEl.textContent = `— ${data.length} on the rail —`;
}

document.getElementById('sort-asc').addEventListener('click', (e)=>{
  sortDir = 'asc';
  document.getElementById('sort-asc').classList.add('active');
  document.getElementById('sort-desc').classList.remove('active');
  render();
});
document.getElementById('sort-desc').addEventListener('click', (e)=>{
  sortDir = 'desc';
  document.getElementById('sort-desc').classList.add('active');
  document.getElementById('sort-asc').classList.remove('active');
  render();
});

render();

/* ---------- ILLUSTRATED PORTRAIT ---------- */
function buildPatternDefs(patId, fabricClass, baseColor){
  switch(fabricClass){
    case 'p-pinstripe':
      return `<pattern id="${patId}" width="9" height="9" patternUnits="userSpaceOnUse">
        <rect width="9" height="9" fill="${baseColor}"/>
        <rect x="4" width="1.4" height="9" fill="#C7A159"/>
      </pattern>`;
    case 'p-herringbone':
      return `<pattern id="${patId}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
        <rect width="14" height="14" fill="${baseColor}"/>
        <path d="M0 7 L7 0 M7 14 L14 7" stroke="#ffffff" stroke-opacity="0.14" stroke-width="3"/>
        <path d="M0 0 L7 7 M7 7 L14 14" stroke="#000000" stroke-opacity="0.18" stroke-width="3"/>
      </pattern>`;
    case 'p-check':
      return `<pattern id="${patId}" width="13" height="13" patternUnits="userSpaceOnUse">
        <rect width="13" height="13" fill="${baseColor}"/>
        <rect width="13" height="2" fill="#C7A159" opacity="0.45"/>
        <rect width="2" height="13" fill="#C7A159" opacity="0.45"/>
      </pattern>`;
    case 'p-birdseye':
      return `<pattern id="${patId}" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="${baseColor}"/>
        <circle cx="4" cy="4" r="1.3" fill="#C7A159" opacity="0.55"/>
      </pattern>`;
    case 'p-windowpane':
      return `<pattern id="${patId}" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="${baseColor}"/>
        <rect width="18" height="1.5" fill="#C7A159" opacity="0.5"/>
        <rect width="1.5" height="18" fill="#C7A159" opacity="0.5"/>
      </pattern>`;
    default:
      return `<pattern id="${patId}" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="${baseColor}"/>
      </pattern>`;
  }
}

function buildFigureSVG(suit, idx, colorHex){
  const patId = 'jacket-pat-' + idx + '-' + colorHex.replace('#','');
  return `
  <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated figure wearing the ${suit.name}">
    <defs>${buildPatternDefs(patId, suit.fabric, colorHex)}</defs>

    <!-- head -->
    <circle cx="150" cy="62" r="38" fill="#2A2C33"/>

    <!-- shirt behind lapel notch -->
    <polygon points="130,108 170,108 150,225" fill="#EDE9E1"/>

    <!-- jacket body with V lapel cut -->
    <path d="M58,146 L40,384 L260,384 L242,146 L172,108 L150,222 L128,108 Z" fill="url(#${patId})" stroke="#0e0f11" stroke-width="1"/>

    <!-- lapel fold lines -->
    <path d="M78,150 L142,206" stroke="#0e0f11" stroke-width="2" opacity="0.55" fill="none"/>
    <path d="M222,150 L158,206" stroke="#0e0f11" stroke-width="2" opacity="0.55" fill="none"/>

    <!-- tie -->
    <polygon points="140,110 160,110 155,130 145,130" fill="#7A2436"/>
    <rect x="145" y="128" width="10" height="96" fill="#7A2436"/>

    <!-- pocket square -->
    <polygon points="88,178 106,172 100,192" fill="#C7A159" transform="rotate(-6 96 180)"/>

    <!-- button -->
    <circle cx="150" cy="300" r="4" fill="#C7A159"/>
  </svg>`;
}

function buildConstructionSVG(suit){
  return `
  <svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Construction diagram for the ${suit.name}">
    <g transform="translate(60,20) rotate(-6 90 150)">
      <rect x="0" y="0" width="120" height="280" rx="6" fill="#EDE9E1" opacity="0.9"/>
      <rect x="14" y="14" width="120" height="280" rx="6" fill="#C7A159" opacity="0.28" transform="translate(10,-6)"/>
      <rect x="28" y="4" width="120" height="280" rx="6" fill="none" stroke="#C7A159" stroke-width="1.5" stroke-dasharray="4 3" transform="translate(20,-12)"/>
    </g>
    <text x="150" y="330" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#A8A6A0" letter-spacing="0.5">SHELL · CANVAS · LINING</text>
  </svg>`;
}


/* ---------- ROUTER: dedicated suit page ---------- */
const viewHome = document.getElementById('view-home');
const viewSuit = document.getElementById('view-suit');

function slugify(suit){
  return (suit.brand + '-' + suit.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Where a real generated/uploaded photo should live for a given suit + colorway.
// Drop files in images/suits/<suit-slug>/<color-slug>.jpg for the front view, and
// images/suits/<suit-slug>/<color-slug>-detail.jpg for the close-up view — if either
// is missing, the illustrated figure is shown instead, so the site never breaks
// mid-shoot.
function photoPath(suit, colorSlug, variant){
  const suffix = variant === 'detail' ? '-detail' : '';
  return `images/suits/${slugify(suit)}/${colorSlug}${suffix}.jpg`;
}

function goToSuit(suit){
  location.hash = '#suit/' + slugify(suit);
}

function constructionCaption(suit){
  const c = suit.construction.toLowerCase();
  if(c.includes('fused')){
    return `<b>Fused construction</b> — a glued interlining keeps the price down and holds its shape for a while, but won't mould to the body the way canvas does.`;
  }
  if(c.includes('full canvas')){
    return c.includes('hand')
      ? `<b>Full canvas, hand-finished</b> — the whole chest floats on a horsehair canvas, largely stitched by hand. Slow to make, but it moulds to you over years.`
      : `<b>Full canvas</b> — the whole chest floats on a horsehair canvas rather than glue, so the jacket shapes itself to your body over time.`;
  }
  if(c.includes('half-canvas') || c.includes('half canvas')){
    return `<b>Half-canvas</b> — canvas through the chest and lapel only, machine-finished elsewhere. A solid middle ground between fused and full canvas.`;
  }
  if(c.includes('light canvas')){
    return `<b>Light, unstructured canvas</b> — barely-there interlining for a soft, almost shirt-like jacket that moves with you.`;
  }
  return `<b>${suit.construction}</b> — construction detail for this house.`;
}

function renderGallery(suit, idx){
  let colorIdx = 0;
  let view = 'front';

  const mainEl = document.getElementById('gallery-main');
  const captionEl = document.getElementById('gallery-caption');
  const thumbsEl = document.getElementById('gallery-thumbs');
  const swatchesEl = document.getElementById('color-swatches');
  const colorNameEl = document.getElementById('color-name');

  const currentColor = ()=> COLORWAYS[colorIdx];

  function captionFor(v){
    const c = currentColor();
    if(v === 'front'){
      return `Full-length view in <b>${c.name}</b> — ${FABRIC_LABELS[suit.fabric].toLowerCase()}, ${suit.fit.toLowerCase()} fit.`;
    }
    if(v === 'detail'){
      return `Close-up on the lapel and collar. ${suit.desc}`;
    }
    return constructionCaption(suit);
  }

  function renderThumbs(){
    thumbsEl.innerHTML = '';
    ['front','detail','construction'].forEach(v=>{
      const btn = document.createElement('button');
      btn.className = 'thumb' + (v === view ? ' active' : '');
      btn.dataset.view = v;
      btn.setAttribute('aria-label', v + ' view');
      btn.type = 'button';

      if(v === 'front' || v === 'detail'){
        const color = currentColor();
        const img = document.createElement('img');
        img.src = photoPath(suit, color.slug, v);
        img.alt = '';
        img.onerror = ()=>{ btn.innerHTML = buildFigureSVG(suit, idx, color.hex); };
        btn.appendChild(img);
      } else {
        btn.innerHTML = buildConstructionSVG(suit);
      }

      btn.addEventListener('click', ()=>{ view = v; renderMain(); });
      thumbsEl.appendChild(btn);
    });
  }

  function renderMain(){
    mainEl.className = 'gallery-main' + (view === 'detail' ? ' view-detail' : view === 'construction' ? ' view-construction' : '');

    if(view === 'front' || view === 'detail'){
      const color = currentColor();
      const img = document.createElement('img');
      img.className = 'gallery-photo';
      img.src = photoPath(suit, color.slug, view);
      img.alt = `${suit.brand} ${suit.name} in ${color.name}`;
      img.onerror = ()=>{ mainEl.innerHTML = buildFigureSVG(suit, idx, color.hex); };
      mainEl.innerHTML = '';
      mainEl.appendChild(img);
    } else {
      mainEl.innerHTML = buildConstructionSVG(suit);
    }

    captionEl.innerHTML = captionFor(view);
    colorNameEl.textContent = currentColor().name;

    renderThumbs();
    swatchesEl.querySelectorAll('.color-dot').forEach((d,i) => d.classList.toggle('active', i === colorIdx));
  }

  swatchesEl.innerHTML = COLORWAYS.map((c,i) => `
    <button class="color-dot" style="background:${c.hex}" data-i="${i}" aria-label="${c.name}" type="button"></button>
  `).join('');
  swatchesEl.querySelectorAll('.color-dot').forEach(d=>{
    d.addEventListener('click', ()=>{
      colorIdx = parseInt(d.dataset.i, 10);
      if(view === 'construction') view = 'front';
      renderMain();
    });
  });

  renderMain();
}

function renderSuitPage(suit){
  const idx = SUITS.indexOf(suit);
  renderGallery(suit, idx);
  document.getElementById('suit-page-brand').textContent = suit.brand;
  document.getElementById('suit-page-name').textContent = suit.name;
  document.getElementById('suit-page-price').innerHTML = `<small>FROM</small>${fmtPrice(suit.price)}`;
  document.getElementById('suit-page-tier').textContent = suit.tier;
  document.getElementById('suit-page-desc').textContent = suit.desc;
  document.getElementById('suit-page-specs').innerHTML = `
    <li><span class="spec-label">Fabric</span><span class="spec-value">${FABRIC_LABELS[suit.fabric]}</span></li>
    <li><span class="spec-label">Construction</span><span class="spec-value">${suit.construction}</span></li>
    <li><span class="spec-label">Fit</span><span class="spec-value">${suit.fit}</span></li>
    <li><span class="spec-label">Best for</span><span class="spec-value">${suit.occasion}</span></li>
  `;
  document.getElementById('suit-page-cta').href = `mailto:hello@linea-suits.example?subject=${encodeURIComponent('Enquiry: ' + suit.brand + ' ' + suit.name)}`;

  const related = SUITS.filter(s => s !== suit && s.tier === suit.tier).slice(0, 3);
  const fallback = related.length ? related : SUITS.filter(s => s !== suit).slice(0, 3);
  document.getElementById('suit-page-related').innerHTML = fallback.map(s => `
    <a class="related-card" href="#suit/${slugify(s)}">
      <p class="card-brand">${s.brand}</p>
      <h4 class="rc-name">${s.name}</h4>
      <span class="price"><small>FROM</small>${fmtPrice(s.price)}</span>
    </a>
  `).join('');

  document.title = `${suit.name} — ${suit.brand} | LINEA`;
}

function showHome(){
  viewSuit.hidden = true;
  viewHome.hidden = false;
  document.title = 'LINEA — Tailoring, hung in order of price';
}

function showSuitPage(suit){
  renderSuitPage(suit);
  viewHome.hidden = true;
  viewSuit.hidden = false;
  window.scrollTo(0, 0);
}

function route(){
  const hash = location.hash;
  if(hash.startsWith('#suit/')){
    const slug = hash.replace('#suit/', '');
    const suit = SUITS.find(s => slugify(s) === slug);
    if(suit){ showSuitPage(suit); return; }
  }
  showHome();
  if(hash && hash !== '#' && !hash.startsWith('#suit/')){
    const el = document.querySelector(hash);
    if(el) el.scrollIntoView({behavior:'smooth'});
  }
}

window.addEventListener('hashchange', route);
route();

/* ---------- MOBILE MENU ---------- */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function closeMenu(){
  mobileMenu.hidden = true;
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
function openMenu(){
  mobileMenu.hidden = false;
  menuToggle.classList.add('open');
  menuToggle.setAttribute('aria-expanded', 'true');
}

menuToggle.addEventListener('click', ()=>{
  if(mobileMenu.hidden) openMenu(); else closeMenu();
});
mobileMenu.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click', closeMenu);
});
window.addEventListener('hashchange', closeMenu);
