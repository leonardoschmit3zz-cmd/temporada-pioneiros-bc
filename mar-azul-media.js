const base = '/media/';
const groups = [
  ['Apartamento', [
    ['Quarto', 'mini-camaPhoto.webp'], ['Janela', 'quartoPhoto.webp'],
    ['Vista', 'vistaPhoto.webp'], ['Banheiro', 'mini-banheiroPhoto.webp'],
    ['Entrada', 'entradaPhoto.webp'], ['Garagem', 'garagemPhoto.webp']
  ]],
  ['Balneário Camboriú', [
    ['Atlântica', 'proposta-atlantica.webp'], ['Roda-gigante', 'proposta-roda.webp'],
    ['Deck e Prainha', 'proposta-deck.webp'], ['Réveillon', 'proposta-reveillon.webp']
  ]]
];
const style = document.createElement('style');
style.textContent = `
mar-azul-photos{display:block;min-width:0;color:#142c29;font:500 13px/1.35 system-ui,sans-serif}
.media-hero{position:relative;margin:0;min-width:0}
.hero .media-hero>img{height:clamp(430px,56vw,650px);width:100%;object-fit:cover;object-position:center 43%}
.media-hero figcaption{position:static;background:none;color:#52645d;padding:.4rem 0}
.media-hero mar-azul-photos{position:absolute;left:.6rem;right:.6rem;bottom:2.15rem;padding:.55rem .65rem;border-radius:9px;background:#10251fdf;color:#fcfaf4;backdrop-filter:blur(12px)}
.photo-strip+.photo-strip{margin-top:.45rem}.photo-strip h3{margin:0 0 .3rem;font:inherit;letter-spacing:0}
.thumb-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(68px,1fr);gap:.38rem;overflow-x:auto;scrollbar-width:thin;padding:4px;scroll-snap-type:x proximity}
.thumb-row button{border:1px solid transparent;border-radius:6px;padding:0;overflow:hidden;min-width:0;min-height:46px;background:#173e33;position:relative;color:#fff;scroll-snap-align:start;cursor:pointer;font:600 11px/1.2 system-ui}
mar-azul-photos .thumb-row button img,.hero mar-azul-photos .thumb-row button img{width:100%;height:clamp(53px,6vw,83px);object-fit:cover;border-radius:0;transition:transform .32s,filter .32s}
.thumb-row button span{padding:.2rem .24rem;background:#0e221df0;position:absolute;bottom:0;left:0;right:0;text-align:center}
.thumb-row button:hover img,.thumb-row button:focus-visible img{transform:scale(1.10);filter:saturate(1.15) brightness(1.08)}
.thumb-row button[aria-pressed=true]{border-color:#eac995;box-shadow:0 0 0 1px #eac995}
@keyframes thumb-reveal{from{opacity:0;transform:translateY(8px);clip-path:inset(0 0 100% 0 round 6px)}to{opacity:1;transform:translateY(0);clip-path:inset(0 round 6px)}}
.thumb-row button{animation:thumb-reveal .46s cubic-bezier(.19,1,.22,1) both;animation-delay:calc(var(--order)*48ms)}
.host-minimal{border-top:1px solid #d2d9cf;padding-block:2rem}.host-minimal h2{font-size:clamp(2rem,5vw,3rem)}.host-minimal p{margin:.7rem 0}.host-minimal iframe{width:min(100%,540px);height:480px;border:0;border-radius:8px;background:#fff;display:block;margin:1rem 0}
html.booking-minimal,html.booking-minimal body{background:#f7f5ef;color:#142c29;height:auto;overflow:visible}
html.booking-minimal .tour{display:none!important}
.booking-page{width:min(1080px,calc(100% - 32px));margin:auto;padding:1rem 0 2rem;color:#142c29}
.booking-page>.return{display:inline-block;padding:.6rem 0;color:#153c34} .booking-page h2{font:1.6rem Georgia,serif;margin:1.2rem 0 .65rem}
html.booking-minimal #dates{position:static;inset:auto;transform:none;box-sizing:border-box;display:block;background:#fff;color:#142c29;border:1px solid #d2d9cf;border-radius:14px;width:min(100%,620px);max-width:none;height:auto;max-height:none;overflow:visible;margin:0 auto;padding:clamp(.7rem,3vw,1.5rem);box-shadow:none}
html.booking-minimal #dates a,html.booking-minimal #dates small,html.booking-minimal #dates p,html.booking-minimal #dates .day,html.booking-minimal #dates .price,html.booking-minimal #dates .day-price{color:#153c34}
html.booking-minimal #dates button{color:#153c34;background:#f7f5ef;border-color:#c6d1ca}
html.booking-minimal #dates .day:disabled{opacity:.52}
html.booking-minimal #dates button[aria-pressed=true],html.booking-minimal #dates .actions a{background:#153c34;color:#fff}
html.booking-minimal #dates .host,html.booking-minimal #dates .monthbar{border-color:#d2d9cf}
html.booking-minimal #dates #closeDates{display:none}
html.booking-minimal #dates .hostLinks a{background:#f7f5ef;color:#153c34;border-color:#c6d1ca}
html.booking-minimal dialog.booking-photo{position:fixed;inset:0;margin:auto;width:min(94vw,800px);background:#142c29;color:#fff;border:0;border-radius:12px;padding:.7rem}
.booking-photo::backdrop{background:#0a221bd4}.booking-photo header{display:flex;justify-content:space-between;align-items:center}.booking-photo button{background:#fff;color:#142c29;border-radius:99px;padding:.45rem .75rem}
.booking-photo img{width:100%;height:min(72dvh,720px);object-fit:contain;display:block;margin:.55rem auto 0}
@media(max-width:730px){.hero .media-hero{grid-row:1}.hero .media-hero>img{height:clamp(270px,49svh,450px)}.media-hero mar-azul-photos{position:static;padding:.65rem 0;background:none;color:#142c29;backdrop-filter:none}.hero .media-hero figcaption{padding:.2rem 0}.hero .media-hero .thumb-row button img{height:61px}.hero h1{font-size:clamp(2.4rem,9.4vw,4.5rem)}.hero .place{margin-bottom:.55rem}.hero .desc{margin:.65rem 0 .9rem}.hero .actions .cta{white-space:normal}}
@media(prefers-reduced-motion:reduce){.thumb-row button{animation:none}.thumb-row button img{transition:none}}
`;
document.head.append(style);
const hero = document.querySelector('.media-hero');
const mainPhoto = hero?.querySelector('img');
const caption = hero?.querySelector('figcaption');
function showBookingPhoto(src,label) {
  const dialog = document.querySelector('.booking-photo');
  dialog.querySelector('strong').textContent = label;
  const photo = dialog.querySelector('img');
  photo.src = src;
  photo.alt = label;
  dialog.showModal();
}
for (const gallery of document.querySelectorAll('mar-azul-photos')) {
  for (const [title, items] of groups) {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    const row = document.createElement('div');
    heading.textContent = title;
    row.className = 'thumb-row';
    section.className = 'photo-strip';
    section.append(heading,row);
    items.forEach(([label,file], index) => {
      const button = document.createElement('button');
      const image = document.createElement('img');
      const name = document.createElement('span');
      button.type = 'button';
      button.style.setProperty('--order', index);
      name.textContent = label;
      image.alt = '';
      image.src = base + file;
      button.append(image,name);
      if (mainPhoto) button.setAttribute('aria-pressed', String(mainPhoto.getAttribute('src') === image.getAttribute('src')));
      button.onclick = () => {
        if (!mainPhoto) return showBookingPhoto(image.src,label);
        for (const item of gallery.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
        mainPhoto.src = image.src;
        mainPhoto.alt = label;
        caption.textContent = label;
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
          mainPhoto.animate([{opacity:.54,filter:'saturate(.8)'},{opacity:1,filter:'saturate(1)'}],{duration:380,easing:'ease-out'});
        }
      };
      row.append(button);
    });
    gallery.append(section);
  }
}
const bookingPage = document.querySelector('.booking-page');
if (bookingPage && document.documentElement.classList.contains('booking-minimal')) {
  const dates = document.getElementById('dates');
  bookingPage.querySelector('.calendar-slot').append(dates);
  dates.setAttribute('open','');
  const keepOpen = () => dates.setAttribute('open','');
  new MutationObserver(keepOpenIfClosed).observe(dates,{attributes:true,attributeFilter:['open']});
  function keepOpenIfClosed(){if(!dates.open)keepOpen();}
  bookingPage.hidden = false;
}
const openInstagram = document.querySelector('[data-instagram]');
if (openInstagram) openInstagram.onclick = () => {
  const target = document.querySelector('#instagram-feed');
  if (!target.querySelector('blockquote')) {
    const embed = document.createElement('blockquote');
    embed.className = 'instagram-media';
    embed.dataset.instgrmPermalink = openInstagram.previousElementSibling.href;
    embed.dataset.instgrmVersion = '14';
    embed.textContent = 'Publicações no Instagram';
    target.prepend(embed);
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.head.append(script);
  }
  target.hidden = false;
  openInstagram.hidden = true;
};

