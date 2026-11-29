const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
for (const tour of document.querySelectorAll('[data-coastal-tour]')) {
  const slides = [...tour.querySelectorAll('[data-tour-slide]')];
  const buttons = [...tour.querySelectorAll('[data-tour-index]')];
  const toggle = tour.querySelector('[data-tour-toggle]');
  let index = 0, timer, visible = false, playing = !reduceMotion.matches;
  function show(next) {
    index = next;
    slides.forEach((slide,i) => {slide.hidden = i !== next;});
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === next)));
  }
  function schedule() {
    clearTimeout(timer);
    toggle.textContent = playing ? 'Pausar passeio' : 'Reproduzir passeio';
    tour.classList.toggle('route-motion',playing && visible);
    const route = tour.querySelector('svg');
    if (playing && visible) route.unpauseAnimations?.(); else route.pauseAnimations?.();
    if (playing && visible) timer = setTimeout(() => {show((index+1)%slides.length);schedule();},index%2===0?6500:3600);
  }
  buttons.forEach((button,i) => button.onclick=()=>{playing=false;show(i);schedule();});
  toggle.onclick=()=>{playing=!playing;schedule();};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.2}).observe(tour);
  show(0);schedule();
}
for (const gallery of document.querySelectorAll('mar-azul-photos')) {
  const photos = [...gallery.querySelectorAll('.thumb-row button')].map(button => ({src:button.querySelector('img').getAttribute('src'),label:button.textContent.trim()}));
  if (!photos.length) continue;
  const extra = await fetch('/gallery-extra.json').then(response=>response.ok?response.json():[]).catch(()=>[]);
  photos.push(...extra.filter(photo=>typeof photo.src==='string'&&photo.src.startsWith('/media/')&&typeof photo.label==='string'));
  const button=document.createElement('button');
  button.type='button';button.className='open-photo-gallery';button.textContent='Ver todas as fotos ('+photos.length+')';
  gallery.append(button);
  const viewer=document.createElement('dialog');
  viewer.className='photo-collection';
  viewer.setAttribute('aria-label','Galeria de fotos');
  viewer.innerHTML='<header><button type="button" data-close>Fechar</button></header><div class="photo-collection-stage"><button type="button" data-prev aria-label="Foto anterior">‹</button><img alt=""><button type="button" data-next aria-label="Próxima foto">›</button></div><p aria-live="polite"></p><div class="photo-collection-strip"></div>';
  document.body.append(viewer);
  const image=viewer.querySelector('img'), label=viewer.querySelector('p'), strip=viewer.querySelector('.photo-collection-strip');
  let index=0;
  const choices=photos.map((photo,i)=>{
    const option=document.createElement('button'), thumb=document.createElement('img');
    option.type='button';option.setAttribute('aria-label',photo.label);
    thumb.src=photo.src;thumb.alt='';thumb.loading='lazy';option.append(thumb);
    option.onclick=()=>show(i);strip.append(option);return option;
  });
  function show(next){
    index=(next+photos.length)%photos.length;
    image.src=photos[index].src;image.alt=photos[index].label;
    label.textContent=photos[index].label+' · '+(index+1)+' / '+photos.length;
    choices.forEach((choice,i)=>choice.setAttribute('aria-pressed',String(i===index)));
    choices[index].scrollIntoView({block:'nearest',inline:'nearest'});
  }
  button.onclick=()=>{viewer.showModal();show(0);};
  viewer.querySelector('[data-close]').onclick=()=>viewer.close();
  viewer.querySelector('[data-prev]').onclick=()=>show(index-1);
  viewer.querySelector('[data-next]').onclick=()=>show(index+1);
  viewer.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(index+(event.key==='ArrowLeft'?-1:1));}
  });
}

for (const frame of document.querySelectorAll('[data-coastal-tour] iframe')) {
  const map = new URL(frame.src);
  map.searchParams.set('q', 'Condomínio Edifício Mar Azul, Rua Miguel Matte, 130, Balneário Camboriú, SC');
  map.searchParams.set('z', '16');
  frame.src = map.href;
}

for (const frame of document.querySelectorAll('[data-coastal-tour] iframe')) {
  const slide = frame.closest('figure');
  const route = slide.querySelector('.walking-route');
  slide.querySelector('.route-key')?.remove();
  if (!route) continue;
  const points = 'M-42 -66 L-19 -59 L5 -48 Q24 -39 25 -22 L27 -7 Q38 2 48 4 L77 9';
  route.querySelector('path').setAttribute('d', points);
  route.querySelector('animateMotion').setAttribute('path', points);
  route.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;padding:0;pointer-events:none;filter:drop-shadow(0 1px 3px black)';
  route.setAttribute('preserveAspectRatio','xMidYMid meet');
  frame.inert = true;
  const title = slide.closest('[data-coastal-tour]').querySelector('.walk-time');
  title.querySelector('strong').textContent = '2 minutos a pé';
  title.querySelector('small').textContent = 'Mar Azul até a roda-gigante · tempo estimado';
  const place = document.createElementNS('http://www.w3.org/2000/svg','circle');
  place.setAttribute('cx','77');
  place.setAttribute('cy','9');
  place.setAttribute('r','5');
  place.setAttribute('fill','#ffe6a8');
  route.append(place);
  new ResizeObserver(() => {
    const {width,height} = frame.getBoundingClientRect();
    if(width && height) route.setAttribute('viewBox',[-width/2,-height/2,width,height].join(' '));
  }).observe(frame);
}
