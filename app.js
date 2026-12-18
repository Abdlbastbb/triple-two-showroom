/* Triple Two — concept page
   Data: every car below is a public listing on instagram.com/2222,
   price and mileage read from the dealership's own caption. */

const RATE = 3.64; // QAR per USD, pegged

const CARS = [
  {code:'Dg-rzXsiG8D', name:'Rolls-Royce Cullinan Black Badge', body:'suv',      year:2023, km:3000,  price:1290000, taken:1797359698, feature:true},
  {code:'DhBaW58iDZu', name:'Porsche 911 Targa 50 Edition',      body:'coupe',    year:2022, km:5000,  price:849000,  taken:1797451216},
  {code:'Dg7tZ-kCMlr', name:'Porsche 911 Turbo S',               body:'coupe',    year:2020, km:68900, price:669000,  taken:1797259876},
  {code:'Dgrv-GeiIzf', name:'Mercedes-AMG G63',                  body:'suv',      year:2021, km:50250, price:539000,  taken:1797150000},
  {code:'DhAmoZ3iE9H', name:'Zeekr 9X',                          body:'suv',      year:2026, km:0,     price:493000,  taken:1797424096},
  {code:'Dg2W_gKiCYf', name:'Yangwang U8',                       body:'suv',      year:2026, km:6400,  price:439000,  taken:1797354000},
  {code:'Dg5cstHCN9l', name:'Audi Q8 Quattro',                   body:'suv',      year:2026, km:2400,  price:369000,  taken:1797184007},
  {code:'Dg23ZDACPQf', name:'Zeekr 8X Ultra Plus',               body:'suv',      year:2027, km:0,     price:345000,  taken:1797355000},
  {code:'Dg7P1qaCJ5t', name:'Xiaomi SU7 Ultra',                  body:'sedan',    year:2025, km:21700, price:329000,  taken:1797244374},
  {code:'DhAh2QBCFQR', name:'Toyota Land Cruiser VXR',           body:'suv',      year:2025, km:29000, price:320000,  taken:1797421588},
  {code:'DhAoE56iMu6', name:'BMW M4 Competition',                body:'coupe',    year:2022, km:24230, price:295000,  taken:1797424854},
  {code:'Dg2eLM4iBKw', name:'Nissan GT-R',                       body:'coupe',    year:2009, km:62000, price:227000,  taken:1797353000},
  {code:'Dgw5agVCBHl', name:'Bentley Bentayga',                  body:'suv',      year:2017, km:85780, price:223000,  taken:1797300000},
  {code:'Dg-RaAPiKX-', name:'Land Rover Defender 130 SE',        body:'suv',      year:2023, km:61350, price:199000,  taken:1797345859},
  {code:'Dg7QY6eCK5-', name:'Chevrolet Silverado',               body:'pickup',   year:1986, km:2000,  price:129000,  taken:1797244663},
  {code:'Dg-YOIRCIPt', name:'Polaris Slingshot R',               body:'roadster', year:2025, km:109,   price:128000,  taken:1797349432},
  {code:'Dg7QrH3iCt3', name:'Maserati Ghibli',                   body:'sedan',    year:2020, km:70500, price:79000,   taken:1797244812}
];