const profileLink = document.querySelector('.instagram-credit, .host small a[href*="instagram.com/"]');
const profilePhoto = document.querySelector('.host img');
if (profileLink && profilePhoto) {
  const handle = '@' + new URL(profileLink.href).pathname.split('/').filter(Boolean)[0];
  const floatingStyles = document.createElement('style');
  floatingStyles.textContent = `
  .instagram-credit{display:none!important}
  .host-float{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;gap:.55rem;max-width:calc(100vw - 28px);min-height:46px;border:1px solid #fff5;border-radius:999px;background:#191919;color:#fff;padding:4px 12px 4px 4px;box-shadow:0 4px 16px #0005;font:650 .78rem system-ui;cursor:pointer}
  .host-float img,.host-contact img{width:38px;height:38px;border-radius:50%;object-fit:cover;display:block}
  .host-contact{position:fixed;inset:0;width:min(390px,calc(100% - 32px));max-width:none;margin:auto;padding:1.3rem;background:#fbf3e3;color:#181818;border:0;border-radius:14px;text-align:left;box-sizing:border-box}
  .host-contact::backdrop{background:#0008}
  .host-contact header{display:flex;align-items:center;gap:.7rem}.host-contact h2{font:700 1.25rem/1.2 system-ui;margin:0;color:inherit}
  .host-contact p{margin:.65rem 0 1rem}
  .host-contact form{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin:0}
  .host-contact a,.host-contact button{padding:.6rem .85rem;border:1px solid #9a391d;border-radius:999px;background:#9a391d;color:#fff;font:650 .9rem system-ui;text-decoration:none;cursor:pointer}
  .host-contact button{background:transparent;color:#222;border-color:#777}
  `;
  document.head.append(floatingStyles);
  const trigger = document.createElement('button');
  trigger.className = 'host-float';
  trigger.type = 'button';
  trigger.setAttribute('aria-label','Falar com Dwight no Instagram');
  trigger.setAttribute('aria-haspopup','dialog');
  const avatar = document.createElement('img');
  avatar.src = profilePhoto.src;
  avatar.alt = '';
  const label = document.createElement('span');
  label.textContent = handle;
  trigger.append(avatar,label);
  const contact = document.createElement('dialog');
  contact.className = 'host-contact';
  contact.setAttribute('aria-labelledby','dwight-contact-title');
  contact.innerHTML = '<header><h2 id="dwight-contact-title">Falar com Dwight</h2></header><p></p><form method="dialog"><a>Continuar no Instagram</a><button>Fechar</button></form>';
  contact.querySelector('header').prepend(avatar.cloneNode());
  contact.querySelector('p').textContent = handle;
  const instagram = contact.querySelector('a');
  instagram.href = profileLink.href;
  instagram.addEventListener('click',()=>contact.close());
  trigger.addEventListener('click',()=>contact.showModal());
  document.body.append(trigger,contact);
}

