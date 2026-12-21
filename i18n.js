// English / Spanish switch. English lives in index.html; Spanish lives here.
// Each translated element has data-i18n="key" (its contents), or
// data-i18n-alt / data-i18n-aria / data-i18n-placeholder (an attribute).
// When you change English text in index.html, update the Spanish here too.

(function () {
  var ES = {
    // Header
    toTop: "Volver arriba",
    menu: "Menú",
    navTimeline: "Itinerario",
    navDetails: "Detalles",
    navDress: "Vestimenta",
    navDirections: "Cómo llegar",
    navRegistry: "Regalos",
    navStory: "Nuestra historia",
    navFaq: "Preguntas",

    // Hero and countdown
    altHero: "Hudson y Paola sentados juntos sobre una manta de picnic",
    weddingOf: "La boda de",
    dateLong: "Sábado · 21 de agosto de 2027",
    countdown: "Contando los días para nuestro para siempre",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    todayIsTheDay: "¡Hoy es el gran día!",

    // Timeline
    theDay: "El gran día",
    photos: "Fotos",
    ceremony: "Ceremonia",
    cocktail: "Cóctel",
    dinner: "Cena",
    dancing: "Baile",
    afterTime: "10:00 PM – Por definir",
    afterParty: "After Party",
    atHouse: "En la casa",

    // Details
    details: "Detalles",
    travel: "Viaje",
    travelText: "Los aeropuertos más cercanos son el Aeropuerto Internacional de Los Ángeles (LAX) y el Aeropuerto de Long Beach (LGB). Los dos están a unos 30–45 minutos del lugar, según el tráfico. En ambos es fácil conseguir Uber o Lyft, y si prefieren manejar, hay mucho estacionamiento en el lugar.",
    welcomeParty: "Fiesta de bienvenida",
    comingSoon: "Más detalles próximamente.",
    hotels: "Hoteles",
    newTab: " (se abre en una pestaña nueva)",
    price5: "Precio: 5 de 5",
    price4: "Precio: 4 de 5",
    price3: "Precio: 3 de 5",
    price2: "Precio: 2 de 5",
    price1: "Precio: 1 de 5",
    hotelTerranea: "Resort de lujo frente al mar, en 102 acres en Rancho Palos Verdes, con spa y vista al océano.",
    hotelPortofino: "Hotel boutique en una península privada en King Harbor, Redondo Beach, con vista al océano y a la marina.",
    hotelSonesta: "Junto al puerto, a menos de una milla del muelle de Redondo Beach.",
    hotelPvInn: "Un hotel accesible al pie de la península, con alberca, a unos minutos en carro de la iglesia.",
    hotelRedondo: "Económico, a poca distancia caminando de la playa y el muelle.",
    pricesVary: "Los precios varían según la fecha. Consulten la página de cada hotel para ver las tarifas actuales.",

    // Dress code
    dressCode: "Vestimenta",
    summerFormal: "Formal de verano",
    dressIntro: "Nos encantaría verlos con colores de verano, alegres y llenos de luz.",
    gentlemen: "Caballeros",
    gentlemenText: "Traje, en colores claros o tonos clásicos",
    ladies: "Damas",
    ladiesText: "Vestidos o atuendos elegantes en tonos de verano. <strong>Les pedimos amablemente que eviten el color blanco, que está reservado para la novia.</strong>",
    layer: "Como estaremos junto al mar, traigan algo ligero para cubrirse de la brisa de la noche.",

    // Directions
    directions: "Cómo llegar",
    altVenue: "The Neighborhood Church sobre los acantilados de Palos Verdes Estates",
    openMaps: "Abrir en Mapas",

    // Registry
    registry: "Mesa de regalos",
    registryText: "Que nos acompañen a celebrar es una gran bendición. Dios nos ha bendecido con muchísimos familiares y amigos increíbles, y estamos muy agradecidos por cada uno de ustedes. Si desean hacernos un regalo, nuestra mesa de regalos está aquí abajo.",
    viewRegistry: "Ver nuestra mesa de regalos",
    orVisit: "o visiten",

    // Our story
    ourStory: "Nuestra historia",
    altStory: "Hudson y Paola sonriendo juntos al atardecer",
    story0: "Dicen que el amor a primera vista es un cliché. Para Hudson y Paola, simplemente así pasó.",
    story1: "En 2017, Paola acababa de mudarse de San José a Redondo Beach. Subiendo la colina, en Palos Verdes, Hudson estaba posando para un amigo fotógrafo que tomaba fotos para su marca de ropa. Cuando esas fotos le llegaron a Paola, le pareció guapo, así que hizo lo que haría cualquier chica valiente de diecisiete años: le mandó un mensaje por Instagram. Se conocieron en persona por primera vez en un estacionamiento en Redondo Beach. No fue nada elegante, pero fue el comienzo de todo, y ese estacionamiento sigue siendo especial para ellos hasta el día de hoy.",
    story2: "Eran apenas unos adolescentes, y desde ahí crecieron juntos. Paola estudió en UCSB, Hudson en la University of Saint Katherine, y se echaron porras el uno al otro hasta graduarse en 2025.",
    story3: "En algún momento del camino, el ramen se volvió lo suyo. Desde hace más de ocho años, un plato de ramen es su cita favorita, y todavía no se cansan.",
    story4: "La pareja es más feliz cuando hace algo junta: hacer ejercicio, salir a correr, pasar el día en la playa o tomarse un rato tranquilo para colorear. Son diferentes en muchas cosas. Paola es la amiga incondicional de todas sus amigas, y Hudson está obsesionado con los Celtics y con casi cualquier deporte. Pero sus planes favoritos siempre son los que incluyen al otro.",
    story5: "Aun con la barrera del idioma entre Hudson y la familia de Paola, ella le ha enseñado la tierra de su familia en México, y él ha disfrutado cada minuto.",
    story6: "Nadie los hace reír como el uno al otro. No pasa un solo día sin que uno de los dos haga reír al otro a carcajadas.",
    story7: "Dios es el fundamento de su relación, y su fe es lo más importante que comparten. Se sienten más que bendecidos por sus familias, que siempre han estado ahí para apoyarlos, y por los amigos más hermosos. Y a través de todo, han sido el mayor apoyo el uno del otro.",
    story8: "El 24 de mayo de 2025, en San José, con un poco de ayuda de las hermanas de Paola, Hudson le pidió a Paola que se casara con él, y ella dijo que sí. Siguen aprendiendo y creciendo cada día, y mientras más lo hacen, más seguros están: no pueden esperar para pasar el resto de su vida juntos.",
    verse: "El amor es paciente, es bondadoso. El amor no es envidioso ni jactancioso ni orgulloso. No se comporta con rudeza, no es egoísta, no se enoja fácilmente, no guarda rencor. El amor no se deleita en la maldad, sino que se regocija con la verdad. Todo lo disculpa, todo lo cree, todo lo espera, todo lo soporta.",
    verseRef: "1 Corintios 13:4&ndash;7",

    // FAQ
    questions: "Preguntas",
    faqParkingQ: "¿Hay estacionamiento?",
    faqParkingA: "¡Sí! Hay varios estacionamientos en el lugar, así que hay espacio de sobra para todos.",
    faqGuestQ: "¿Puedo llevar acompañante?",
    faqGuestA: "Por cuestiones de espacio, solo podemos recibir a los invitados que aparecen en su invitación. ¡Gracias por su comprensión!",
    faqWearQ: "¿Qué me pongo?",
    faqWearA: "Formal de verano. Vean la sección de <a href=\"#dress-code\">Vestimenta</a> más arriba para más detalles.",

    // RSVP
    respondBy: "Por favor confirmen antes del <span class=\"deadline\">30 de junio de 2027</span>",
    fullName: "Nombre completo",
    attendQ: "¿Nos acompañarás en nuestra boda el 21 de agosto de 2027?",
    accepts: "Con mucho gusto asistiré",
    declines: "Lamentablemente no podré asistir",
    songRequest: "Pide una canción <span class=\"optional\">(opcional)</span>",
    songPlaceholder: "¿Qué canción te saca a bailar?",
    plusOne: "Hemos reservado un lugar en tu honor. Por cuestiones de espacio, solo podemos recibir a los invitados que aparecen en la invitación. Por favor, manda una confirmación por cada invitado. ¡Gracias por tu comprensión!",
    sendRsvp: "Enviar confirmación",
    thankYou: "Gracias",
    addCalendar: "Agregar al calendario",
    contactUs: "Si tienen cualquier pregunta, con confianza contáctennos",

    // Closing and photos
    closing: "Nos morimos de ganas de celebrar con ustedes",
    closingDate: "21 de agosto de 2027 · Palos Verdes Estates",
    photosOfUs: "Fotos de nosotros",
    altScrap2: "Hudson y Paola besándose después de la propuesta, rodeados de pétalos de flores",
    altScrap3: "Hudson y Paola sonriendo juntos en una rueda de la fortuna",
    altScrap5: "Hudson y Paola afuera de una dulcería en Avalon, junto a un helado gigante",
    altScrap6: "Hudson y Paola sonriendo en una mesa de terraza soleada bajo sombrillas rojas",
    altScrap7: "Hudson y Paola bien abrigados en una banqueta, bajo un letrero del French Quarter",
    altScrap4: "Una vista más de cerca del beso de la propuesta de Hudson y Paola",

    // Messages from script.js
    sending: "Enviando…",
    errName: "Por favor escribe tu nombre completo.",
    errChoice: "Por favor dinos si podrás asistir.",
    errSend: "Lo sentimos, algo salió mal al enviar tu confirmación. Por favor intenta de nuevo en un momento.",
    thanksYes: "¡Nos morimos de ganas de celebrar contigo el 21 de agosto!",
    thanksNo: "Te vamos a extrañar, y te agradecemos mucho que nos avisaras."
  };

  // English for messages that only exist in script.js.
  var EN_MESSAGES = {
    sendRsvp: "Send RSVP",
    sending: "Sending…",
    errName: "Please enter your full name.",
    errChoice: "Please let us know if you'll be attending.",
    errSend: "Sorry, something went wrong sending your RSVP. Please try again in a moment.",
    thanksYes: "We can't wait to celebrate with you on August 21!",
    thanksNo: "We'll miss you, and we're so grateful you let us know."
  };

  var TITLES = {
    en: document.title,
    es: "La boda de Hudson y Paola · 21 de agosto de 2027"
  };

  var ATTRS = { alt: "alt", aria: "aria-label", placeholder: "placeholder" };
  var STORAGE_KEY = "lang";
  var current = "en";

  // Remember the English the first time, so switching back restores it exactly.
  function english(el, attr) {
    var key = "en" + (attr ? "_" + attr.replace("-", "_") : "");
    if (!(key in el.dataset)) el.dataset[key] = attr ? el.getAttribute(attr) : el.innerHTML;
    return el.dataset[key];
  }

  function apply(lang) {
    current = lang;
    var es = lang === "es";
    document.documentElement.lang = lang;
    document.title = TITLES[lang];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var en = english(el);
      var text = es ? ES[el.getAttribute("data-i18n")] : en;
      if (text != null) el.innerHTML = text;
    });

    Object.keys(ATTRS).forEach(function (name) {
      var attr = ATTRS[name];
      document.querySelectorAll("[data-i18n-" + name + "]").forEach(function (el) {
        var en = english(el, attr);
        var text = es ? ES[el.getAttribute("data-i18n-" + name)] : en;
        if (text != null) el.setAttribute(attr, text);
      });
    });

    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  // A message for script.js in the current language.
  window.t = function (key) {
    return (current === "es" ? ES : EN_MESSAGES)[key];
  };

  function save(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function startingLanguage() {
    var fromLink = new URLSearchParams(location.search).get("lang");
    if (fromLink === "es" || fromLink === "en") { save(fromLink); return fromLink; }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") return saved;
    } catch (e) { /* private mode */ }
    return /^es\b/i.test(navigator.language || "") ? "es" : "en";
  }

  document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      save(lang);
      apply(lang);
    });
  });

  var start = startingLanguage();
  if (start === "es") apply("es");
})();