const T = {
  en: {
    'nav.collection':'Collection','nav.visit':'Visit',
    'nav.unofficial':'Unofficial concept · not affiliated with the dealership',
    'hero.eyebrow':'The Pearl · Doha, Qatar',
    'hero.sub':'Cars of Luxury',
    'hero.lede':'Seventeen cars on the floor this week. Every one of them photographed at the showroom in Medina Centrale.',
    'hero.cta':'See the collection',
    'hero.caption':'Rolls-Royce Cullinan Black Badge · 2023',
    'hero.foot':'Medina Centrale · Sat–Thu 9:00–21:00',
    'hero.scroll':'Scroll',
    'stat.cars':'Cars on the floor','stat.from':'Starting price','stat.years':'Model years',
    'col.eyebrow':'The collection','col.title':'Every car on the floor',
    'col.lede':"Reference listings taken from the dealership's public Instagram posts, not a verified inventory feed. The prices are theirs; the dollar figure under each one is approximate, at the riyal's pegged rate.",
    'col.count':'cars',
    'col.note':"Every listing links back to the dealership's own Instagram post. Nothing here is for sale through this page.",
    'col.filterBody':'Filter by body type','col.filterPrice':'Filter by price',
    'body.all':'All','body.suv':'SUV','body.coupe':'Coupé','body.sedan':'Sedan','body.pickup':'Pickup','body.roadster':'Roadster',
    'price.all':'Any price','price.low':'Under 200k','price.mid':'200k–400k','price.high':'400k+',
    'sort.label':'Sort','sort.newest':'Newest','sort.priceAsc':'Price · low to high','sort.priceDesc':'Price · high to low','sort.yearDesc':'Model year',
    'card.km':'km','card.listing':'Listing','card.qar':'QAR','card.usd':'≈',
    'visit.eyebrow':'Visit','visit.title':'The showroom, Medina Centrale',
    'visit.lede':'On the ground floor of Medina Centrale at The Pearl. Walk in, or message the showroom before you drive over.',
    'visit.disclaimer':"Unofficial concept. This page is a design proposal by an independent designer. It is not affiliated with, endorsed by, or operated by Triple Two Cars of Luxury. The photographs and prices are the dealership's own, taken from their public Instagram listings.",
    'contact.phone':'Phone','contact.instagram':'Instagram','contact.address':'Address',
    'contact.addressValue':'Medina Centrale, The Pearl Island, Doha, Qatar',
    'contact.hours':'Hours','contact.hoursValue':'Saturday–Thursday, 9:00–21:00',
    'footer.left':'Triple Two · Cars of Luxury','footer.right':'Concept design · December 2026'
  },
  ar: {
    'nav.collection':'المجموعة','nav.visit':'الزيارة',
    'nav.unofficial':'تصميم غير رسمي · غير تابع للمعرض',
    'hero.eyebrow':'اللؤلؤة · الدوحة، قطر',
    'hero.sub':'سيارات الرفاهية',
    'hero.lede':'سبع عشرة سيارة في المعرض هذا الأسبوع، كلها مصوّرة أمام صالة العرض في مدينة سنترال.',
    'hero.cta':'شاهد المجموعة',
    'hero.caption':'رولز رويس كولينان بلاك بادج · 2023',
    'hero.foot':'مدينة سنترال · السبت–الخميس ٩:٠٠–٢١:٠٠',
    'hero.scroll':'مرّر',
    'stat.cars':'سيارة في المعرض','stat.from':'أقل سعر','stat.years':'سنوات الموديل',
    'col.eyebrow':'المجموعة','col.title':'كل سيارة في المعرض',
    'col.lede':'إعلانات مرجعية مأخوذة من منشورات المعرض العامة على إنستقرام، وليست قائمة مخزون موثّقة. الأسعار أسعاره، والرقم بالدولار تحت كل سعر تقديري بسعر الصرف الثابت للريال.',
    'col.count':'سيارة',
    'col.note':'كل إعلان يرجع إلى منشور المعرض نفسه على إنستقرام. لا شيء هنا للبيع من خلال هذه الصفحة.',
    'col.filterBody':'تصفية حسب نوع الهيكل','col.filterPrice':'تصفية حسب السعر',
    'body.all':'الكل','body.suv':'دفع رباعي','body.coupe':'كوبيه','body.sedan':'سيدان','body.pickup':'بيك أب','body.roadster':'رودستر',
    'price.all':'أي سعر','price.low':'أقل من 200 ألف','price.mid':'200–400 ألف','price.high':'أكثر من 400 ألف',
    'sort.label':'ترتيب','sort.newest':'الأحدث','sort.priceAsc':'السعر: من الأقل','sort.priceDesc':'السعر: من الأعلى','sort.yearDesc':'سنة الموديل',
    'card.km':'كم','card.listing':'الإعلان','card.qar':'ريال','card.usd':'≈',
    'visit.eyebrow':'الزيارة','visit.title':'المعرض، مدينة سنترال',
    'visit.lede':'في الطابق الأرضي من مدينة سنترال بجزيرة اللؤلؤة. تفضّل بالزيارة، أو راسل المعرض قبل أن تصل.',
    'visit.disclaimer':'صفحة غير رسمية. هذا تصميم مقترح من مصمم مستقل، وليس تابعاً لمعرض تريبل تو للسيارات الفاخرة ولا معتمداً منه ولا يديره. الصور والأسعار تخص المعرض، مأخوذة من إعلاناته العامة على إنستقرام.',
    'contact.phone':'الهاتف','contact.instagram':'إنستقرام','contact.address':'العنوان',
    'contact.addressValue':'مدينة سنترال، جزيرة اللؤلؤة، الدوحة، قطر',
    'contact.hours':'أوقات العمل','contact.hoursValue':'السبت–الخميس، ٩:٠٠–٢١:٠٠',
    'footer.left':'تريبل تو · سيارات الرفاهية','footer.right':'تصميم مقترح · ديسمبر ٢٠٢٦'
  }
};

const state = { body:'all', price:'all', sort:'newest', lang:'en' };

