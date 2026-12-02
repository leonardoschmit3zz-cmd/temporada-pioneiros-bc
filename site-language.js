(() => {
  const locales = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
  const brazilianZones = /^(America\/(Araguaina|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Porto_Velho|Recife|Rio_Branco|Santarem|Sao_Paulo)|Atlantic\/Noronha)$/;
  const browserLanguage = (navigator.languages || [navigator.language]).map((language) => language.split('-')[0])
    .find((language) => Object.hasOwn(locales, language));
  const valid = (language) => Object.hasOwn(locales, language);
  let saved;
  try { saved = localStorage.getItem('mar-azul-language'); } catch {}
  const country = document.documentElement.dataset.country;
  const inBrazil = country ? country === 'BR' : brazilianZones.test(Intl.DateTimeFormat().resolvedOptions().timeZone);
  let language = valid(saved) ? saved : inBrazil ? 'pt' : browserLanguage || 'en';
  document.documentElement.lang = locales[language];

  const phrases = new Map(`Consultar datas|Check dates|Consultar fechas
ALUGAR|FOR RENT|EN ALQUILER
ALUGAR · Consultar datas no Mar Azul|FOR RENT · Check Mar Azul dates|EN ALQUILER · Consultar fechas en Mar Azul
Janeiro e fevereiro na Barra Norte. Alugue o Mar Azul por diária ou temporada, perto da Praia Central. Confira datas e valores com a anfitriã.|January and February in Balneário Camboriú. Stay near Central Beach at Mar Azul. Check nightly rates and available dates directly with the host.|Enero y febrero en Balneário Camboriú. Alquila Mar Azul por noche o temporada, cerca de Praia Central. Consulta fechas y tarifas con la anfitriona.
Pular para o conteúdo|Skip to content|Saltar al contenido
Anfitriã|Host|Anfitriona
Anfitriã ·|Host ·|Anfitriona ·
Apartamento|Apartment|Apartamento
Apartamento por diárias e temporada em Balneário Camboriú|Nightly and vacation rentals in Balneário Camboriú|Alquiler por noche y por temporada en Balneário Camboriú
Apartamento por temporada a poucos minutos a pé da Praia Central e perto da roda-gigante.|Vacation apartment a short walk from Central Beach and the Ferris wheel.|Apartamento vacacional a pocos minutos a pie de Praia Central y cerca de la noria.
Até 4 hóspedes · 1 vaga rotativa|Up to 4 guests · 1 shared parking space|Hasta 4 huéspedes · 1 plaza de aparcamiento rotativa
Até 4 hóspedes|Up to 4 guests|Hasta 4 huéspedes
Cama king|King bed|Cama king
1 vaga rotativa|1 shared parking space|1 plaza de aparcamiento rotativa
Ver o apartamento|Explore the apartment|Ver el apartamento
Ver localização|View location|Ver ubicación
Localização|Location|Ubicación
Localização do Mar Azul|Mar Azul location|Ubicación de Mar Azul
Localização no mapa|Location on the map|Ubicación en el mapa
Janela do quarto|Bedroom window|Ventana del dormitorio
Janela|Window|Ventana
Quarto|Bedroom|Dormitorio
Sala|Living room|Sala
Cozinha|Kitchen|Cocina
Banheiro|Bathroom|Baño
Garagem|Parking|Aparcamiento
Vista da janela|View from the window|Vista desde la ventana
Entrada|Entrance|Entrada
Vista|View|Vista
Varanda|Balcony|Balcón
Apartamento e cidade|Apartment and city|Apartamento y ciudad
Fotos do apartamento e da cidade|Apartment and city photos|Fotos del apartamento y la ciudad
Por dentro|Inside the apartment|Por dentro
A Barra Norte a pé|Explore Barra Norte on foot|Barra Norte a pie
Roda-gigante|Ferris wheel|Noria
Roda-gigante da Barra Norte|Barra Norte Ferris wheel|Noria de Barra Norte
Deck e Prainha|Boardwalk and small beach|Paseo marítimo y playita
Deck Balneário|Balneário boardwalk|Paseo marítimo de Balneário
Fachada|Building exterior|Fachada
Fachada atual · Mar Azul|Mar Azul building exterior|Fachada del edificio Mar Azul
Mapa da praia|Beach map|Mapa de la playa
Mapa da roda|Ferris wheel map|Mapa de la noria
Rota da roda-gigante|Walk to the Ferris wheel|Ruta a la noria
Ver endereço no mapa ↗|View address on map ↗|Ver dirección en el mapa ↗
Abrir no mapa ↗|Open map ↗|Abrir mapa ↗
Abrir no Maps|Open in Maps|Abrir en Maps
Abrir no Google Maps|Open in Google Maps|Abrir en Google Maps
Abrir no Google Maps ↗|Open in Google Maps ↗|Abrir en Google Maps ↗
Ver rota a pé ↗|View walking route ↗|Ver ruta a pie ↗
Abrir rota a pé ↗|Open walking directions ↗|Abrir ruta a pie ↗
Ver no mapa|View on map|Ver en el mapa
Pausar passeio|Pause tour|Pausar recorrido
Reproduzir passeio|Play tour|Reproducir recorrido
Pausar|Pause|Pausar
Reproduzir|Play|Reproducir
2 minutos da praia a pé|2 minutes to the beach on foot|2 minutos a pie de la playa
Tempo estimado · esquema do trajeto abaixo do mapa|Estimated time · walking route below the map|Tiempo estimado · recorrido debajo del mapa
Instagram da anfitriã|Host on Instagram|Instagram de la anfitriona
Abrir perfil no Instagram ↗|Open Instagram profile ↗|Abrir perfil en Instagram ↗
Publicações no Instagram|Instagram posts|Publicaciones en Instagram
Falar com Dwight|Contact Dwight|Contactar con Dwight
Continuar no Instagram|Continue to Instagram|Continuar en Instagram
Barra Norte vista do alto · 20 segundos|Barra Norte from above · 20 seconds|Barra Norte desde el aire · 20 segundos
Ver aftermovie|Watch the video|Ver el vídeo
Ver fotos|View photos|Ver fotos
Fechar fotos|Close photos|Cerrar fotos
Voltar ao aftermovie|Back to the video|Volver al vídeo
Fechar|Close|Cerrar
Fechar foto ampliada|Close full-size photo|Cerrar foto ampliada
Foto ampliada|Full-size photo|Foto ampliada
Fechar calendário|Close calendar|Cerrar calendario
Fechar vídeo|Close video|Cerrar vídeo
Calendário do Mar Azul|Mar Azul calendar|Calendario de Mar Azul
Datas e valores|Dates and rates|Fechas y tarifas
Escolha suas noites|Choose your nights|Elige tus noches
Consulte valores e disponibilidade no calendário.|Check rates and availability in the calendar.|Consulta precios y disponibilidad en el calendario.
Abrir calendário|Open calendar|Abrir calendario
← Voltar ao apartamento|← Back to the apartment|← Volver al apartamento
Selecionada|Selected|Seleccionada
Indisponível|Unavailable|No disponible
Limpar|Clear|Borrar
Mês anterior|Previous month|Mes anterior
Próximo mês|Next month|Mes siguiente
Enviar datas no WhatsApp|Send dates via WhatsApp|Enviar fechas por WhatsApp
Até 4 hóspedes. Reserve a partir de 1 noite. Consulte a confirmação e a limpeza com a anfitriã.|Up to 4 guests. Book from one night. Confirm the stay and cleaning with the host.|Hasta 4 huéspedes. Reserva desde una noche. Confirma la estancia y la limpieza con la anfitriona.
Clique na primeira e na última noite. Para ajustar o total, clique em outra última noite ou em Limpar.|Select the first and last nights. To adjust the total, pick a different last night or select Clear.|Selecciona la primera y la última noche. Para ajustar el total, cambia la última noche o pulsa Borrar.
Temporada encerrada.|The season has ended.|La temporada ha terminado.
Toque em uma data para começar.|Select a date to begin.|Selecciona una fecha para empezar.
Esse intervalo inclui uma noite indisponível. Escolha outro.|Those dates include an unavailable night. Choose another range.|Esas fechas incluyen una noche no disponible. Elige otro intervalo.
O intervalo inclui uma noite indisponível.|Those dates include an unavailable night.|El intervalo incluye una noche no disponible.
por noite|per night|por noche
indisponível|unavailable|no disponible
Olá, Dwight Anne! Gostaria de consultar a disponibilidade do apartamento da Rua Miguel Matte, 130, em Balneário Camboriú.|Hi, Dwight Anne! I’d like to check availability for the apartment at Rua Miguel Matte, 130, in Balneário Camboriú.|¡Hola, Dwight Anne! Me gustaría consultar la disponibilidad del apartamento de Rua Miguel Matte, 130, en Balneário Camboriú.
Hospedagem|Accommodation|Alojamiento
noite|night|noche
noites|nights|noches
Entrada de reserva|Check-in|Llegada
Saída de reserva|Check-out|Salida
Como reservar diárias no Mar Azul|How to book a stay at Mar Azul|Cómo reservar noches en Mar Azul
O Mar Azul é um apartamento para alugar por diárias ou temporada na Rua Miguel Matte, 130, em Pioneiros, na Barra Norte de Balneário Camboriú. Fica perto da Praia Central e da roda-gigante.|Mar Azul offers nightly and vacation stays at Rua Miguel Matte, 130, in Pioneiros, Barra Norte, Balneário Camboriú. It is close to Central Beach and the Ferris wheel.|Mar Azul ofrece alquiler por noche y por temporada en Rua Miguel Matte, 130, en Pioneiros, Barra Norte de Balneário Camboriú, cerca de Praia Central y la noria.
Quantas pessoas o apartamento acomoda?|How many people can stay?|¿Cuántas personas pueden alojarse?
Até 4 hóspedes. O apartamento tem um quarto com cama king e conta com uma vaga rotativa por estadia.|Up to 4 guests. The apartment has one bedroom with a king bed and one shared parking space per stay.|Hasta 4 huéspedes. El apartamento tiene un dormitorio con cama king y una plaza de aparcamiento rotativa por estancia.
Quanto custa a estadia?|How much does a stay cost?|¿Cuánto cuesta la estancia?
O valor depende das datas. Selecione as noites no|Rates depend on your dates. Select your nights in the|El precio depende de las fechas. Selecciona las noches en el
calendário do Mar Azul|Mar Azul calendar|calendario de Mar Azul
para consultar valores e disponibilidade.|to see rates and availability.|para consultar precios y disponibilidad.
Com quem confirmo a reserva?|Who confirms my booking?|¿Con quién confirmo la reserva?
Fale com Dwight Anne Schmitz, a anfitriã do Mar Azul, para confirmar as condições da estadia.|Contact Dwight Anne Schmitz, the Mar Azul host, to confirm the terms of your stay.|Habla con Dwight Anne Schmitz, anfitriona de Mar Azul, para confirmar las condiciones de la estancia.
Dwight Anne Schmitz, anfitriã do Mar Azul, com fotos do quarto e da vista do apartamento.|Dwight Anne Schmitz, your Mar Azul host, alongside the bedroom and apartment view.|Dwight Anne Schmitz, anfitriona de Mar Azul, junto a fotos del dormitorio y la vista del apartamento.
Conforto no Mar Azul|Comfort at Mar Azul|Comodidad en Mar Azul
Apartamento bem cuidado, com ambientes integrados e bastante espaço para guardar roupas e malas, pensado para uma estadia confortável de até quatro hóspedes.|A well-kept apartment with an open layout and room for clothes and luggage, designed for up to four guests.|Apartamento cuidado, con espacios integrados y sitio para ropa y maletas, pensado para hasta cuatro huéspedes.
Ambientes e móveis|Rooms and furnishings|Espacios y muebles
1 quarto|1 bedroom|1 dormitorio
1 cama king|1 king bed|1 cama king
com|with|con
e espaço para roupas e malas.|and storage for clothes and luggage.|y espacio para ropa y maletas.
1 sala integrada|1 open-plan living room|1 sala integrada
1 sofá retrátil|1 pull-out sofa|1 sofá extensible
e|and|y
1 cama compacta|1 compact bed|1 cama compacta
1 cozinha integrada|1 open kitchen|1 cocina integrada
e direito a|and access to|y acceso a
por locação.|per stay.|por estancia.
Como funciona a locação|How booking works|Cómo funciona el alquiler
Consulte as datas e o valor no calendário.|Check dates and rates in the calendar.|Consulta fechas y tarifas en el calendario.
Envie o período à anfitriã para confirmar a disponibilidade e as condições da estadia.|Send your dates to the host to confirm availability and terms.|Envía tus fechas a la anfitriona para confirmar disponibilidad y condiciones.
Quer conhecer o apartamento antes de reservar? Combine uma visita com a anfitriã.|Want to see the apartment first? Arrange a visit with the host.|¿Quieres ver el apartamento antes de reservar? Acuerda una visita con la anfitriona.
Durante a estadia|During your stay|Durante la estancia
Até|Up to|Hasta
4 hóspedes|4 guests|4 huéspedes
e estadia a partir de|and stays from|y estancias desde
1 noite|1 night|1 noche
Os livros e algumas peças de decoração ficam no apartamento.|The books and some decorative items stay in the apartment.|Los libros y algunas piezas decorativas se quedan en el apartamento.
O relógio antigo fica no local e deve permanecer desligado.|The antique clock stays in place and should remain switched off.|El reloj antiguo se queda en el apartamento y debe permanecer apagado.
Exemplo de diária|Sample nightly rate|Ejemplo de tarifa por noche
Exemplo de diária · R$ 750|Sample nightly rate · R$ 750|Ejemplo de tarifa por noche · R$ 750
Falar com Dwight no Instagram|Contact Dwight on Instagram|Contactar con Dwight en Instagram
Falar com a anfitriã no WhatsApp|Contact the host on WhatsApp|Contactar con la anfitriona por WhatsApp
Prévia do Instagram da anfitriã|Preview of the host’s Instagram|Vista previa del Instagram de la anfitriona
Comodidades|Amenities|Comodidades
Destaques da Barra Norte|Barra Norte highlights|Lo mejor de Barra Norte
Destaque anterior|Previous highlight|Punto anterior
Próximo destaque|Next highlight|Siguiente punto
Janela do quarto do Mar Azul voltada para a Barra Norte|Mar Azul bedroom window facing Barra Norte|Ventana del dormitorio de Mar Azul hacia Barra Norte
Calçadão arborizado e ciclovia da Avenida Atlântica|Tree-lined sidewalk and bike lane on Avenida Atlântica|Paseo arbolado y carril bici de Avenida Atlântica
Cabines da roda-gigante vistas de baixo|Ferris wheel cabins seen from below|Cabinas de la noria vistas desde abajo
Deck de madeira do Pontal Norte ao lado do mar|Pontal Norte seaside boardwalk|Paseo de madera de Pontal Norte junto al mar
Passeio aéreo pela orla e roda-gigante da Barra Norte|Aerial tour of the waterfront and Ferris wheel in Barra Norte|Recorrido aéreo de la costa y la noria de Barra Norte
Localização do prédio|Building location|Ubicación del edificio
Voltar|Back|Volver
Escolher noites|Select nights|Elegir noches
Ir ao apartamento|Go to the apartment|Ir al apartamento
Ver distância e tempo|View distance and time|Ver distancia y tiempo
Como chegar ao prédio|Directions to the building|Cómo llegar al edificio
Rota a pé até a roda-gigante|Walking route to the Ferris wheel|Ruta a pie hasta la noria
Vista do apartamento para a Rua Miguel Matte|View from the apartment onto Rua Miguel Matte|Vista del apartamento hacia Rua Miguel Matte
Entrada do edifício Mar Azul|Mar Azul building entrance|Entrada del edificio Mar Azul
Uma vaga rotativa|One shared parking space|Una plaza de aparcamiento rotativa
Orla|Waterfront|Paseo marítimo
Comércio|Shops|Comercios
Passeios|Things to do|Paseos
Temporada|Holiday season|Temporada
Mercados e cafés|Groceries and cafés|Mercados y cafés
Réveillon na Barra Norte|New Year's Eve in Barra Norte|Nochevieja en Barra Norte
A FG Big Wheel fica na Estrada da Rainha, perto do Pontal Norte.|The FG Big Wheel is on Estrada da Rainha, near Pontal Norte.|La noria FG Big Wheel está en Estrada da Rainha, cerca de Pontal Norte.
Do Mar Azul à Praia Central · cerca de 2 minutos a pé.|Mar Azul to Central Beach · about 2 minutes on foot.|De Mar Azul a Praia Central · unos 2 minutos a pie.
Mercados, padarias e cafés no entorno da Rua Miguel Matte.|Groceries, bakeries and cafés around Rua Miguel Matte.|Mercados, panaderías y cafés cerca de Rua Miguel Matte.
Ver comércio no mapa|View nearby shops on the map|Ver comercios en el mapa
O deck costeiro do Pontal Norte dá acesso à Praia do Canto.|The Pontal Norte boardwalk leads to Praia do Canto.|El paseo marítimo de Pontal Norte lleva a Praia do Canto.
Ver o passeio|Explore the route|Ver el recorrido
Uma vaga de garagem por estadia, com acesso pela Rua Miguel Matte.|One parking space per stay, accessible from Rua Miguel Matte.|Una plaza de aparcamiento por estancia, con acceso desde Rua Miguel Matte.
Cama king no quarto, sofá retrátil e cama compacta na sala.|King bed in the bedroom, pull-out sofa and compact bed in the living room.|Cama king en el dormitorio, sofá extensible y cama compacta en la sala.
Ver fotos do apartamento|View apartment photos|Ver fotos del apartamento
Confira as noites de Réveillon no calendário.|Check New Year’s Eve dates in the calendar.|Consulta las noches de Nochevieja en el calendario.`.split('\n').map((line) => {
    const [pt, en, es] = line.split('|');
    return [pt, { en, es }];
  }));

  const t = (text) => {
    if (language === 'pt') return text;
    const plain = text.trim();
    const translated = phrases.get(plain)?.[language];
    if (translated) return text.replace(plain, translated);
    const gallery = plain.match(/^Ver todas as fotos \((\d+)\)$/);
    if (gallery) return language === 'en' ? `View all photos (${gallery[1]})` : `Ver todas las fotos (${gallery[1]})`;
    return text;
  };
  const original = new WeakMap();
  const attrs = ['aria-label', 'title', 'alt'];
  const skipped = 'script,style,code,pre,[data-language-picker],[data-language-static]';
  const translate = (node, key, current, apply) => {
    if (!current) return;
    const values = original.get(node) || {};
    const previous = values[key];
    const source = current === previous?.output ? previous.source : current;
    const output = t(source);
    values[key] = { source, output };
    original.set(node, values);
    if (output !== current) apply(output);
  };
  const updateTree = (root) => {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!root.parentElement?.closest(skipped)) translate(root, 'text', root.data, (value) => { root.data = value; });
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(skipped)) return;
    for (const attr of attrs) translate(root, attr, root.getAttribute(attr), (value) => root.setAttribute(attr, value));
    for (const child of root.childNodes) updateTree(child);
  };
  const setLanguage = (next, remember = false) => {
    if (!valid(next)) return;
    language = next;
    document.documentElement.lang = locales[next];
    if (remember) {
      try { localStorage.setItem('mar-azul-language', next); } catch {}
    }
    updateTree(document.body);
    for (const button of document.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.language === next));
    }
    document.dispatchEvent(new Event('marazul:language'));
    for (const frame of document.querySelectorAll('.compact-view iframe[src]')) {
      frame.contentWindow?.MarAzulLanguage?.setLanguage(next);
    }
  };
  window.MarAzulLanguage = { t, setLanguage, get locale() { return locales[language]; } };

  document.addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('[data-language]')) {
      button.addEventListener('click', () => setLanguage(button.dataset.language, true));
    }
    for (const frame of document.querySelectorAll('.compact-view iframe')) {
      frame.addEventListener('load', () => frame.contentWindow?.MarAzulLanguage?.setLanguage(language));
    }
    setLanguage(language);
    new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === 'childList') {
          for (const node of change.addedNodes) updateTree(node);
        } else if (change.type === 'characterData') {
          updateTree(change.target);
        } else if (!change.target.closest(skipped)) {
          const key = change.attributeName;
          translate(change.target, key, change.target.getAttribute(key), (value) => change.target.setAttribute(key, value));
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attrs });
  });
})();