for (const link of document.querySelectorAll('.host a[href^="https://wa.me/"]')) {
  link.setAttribute('aria-label','Falar com a anfitriã no WhatsApp');
  link.title = 'Falar com a anfitriã no WhatsApp';
  const icon = link.querySelector('svg');
  if (icon) {
    icon.setAttribute('viewBox','0 0 24 24');
    icon.style.cssText = 'width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round';
    icon.innerHTML = '<path d="M20.7 11.8a8.7 8.7 0 0 1-12.9 7.6l-4.3 1.1 1.2-4.2a8.7 8.7 0 1 1 16-4.5Z"/><path d="M8.2 7.5c.7-.4 1-.3 1.3.3l.9 1.8c.2.4 0 .7-.6 1.2.5 1.2 1.5 2.2 2.8 2.8.5-.6.8-.8 1.2-.6l1.8.9c.7.3.7.7.4 1.3-.6 1.1-1.9 1.1-3.1.6-2.5-1-4.6-3.1-5.6-5.6-.4-1.1-.2-2.1.9-2.7Z"/>';
  }
}
const amenitySummary = document.querySelector('ul.facts.wrap');
if (amenitySummary) {
  const detailsStyle = document.createElement('style');
  detailsStyle.textContent = '.stay-details{padding-block:clamp(2rem,5vw,4.5rem)}.stay-details header{margin-bottom:1.4rem}.stay-details header p{margin-top:.75rem;max-width:64ch}.stay-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}.stay-grid article{min-width:0;background:#fffaf1;border:1px solid #d9cebb;border-radius:14px;padding:clamp(1rem,2vw,1.45rem)}.stay-grid h3{font-size:clamp(1.25rem,2.1vw,1.7rem);line-height:1.15}.stay-grid ul,.stay-grid ol{padding-inline-start:1.25rem;margin:.8rem 0 0}.stay-grid li+li{margin-top:.55rem}.stay-grid a{display:inline-block;margin-top:.8rem;font-weight:650}@media(max-width:850px){.stay-grid{grid-template-columns:1fr}.stay-details h2{font-size:clamp(2rem,8vw,3.5rem)}}';
  document.head.append(detailsStyle);
  amenitySummary.insertAdjacentHTML('afterend',`
<section class="stay-details wrap" aria-labelledby="stay-title">
<header><h2 id="stay-title">Conforto no Mar Azul</h2><p>Apartamento bem cuidado, com ambientes integrados e bastante espaço para guardar roupas e malas, pensado para uma estadia confortável de até quatro hóspedes.</p></header>
<div class="stay-grid">
<article><h3>Ambientes e móveis</h3><ul><li><strong>1 quarto</strong> com <strong>1 cama king</strong> e espaço para roupas e malas.</li><li><strong>1 sala integrada</strong> com <strong>1 sofá retrátil</strong> e <strong>1 cama compacta</strong>.</li><li><strong>1 cozinha integrada</strong> e direito a <strong>1 vaga rotativa</strong> por locação.</li></ul></article>
<article><h3>Como funciona a locação</h3><ol><li>Consulte as datas e o valor no calendário.</li><li>Envie o período à anfitriã para confirmar a disponibilidade e as condições da estadia.</li><li>Quer conhecer o apartamento antes de reservar? Combine uma visita com a anfitriã.</li></ol><a href="/?reserva=1">Consultar datas</a></article>
<article><h3>Durante a estadia</h3><ul><li>Até <strong>4 hóspedes</strong> e estadia a partir de <strong>1 noite</strong>.</li><li>Os livros e algumas peças de decoração ficam no apartamento.</li><li>O relógio antigo fica no local e deve permanecer desligado.</li></ul></article>
</div></section>`);
}