const grid   = document.getElementById('grid');
const count  = document.getElementById('count');
const sortEl = document.getElementById('sort');
const toolbar= document.getElementById('toolbar');

const nf = new Intl.NumberFormat('en-US');
const usd = qar => Math.round(qar / RATE / 100) * 100;

function cardHTML(car, i){
  const t = T[state.lang];
  const bodyLabel = t['body.' + car.body];
  const km = car.km === 0 ? (state.lang === 'ar' ? 'صفر كم' : '0 km') : nf.format(car.km) + ' ' + t['card.km'];
  const qar = state.lang === 'ar'
    ? nf.format(car.price) + ' <span class="cur">' + t['card.qar'] + '</span>'
    : '<span class="cur">' + t['card.qar'] + '</span>' + nf.format(car.price);
  const usdTxt = t['card.usd'] + ' $' + nf.format(usd(car.price));
  const alt = car.name + ' — ' + car.year + ', ' + nf.format(car.km) + ' km, photographed at the Triple Two showroom, Medina Centrale, Doha.';
  const feature = car.feature ? ' card--feature' : '';
  const picture = car.feature
    ? `<img src="${car.code}-wide.webp" alt="${alt}" width="1200" height="825" decoding="async">`
    : `<img src="${car.code}.webp" alt="${alt}" width="1000" height="1250" loading="lazy" decoding="async">`;
  return `
  <article class="card${feature} reveal" style="--i:${i % 8}">
    <a class="card-link" href="https://www.instagram.com/p/${car.code}/" target="_blank" rel="noopener">
      <figure class="card-media">
        <picture>
          ${picture}
        </picture>
      </figure>
      <div class="card-body">
        <p class="card-kicker">${bodyLabel} · ${car.year}</p>
        <h3 class="card-title">${car.name}</h3>
        <p class="card-meta">${km}</p>
        <p class="card-price">
          <span class="price-qar">${qar}</span>
          <span class="price-usd">${usdTxt}</span>
        </p>
        <span class="card-foot">
          <span>${t['card.listing']}</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  </article>`;
}

function filtered(){
  let list = CARS.filter(c =>
    (state.body === 'all' || c.body === state.body) &&
    (state.price === 'all' ||
      (state.price === 'low'  && c.price < 200000) ||
      (state.price === 'mid'  && c.price >= 200000 && c.price <= 400000) ||
      (state.price === 'high' && c.price > 400000))
  );
  const s = state.sort;
  list = list.slice().sort((a,b) =>
    s === 'price-asc'  ? a.price - b.price :
    s === 'price-desc' ? b.price - a.price :
    s === 'year-desc'  ? b.year - a.year :
    b.taken - a.taken
  );
  const isDefault = state.body === 'all' && state.price === 'all' && state.sort === 'newest';
  if (isDefault){
    const i = list.findIndex(c => c.feature);
    if (i > 0){ const [f] = list.splice(i,1); list.unshift(f); }
  }
  return list;
}

function bindImages(){
  grid.querySelectorAll('img').forEach(img => {
    if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
    else img.addEventListener('load', () => img.classList.add('is-loaded'), {once:true});
  });
}

let io;
function observeReveals(){
  const items = grid.querySelectorAll('.reveal');
  if (!io){
    io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, {rootMargin:'0px 0px -8% 0px', threshold:0.08});
  }
  items.forEach(el => io.observe(el));
}

function render(){
  const list = filtered();
  grid.innerHTML = list.map(cardHTML).join('');
  count.textContent = list.length;
  bindImages();
  if (new URLSearchParams(location.search).has('static')){
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
  } else {
    observeReveals();
  }
}

function applyLang(lang){
  state.lang = lang;
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (t[k]) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const k = el.getAttribute('data-i18n-aria');
    if (t[k]) el.setAttribute('aria-label', t[k]);
  });
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('is-active', b.dataset.lang === lang));
  render();
}

document.querySelectorAll('.lang-btn').forEach(btn =>
  btn.addEventListener('click', () => applyLang(btn.dataset.lang)));

document.querySelectorAll('.chip[data-body]').forEach(btn =>
  btn.addEventListener('click', () => {
    state.body = btn.dataset.body;
    document.querySelectorAll('.chip[data-body]').forEach(b => b.classList.toggle('is-active', b === btn));
    render();
  }));

document.querySelectorAll('.chip[data-price]').forEach(btn =>
  btn.addEventListener('click', () => {
    state.price = btn.dataset.price;
    document.querySelectorAll('.chip[data-price]').forEach(b => b.classList.toggle('is-active', b === btn));
    render();
  }));

sortEl.addEventListener('change', () => { state.sort = sortEl.value; render(); });

const topbar = document.getElementById('topbar');
const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, {passive:true});

render();