if (document.documentElement.classList.contains('litoral')) {
  const palette = document.createElement('style');
  palette.textContent = "html.litoral{--paper:#fff;--ink:#181818;--green:#161616;--muted:#565656}\nhtml.litoral body,html.litoral .top,html.litoral .local-panel{background:#fff;color:#171717}\nhtml.litoral .proposta-topo{position:relative;isolation:isolate;background:#151515!important}\nhtml.litoral .proposta-topo::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#000d,#0004),url('/media/deck-prainha-16x9.webp') 88% 58% / cover no-repeat;filter:grayscale(1);pointer-events:none}\nhtml.litoral .proposta-topo .hero h1,html.litoral .proposta-topo .hero .place,html.litoral .proposta-topo .hero p.desc,html.litoral .proposta-topo .hero figcaption{color:#fff!important}\nhtml.litoral .top .cta,html.litoral .proposta-topo .hero a.cta:not(.secondary),html.litoral .reserve .cta,html.litoral .proposta-topo .hero .cta.secondary{background:#171717!important;color:#fff!important;border-color:#888!important}\nhtml.litoral .proposta-topo .media-hero mar-azul-photos,html.litoral .area{background:#171717!important;color:#fff!important}\nhtml.litoral .facts{background:#efefef;color:#171717}\nhtml.litoral .facts li+li,html.litoral .stay-grid article{border-color:#d1d1d1}\nhtml.litoral .stay-grid article,html.litoral .host-contact{background:#fff;color:#171717}\nhtml.litoral .host-contact a{background:#171717;border-color:#171717}\n@media(max-width:730px){html.litoral .proposta-topo::before{background-image:linear-gradient(0deg,#000a,#0005),url('/media/deck-prainha-16x9.webp');background-position:91% 58%}}";
  document.head.append(palette);
}

const contrastStyles = document.createElement('style');
contrastStyles.textContent = `
.region-video video { background:#111 }
html.booking-minimal, html.booking-minimal body { background:#fff;color:#171717 }
html.booking-minimal .booking-facts,html.booking-minimal .booking-page,html.booking-minimal .booking-facts h2,html.booking-minimal .booking-facts p,html.booking-minimal .booking-page>.return,html.booking-minimal .local-panel {color:#171717;background:#fff}
html.booking-minimal #dates :is(h1,p,small,.weekday,.monthbar,.day-price,.day,.host a,.host strong) {color:#202020}
html.booking-minimal #dates :is(button,.hostLinks a) {background:#f4f4f4;border-color:#ccc;color:#202020}
html.booking-minimal #dates button[aria-pressed=true],html.booking-minimal #dates .actions a {background:#171717;color:#fff}
html.booking-minimal #nearby {background:#161616;color:#fff;border-color:#444}
html.booking-minimal #nearby .nearby-light {display:none}
html.booking-minimal #nearby :is(a,.nearby-tag,#nearbyCount) {color:#eee}
html.booking-minimal #nearby button {background:#242424;color:#fff;border-color:#888}
#dates #calendar {grid-template-columns:repeat(7,minmax(0,1fr));column-gap:3px}
#dates .priced-day {min-width:0;grid-template-columns:minmax(0,1fr);text-align:center}
#dates .day-price {max-width:100%;font-size:clamp(.56rem,2.35vw,.7rem);line-height:1.2;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
#nearby .nearby-route {display:block;width:min(100%,360px);height:auto;margin:.15rem auto}
`;
document.head.append(contrastStyles);

const priceGrid = document.getElementById('calendar');
if (priceGrid) {
  function compactNightlyRates() {
    for (const price of priceGrid.querySelectorAll('.day-price')) {
      const value = price.textContent.replace(/,00$/, '');
      if (value !== price.textContent) price.textContent = value;
    }
  }
  compactNightlyRates();
  new MutationObserver(compactNightlyRates).observe(priceGrid,{subtree:true,childList:true,characterData:true});
}


const oldHighlights = document.getElementById('nearby');
const coverFacts = document.querySelector('ul.facts.wrap');
if (oldHighlights || coverFacts) {
  const oldPause = oldHighlights?.querySelector('#nearbyPause');
  if (oldHighlights?.dataset.play === 'on') oldPause?.click();
  const points = [
    ['Barra Norte','Roda-gigante','A FG Big Wheel fica na Estrada da Rainha, perto do Pontal Norte.','Ver no mapa','https://www.google.com/maps/search/?api=1&query=FG+Big+Wheel+Balneario+Camboriu','wheel'],
    ['Orla','Praia Central','Do Mar Azul à Praia Central · 2 a 5 minutos a pé, tempo estimado.','Ver localização','/proposta.html?estilo=litoral#local','beach'],
    ['Comércio','Mercados e cafés','Mercados, padarias e cafés no entorno da Rua Miguel Matte.','Ver comércio no mapa','https://www.google.com/maps/search/?api=1&query=mercados+Rua+Miguel+Matte+130+Balneario+Camboriu','store'],
    ['Passeios','Deck e Prainha','O deck costeiro do Pontal Norte dá acesso à Praia do Canto.','Ver o passeio','/proposta.html?estilo=litoral#local','deck'],
    ['Mar Azul','Uma vaga rotativa','Uma vaga de garagem por estadia, com acesso pela Rua Miguel Matte.','Ver fotos do apartamento','/proposta.html?estilo=litoral#apartamento','car'],
    ['Apartamento','Até 4 hóspedes','Cama king no quarto, sofá retrátil e cama compacta na sala.','Ver fotos do apartamento','/proposta.html?estilo=litoral#apartamento','bed'],
    ['Temporada','Réveillon na Barra Norte','Confira as noites de Réveillon no calendário.','Consultar datas','/?reserva=1','fireworks']
  ];
  const details = {
    beach:'M0 19V-1m-16 0q16-22 32 0zm-20 24q7-6 14 0t14 0t14 0',
    store:'M-17 0h34l-4-13h-26z M-15 0v21h30V0m-19 21V7h9v14',
    deck:'M-20 8h40m-38-13v22m12-22v22m12-22v22m12-22v22m-40 6q7-5 14 0t14 0t14 0',
    car:'M-17 11v-9l6-10h22l6 10v9zm0-9h34m-27 9v5m20-5v5',
    bed:'M-19 18V-7m0 20h37v5m-37-14h37v9m-32-9v-5h10v5m0 0v-6h17l5 6',
    fireworks:'M-9 -5v-14m0 28v9m-7-23h-12m27 0h11m-25-7-6-6m19 21 7 6m-7-21 6-6m-20 21-6 6m34 0V-4m-6 6h12'
  };
  const styles = document.createElement('style');
  styles.textContent = `
  .seven-highlights{box-sizing:border-box;max-width:620px;width:calc(100% - 32px);margin:24px auto;padding:18px;border-radius:18px;background:#171717;color:#fff;border:1px solid #444}
  .seven-highlights h2{color:inherit;margin:0;font-size:clamp(1.5rem,4vw,2rem)}
  .seven-highlights p{margin:.3rem 0;color:#f2f2f2}.seven-highlights .seven-tag{font:bold .75rem system-ui;letter-spacing:.08em;text-transform:uppercase}
  .seven-highlights svg{display:block;width:100%;height:auto;max-height:125px;border-radius:10px;margin:.7rem 0}
  .seven-highlights a{color:#fff;text-underline-offset:3px}.seven-controls{display:flex;align-items:center;gap:.55rem;margin-top:.7rem}
  .seven-controls button{border:1px solid #888;background:#242424;color:#fff;border-radius:999px;min-width:40px;min-height:40px;padding:.4rem .65rem;font:inherit;cursor:pointer}
  .seven-controls .seven-toggle{margin-left:auto}.seven-progress{height:3px;background:#555;margin-top:12px}.seven-progress i{display:block;height:100%;background:#ddd;width:0}
  `;
  document.head.append(styles);
  const section = document.createElement('section');
  section.className='seven-highlights';
  section.setAttribute('aria-label','Destaques da Barra Norte');
  section.innerHTML='<p class="seven-tag"></p><h2></h2><p class="seven-copy"></p><svg viewBox="0 0 360 94" aria-hidden="true"><rect class="seven-sky" width="360" height="94" fill="#d9e4e7"/><circle class="seven-sun" cx="62" cy="21" r="9" fill="#fff5ca"/><g class="seven-streets" stroke="#354351" stroke-width="2" fill="none"><path d="M13 70V34h24v36m-28 0h32m-22-27h4m5 0h4m-13 8h4m5 0h4m-13 8h4m5 0h4"/></g><path class="seven-dots" d="M44 72C105 72 118 48 174 56S241 78 290 64" fill="none" stroke="#53636b" stroke-width="2" stroke-dasharray="5 6"/><g class="seven-actor" fill="none" stroke="#614008" stroke-width="2.6" stroke-linecap="round"><circle cx="0" cy="-16" r="3" fill="currentColor"/><path d="M0-12v7m-5-2 5-4 5 2"/><path class="seven-legs" d="M0-5l5 6m-5-6-5 6"/></g><g class="seven-end" transform="translate(321 53)" fill="none" stroke="#354351" stroke-width="2" stroke-linejoin="round"></g></svg><a class="seven-link"></a><div class="seven-controls"><button type="button" class="seven-prev" aria-label="Destaque anterior">‹</button><span class="seven-count"></span><button type="button" class="seven-next" aria-label="Próximo destaque">›</button><button type="button" class="seven-toggle"></button></div><div class="seven-progress" aria-hidden="true"><i></i></div>';
  if (oldHighlights) oldHighlights.replaceWith(section);
  else coverFacts.after(section);
  const pick = selector => section.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const route = pick('.seven-dots'), actor = pick('.seven-actor'), end = pick('.seven-end'), sun = pick('.seven-sun'), sky = pick('.seven-sky');
  const nightStrokes = [pick('.seven-streets'), end];
  const spokes = Array.from({length:12},(_,i)=>{
    const angle=i*Math.PI/6;
    return '<line x1="0" y1="-5" x2="'+(19*Math.cos(angle)).toFixed(2)+'" y2="'+(-5+19*Math.sin(angle)).toFixed(2)+'"/>';
  }).join('');
  const duration = 4500;
  let index=0, elapsed=0, last=0, raf=0, active=!reduced.matches, visible=false;
  function draw(){
    const phase=(elapsed%duration)/duration;
    const night=Math.max(0,Math.min(1,(phase-.24)/.53));
    const mix=(a,b)=>Math.round(a+(b-a)*night);
    const point=route.getPointAtLength(route.getTotalLength()*phase);
    actor.setAttribute('transform','translate('+point.x+' '+point.y+')');
    const stride=active&&!reduced.matches ? Math.sin(phase*52)*6 : 3;
    pick('.seven-legs').setAttribute('d','M0-5l'+stride+' 6m'+(-stride)+'-6 '+(-stride)+' 6');
    sky.setAttribute('fill','rgb('+mix(215,18)+','+mix(227,27)+','+mix(230,48)+')');
    sun.setAttribute('cx',String(62+phase*40));
    sun.setAttribute('fill',night>.55?'#e3e9ff':'#fff5ca');
    nightStrokes.forEach(group=>group.setAttribute('stroke',night>.48?'#dee6ff':'#354351'));
    route.setAttribute('stroke',night>.48?'#efd48f':'#53636b');
    actor.setAttribute('stroke',night>.48?'#ffe39a':'#614008');
    pick('.seven-progress i').style.width=(100*elapsed/(3*duration))+'%';
    end.style.color=night>.48?'#fff':'#263a43';
    const minutes=end.querySelector('.seven-minutes');
    if(minutes){
      const progress=reduced.matches?1:Math.min(1,phase*6);
      minutes.setAttribute('opacity',String(.15+.85*progress));
      minutes.setAttribute('transform','translate(0 '+(7*(1-progress))+')');
    }
    end.querySelectorAll('line').forEach((spoke,i)=>{spoke.style.stroke=index===0&&night>.36?'hsl('+((i*30+phase*470)%360)+' 100% 67%)':'';});
  }
  function show(next){
    index=(next+points.length)%points.length;
    elapsed=0;last=0;
    const [tag,title,copy,linkText,href,kind]=points[index];
    pick('.seven-tag').textContent=tag;
    pick('h2').textContent=title;
    pick('.seven-copy').textContent=copy;
    const link=pick('.seven-link');
    link.textContent=linkText;link.href=href;
    pick('.seven-count').textContent=(index+1)+' / '+points.length;
    end.innerHTML=kind==='wheel'?'<path d="M0 0l-11 23h22ZM-14 23h28"/><circle cx="0" cy="-5" r="19"/>'+spokes:'<path d="'+details[kind]+'"/>';
    if(kind==='store') end.insertAdjacentHTML('beforeend','<text x="0" y="-20" fill="currentColor" stroke="none" text-anchor="middle" font-family="system-ui" font-size="9" font-weight="750">MARKET</text>');
    if(kind==='beach') end.insertAdjacentHTML('beforeend','<text class="seven-minutes" x="-141" y="-29" fill="currentColor" stroke="none" text-anchor="middle" font-family="system-ui" font-size="15" font-weight="750">2 minutos</text>');
    draw();
  }
  function tick(now){
    if(last)elapsed+=Math.min(now-last,100);
    last=now;
    if(elapsed>=3*duration){show(index+1);last=now;}
    draw();raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);last=0;
    pick('.seven-toggle').textContent=active?'Pausar':'Reproduzir';
    if(active&&visible&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  pick('.seven-prev').onclick=()=>show(index-1);
  pick('.seven-next').onclick=()=>show(index+1);
  pick('.seven-toggle').onclick=()=>{active=!active;sync();};
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{active=!reduced.matches;sync();});
  show(0);sync();
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.25}).observe(section);
}
