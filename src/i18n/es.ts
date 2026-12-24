import type { Content } from './ca';

export const es: Content = {
  langName: 'Castellano',
  skip: 'Saltar al contenido',
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    services: 'Servicios',
    faq: 'Preguntas',
    contact: 'Contacto',
    cta: 'Pide cita',
    menu: 'Menú',
    close: 'Cerrar el menú',
    switchTo: 'Llegeix en català',
  },
  footer: {
    tagline: 'Logopedia personalizada, rigurosa y cercana en Girona y comarcas.',
    pages: 'Páginas',
    contact: 'Contacto',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    rights: 'Logopeda colegiada n.º',
  },
  common: {
    readMore: 'Leer más',
    allServices: 'Todos los servicios',
    seeAll: 'Ver todas las preguntas',
    bookFirst: 'Pide la primera visita',
    seeServices: 'Ver servicios',
    back: 'Volver a servicios',
    galleryTitle: 'En las sesiones',
    otherServices: 'Otros servicios',
    breadcrumbHome: 'Inicio',
  },
  meta: {
    home: {
      title: 'Laia Logopeda · Logopeda en Girona especialista en voz y motricidad orofacial',
      description:
        'Logopedia hecha a medida en Sant Julià de Ramis, Girona y Figueres: voz, habla, lectoescritura y disfunciones orofaciales. Niños y adultos. Laia Carbonell, col. 4962.',
    },
    about: {
      title: 'Sobre mí · Laia Carbonell Renart, logopeda colegiada 4962',
      description:
        'Logopeda graduada en la UAB con premio extraordinario, especializada en trastornos de la voz (Blanquerna) y motricidad orofacial (UManresa).',
    },
    services: {
      title: 'Servicios de logopedia · Voz, habla, lectoescritura y orofacial',
      description:
        'Tratamiento logopédico de la lectura y la escritura, el habla, la voz y las disfunciones orofaciales, y talleres de salud vocal en Girona.',
    },
    faq: {
      title: 'Preguntas frecuentes sobre logopedia · Laia Logopeda',
      description:
        'Qué es la logopedia, cuándo ir al logopeda, a qué edad y cómo son las sesiones. Resolvemos las dudas más habituales.',
    },
    contact: {
      title: 'Contacto · Pide cita con Laia Logopeda en Girona',
      description:
        'Llama al +34 603 41 40 02 o escríbeme para pedir la primera visita. Sala de logopedia en el espacio CINER de Sant Julià de Ramis.',
    },
    legal: { title: 'Aviso legal · Laia Logopeda', description: 'Aviso legal del sitio web laialogopeda.com.' },
    privacy: { title: 'Política de privacidad · Laia Logopeda', description: 'Cómo trato tus datos personales.' },
    cookies: { title: 'Política de cookies · Laia Logopeda', description: 'Información sobre las cookies de esta web.' },
  },
  hero: {
    kicker: 'Logopeda colegiada n.º 4962',
    title: [
      { t: 'Logopedia hecha a medida:' },
      { t: 'trato humano', strong: true },
      { t: 'y' },
      { t: 'rigor científico', strong: true },
    ],
    subtitle:
      'Logopedia personalizada, rigurosa y cercana, sustentada en la formación continua y la evidencia científica.',
    photoAlt: 'Laia Carbonell, logopeda, sonriendo en un columpio de colores en su sala del Espacio CINER',
  },
  trust: [
    'Especialista en Voz y Motricidad Orofacial',
    'Atención individualizada',
    'Práctica basada en la evidencia',
  ],
  marquee: ['Voz', 'Habla', 'Lectoescritura', 'Respiración', 'Deglución', 'Motricidad orofacial'],
  marqueeBold: ['Voz', 'Motricidad orofacial'],
  stats: [
    { n: 45, suffix: '’', label: 'minutos por sesión, individual' },
    { n: 4, suffix: '', label: 'ámbitos de intervención' },
    { n: 3, suffix: '', label: 'talleres de salud vocal' },
    { n: 4, suffix: '', label: 'espacios donde trabajo' },
  ],
  homeAbout: {
    kicker: 'Quién soy',
    title: ['Me llamo', 'Laia Carbonell Renart'],
    text: 'Soy logopeda colegiada y me gradué en la Universitat Autònoma de Barcelona con el premio extraordinario de la titulación. Me he especializado en voz y en motricidad orofacial, los ámbitos que más me apasionan, y me mantengo en constante formación.',
    cta: 'Conóceme',
    photoAlt: 'Laia Carbonell, logopeda, sonriendo con un jersey blanco',
  },
  homeServices: {
    kicker: 'Servicios',
    title: ['Ámbitos de', 'intervención'],
  },
  steps: {
    kicker: 'Cómo trabajo',
    title: ['Un proceso', 'pensado para ti'],
    items: [
      { t: 'Primera visita', d: 'Nos conocemos y hacemos una exploración inicial.' },
      { t: 'Sesiones a medida', d: 'Individuales y de 45 minutos, porque no hay ningún caso igual.' },
      { t: 'Conciencia corporal', d: 'Trabajamos la propiocepción: cómo colocamos labios y lengua, o qué notamos al hacer voz.' },
      { t: 'Aprender jugando', d: 'Con los niños, a través del juego: la motivación es clave para conseguir los objetivos.' },
    ],
  },
  gallery: {
    kicker: 'En la consulta',
    title: ['Aprendemos', 'jugando'],
    items: [
      { img: 'galeta2', alt: 'Laia mostrando la posición de la lengua con un trozo de galleta', cap: 'Masticar' },
      { img: 'mocador2', alt: 'Laia jugando con un pañuelo amarillo en la sala de psicomotricidad', cap: 'Movernos y jugar' },
      { img: 'uv', alt: 'Letras que brillan con luz ultravioleta', cap: 'Jugar con las letras' },
      { img: 'ampolla', alt: 'Laia soplando por un tubo dentro de una botella de agua', cap: 'Jugar con la voz' },
    ],
  },
  homeFaq: { kicker: 'Preguntas frecuentes', title: ['Resolvemos', 'dudas'] },
  ctaBand: {
    title: ['Demos el', 'primer paso', 'juntos'],
    text: 'No hace falta tener ningún diagnóstico para empezar. Cuéntame tu caso y lo hablamos.',
  },
  about: {
    kicker: 'Sobre mí',
    title: ['Me llamo', 'Laia Carbonell Renart'],
    lead: 'Soy logopeda y estoy colegiada (núm. 4962) por el Col·legi de Logopedes de Catalunya.',
    paras: [
      'Me gradué en Logopedia en la Universitat Autònoma de Barcelona, obteniendo el premio extraordinario de la titulación.',
      'Los ámbitos de la voz y la motricidad orofacial son los que más me apasionan y, por ello, me he especializado en ellos. He cursado el posgrado de especialización en trastornos de la voz en Blanquerna, Universitat Ramon Llull, y el máster en motricidad orofacial en UManresa.',
      'También he asistido a cursos y jornadas sobre terapia vocal fisiológica, alteraciones de la respiración y el sueño, introducción a la neurorrehabilitación, reeducación de la lectoescritura y patologías del neurodesarrollo. Me mantengo en constante formación.',
    ],
    eduTitle: 'Formación',
    edu: [
      { y: 'Grado', t: 'Logopedia', p: 'Universitat Autònoma de Barcelona · Premio extraordinario' },
      { y: 'Posgrado', t: 'Especialización en trastornos de la voz', p: 'Blanquerna, Universitat Ramon Llull' },
      { y: 'Máster', t: 'Motricidad orofacial', p: 'UManresa' },
    ],
    trainingTitle: 'Formación continua',
    training: [
      'Terapia vocal fisiológica',
      'Alteraciones de la respiración y el sueño',
      'Introducción a la neurorrehabilitación',
      'Reeducación de la lectoescritura',
      'Patologías del neurodesarrollo',
    ],
    placesTitle: 'Dónde me encontrarás',
    placesHeading: ['Mi sala, en el', 'Espacio CINER'],
    placesLead:
      'Tengo mi propia sala de logopedia en el espacio de coworking CINER, en Sant Julià de Ramis, muy cerca de Girona. Un espacio tranquilo para trabajar con niños y adultos.',
    placeName: 'Espacio CINER',
    directions: 'Cómo llegar',
    mapAria: 'Abrir el Espacio CINER en Google Maps',
    alsoTitle: 'También colaboro con',
    places: [
      { t: 'Centro de logopedia Emma Pont', p: 'Figueres' },
      { t: 'Escuela Montessori', p: 'Figueres' },
      { t: 'Escuela Doctor Masmitjà', p: 'Girona' },
    ],
    expTitle: 'Experiencia anterior',
    expIntro: 'Anteriormente, he trabajado en:',
    exp: [
      'Unitat d’Estimulació Neurològica (UEN)',
      'Hospital de la Santa Creu de Vic (prácticas)',
      'Institut Guttmann de Badalona (prácticas)',
      'Escola Clínica de Neuropsicologia i Patologia del Llenguatge (ECNPL) del Hospital de la Santa Creu i Sant Pau de Barcelona (prácticas)',
    ],
  },
  servicesPage: {
    kicker: 'Servicios',
    title: ['Logopedia para', 'niños y adultos'],
    lead: 'Cada persona es diferente, por eso las sesiones son individuales y personalizadas. Estos son los ámbitos en los que trabajo.',
  },
  services: [
    {
      key: 'svc-veu',
      icon: 'wave',
      img: 'ampolla',
      imgAlt: 'Laia haciendo un ejercicio de voz soplando por un tubo dentro de una botella de agua',
      card: 'ampolla',
      gallery: [
        { img: 'laringe', alt: 'Palpación de la laringe para notar la vibración de la voz' },
        { img: 'laringe2', alt: 'Localización de la laringe con el dedo durante un ejercicio de voz' },
      ],
      title: 'Alteraciones en la voz',
      short: 'Nódulos, pólipos, fatiga vocal… para tener una voz cómoda y saludable.',
      intro: [
        'Entendemos por voz el sonido que se produce en la laringe al vibrar las cuerdas vocales gracias al paso del aire que viene de los pulmones. Por lo tanto, la voz es un engranaje. ¿Cuántas veces al día utilizamos nuestra voz?',
        'Las alteraciones de la voz vienen dadas por lesiones como nódulos, pólipos, quistes, edemas, sulcus, vergetures… o bien pueden estar causadas por fatiga vocal, entre otros factores, sin la presencia de una lesión.',
        'Las lesiones se clasifican en congénitas (cuando aparecen desde el nacimiento) o adquiridas (cuando aparecen más tarde). En este último caso, hay profesionales que tienen más riesgo de sufrirlas, como por ejemplo docentes, cantantes y actores, o comerciales de venta, ya que utilizan la voz muchas horas durante el día.',
      ],
      items: [],
      outro: [],
      highlight:
        'Tener una voz cómoda, con la que nos sintamos identificados y que nos permita hacer todo lo que necesitamos, es muy importante para comunicarnos.',
    },
    {
      key: 'svc-orofacial',
      icon: 'face',
      img: 'boca',
      imgAlt: 'Laia enseñando una maqueta de la boca con la lengua y los dientes',
      card: 'llengua3',
      gallery: [
        { img: 'llengua2', alt: 'Laia mostrando la posición de la lengua en el paladar' },
        { img: 'galeta', alt: 'Laia partiendo una galleta para trabajar la masticación' },
        { img: 'galeta2', alt: 'Laia mostrando la posición de la lengua con un trozo de galleta' },
      ],
      title: 'Disfunciones orofaciales',
      short: 'Respiración oral y deglución funcional: los músculos de la boca y la cara.',
      intro: [
        'La motricidad orofacial es un ámbito de la logopedia que trabaja por el correcto funcionamiento y el desarrollo de los músculos de la boca y la cara. Cuando aparece alguna alteración, hablamos de disfunciones orofaciales. Las más conocidas son la respiración oral y la deglución disfuncional.',
      ],
      items: [
        {
          t: '¿Nos hemos preguntado alguna vez por dónde respiramos?',
          d: 'Aunque deberíamos respirar mayoritariamente por la nariz, ya sea por una alteración anatómica o no, no todos lo hacemos. La respiración oral, es decir, a través de la boca, puede causar hipotonía (tonicidad muscular baja) y, prolongada en el tiempo, puede afectar a la articulación de los sonidos del habla, la deglución, el descanso y el sueño, entre otros aspectos.',
        },
        {
          t: 'Deglución disfuncional o atípica',
          d: 'La deglución es la acción de tragar, teniendo en cuenta los pasos previos y posteriores de este acto. La llamamos disfuncional o atípica cuando se produce una incorrecta colocación de la musculatura orofacial y la postura. En la mayoría de los casos, la lengua, por diferentes motivos, adopta un patrón inadecuado que interfiere en la eficacia y seguridad de la deglución. Además, este mal hábito puede tener consecuencias directas en la respiración, la posición dentaria y el sueño.',
        },
      ],
      outro: [],
      highlight: '',
    },
    {
      key: 'svc-parla',
      icon: 'speech',
      img: 'parla',
      imgAlt: 'Laia mostrando cómo se coloca la boca para el sonido /s/, con una letra S en la mano',
      card: 'daus',
      gallery: [
        { img: 'targetes', alt: 'Laia jugando con tarjetas de imágenes sobre un cojín' },
        { img: 'daus', alt: 'Laia con dados de imágenes para inventar historias, delante del cartel de Laia Logopeda' },
      ],
      title: 'Alteraciones en el habla',
      short: 'Dislalia, retraso del habla y disfemia (tartamudez).',
      intro: ['Entendemos el habla como la expresión oral del lenguaje. Cuando hay alguna alteración en este ámbito, hablamos de:'],
      items: [
        {
          t: 'Dislalia o trastornos de los sonidos del habla',
          d: 'Se conoce como la incapacidad o dificultad de articulación de los fonemas. Puede deberse (o no) a una alteración anatómica, y puede referirse a un fonema o a un grupo de fonemas. Por ejemplo, la articulación de /s/ o el conjunto del triángulo alveolar (/d/, /r/ y /l/).',
        },
        { t: 'Retraso del habla', d: 'Consiste en no haber adquirido algunos de los fonemas que se corresponden con la edad cronológica.' },
        { t: 'Disfemia', d: 'Conocida popularmente como tartamudez.' },
      ],
      outro: [],
      highlight: 'Las alteraciones en el habla pueden afectar a la lectoescritura; por eso es importante detectarlas.',
    },
    {
      key: 'svc-lecto',
      icon: 'book',
      img: 'pissarra',
      imgAlt: 'Laia escribiendo letras en una pizarra',
      card: 'joc2',
      gallery: [
        { img: 'lletres', alt: 'Laia formando la palabra LOGOPEDIA con letras magnéticas de colores' },
        { img: 'joc', alt: 'Juego de romper el hielo con piezas de letras para formar palabras' },
        { img: 'uv', alt: 'Palabras escritas con tinta que brilla bajo luz ultravioleta' },
      ],
      title: 'Alteraciones en la lectura y/o escritura',
      short: 'Dislexia, disortografía y disgrafía: consolidamos las bases de la lectoescritura.',
      intro: [
        'Tanto la lectura como la escritura son pilares fundamentales del lenguaje y nos permiten ganar autonomía. Por lo tanto, es importante poder consolidar sus bases durante la edad escolar. Actualmente, se diagnostican trastornos del aprendizaje referidos a la lectoescritura:',
      ],
      items: [
        { t: 'Dislexia o dificultades en la lectura', d: 'Dificultades para descodificar o reconocer palabras.' },
        { t: 'Disortografía', d: 'Dificultades para convertir el fonema (o sonido) a grafema (o letra) y en el aprendizaje de las normas ortográficas.' },
        { t: 'Disgrafía', d: 'Dificultades en la escritura de las letras.' },
      ],
      outro: [],
      highlight: '',
    },
  ],
  workshops: {
    kicker: 'Talleres de salud vocal',
    title: ['Prevenir también es', 'cuidar la voz'],
    intro: 'Actualmente, ofrezco tres talleres de salud vocal:',
    items: [
      {
        icon: 'choir',
        img: 'piano2',
        alt: 'Laia dirigiendo un ejercicio de canto desde el teclado',
        t: 'Taller de salud vocal en canto coral',
        d: 'Es un taller práctico de educación de la voz orientado a tomar conciencia de buenos hábitos fonatorios con el objetivo de prevenir trastornos de la voz en cantantes amateurs.',
      },
      {
        icon: 'note',
        img: 'mocador',
        alt: 'Laia jugando con un pañuelo amarillo en la sala',
        t: 'Taller de salud vocal para pequeños cantores',
        d: 'Es un taller práctico pensado para fomentar hábitos de cuidado e higiene de la voz mediante el juego, para prevenir el sobreesfuerzo y promover una emisión vocal saludable.',
      },
      {
        icon: 'heart',
        img: 'ampolla2',
        alt: 'Laia haciendo un ejercicio de voz con una botella y un tubo',
        t: 'Taller de salud vocal y envejecimiento',
        d: 'Es un taller práctico de abordaje de la presbifonía para personas mayores.',
      },
    ],
    gallery: [
      { img: 'piano', alt: 'Laia tocando el teclado durante un taller' },
      { img: 'mocador2', alt: 'Laia haciendo un juego de movimiento con un pañuelo amarillo' },
    ],
    galleryTitle: 'Los talleres, por dentro',
    cta: 'Pide información de los talleres',
  },
  faqPage: {
    kicker: 'Preguntas frecuentes',
    title: ['Resolvemos', 'dudas'],
    lead: 'Si tienes cualquier otra pregunta, escríbeme y te lo explico.',
  },
  faqs: [
    {
      q: '¿Qué es la logopedia?',
      a: [
        'La logopedia es una profesión sanitaria regulada y reconocida por la Ley de Ordenación de las Profesiones Sanitarias (LOPS). Según la Asociación Estadounidense del Habla, Lenguaje y Audición (ASHA), los logopedas somos profesionales que trabajamos para prevenir, evaluar, diagnosticar y tratar los trastornos del habla, el lenguaje, la comunicación social, la comunicación cognitiva y la deglución.',
        'Dicho de otro modo, la logopedia es una profesión sanitaria (al igual que la medicina, la enfermería, la psicología...) que se ocupa, mayoritariamente, de la rehabilitación y reeducación de diferentes aspectos (citados anteriormente) desde que nacemos hasta que morimos.',
      ],
    },
    {
      q: '¿Cuándo se debe visitar a un logopeda?',
      a: [
        'Los logopedas trabajamos sobre los «síntomas» y podemos empezar a intervenir mientras buscamos su origen. Por lo tanto, no es necesario tener ningún diagnóstico para recibir sesiones de logopedia. Además, muchas veces trabajamos coordinados con otros profesionales, hecho que nos permite realizar derivaciones constantes.',
        'Por ejemplo: un adulto con fatiga vocal puede consultar, de entrada, al logopeda y este puede derivarlo al foniatra para que realice una exploración de las cuerdas vocales y descarte la presencia de lesiones. O bien, si desde la escuela se detectan dificultades en la lectoescritura, pueden derivar el caso al logopeda para trabajarlas y, más adelante, decidir si detrás de las dificultades existe algún diagnóstico.',
      ],
    },
    {
      q: '¿A qué edad se puede ir al logopeda?',
      a: [
        'La logopedia es necesaria a todas las edades. Está presente en las UCI neonatales (por ejemplo, un bebé que presenta dificultades a la hora de succionar la leche materna) y se extiende hasta la vejez (por ejemplo, interviene en la comunicación y deglución de personas diagnosticadas de alzhéimer), pasando por mi ámbito: niños en edad escolar y preescolar, y adultos.',
      ],
    },
    {
      q: '¿Cómo trabajaremos en las sesiones?',
      a: [
        'Me gusta trabajar teniendo en cuenta la globalidad de la persona. Primero, nos encontraremos un día para realizar la primera visita, donde nos conoceremos y haremos una exploración inicial. A partir de aquí, empezaremos las sesiones. Intento que sean dinámicas, aunque hay algunas actividades más concretas que es necesario trabajar específicamente.',
        'Un elemento que me ayuda mucho es la propiocepción, es decir, la conciencia corporal. Para mí es imprescindible trabajarla en todos los casos. Por ejemplo, en casos de dificultades en la producción de un fonema, es necesario saber cómo debemos colocar los labios y la lengua; en casos de alteraciones de la voz, es importante notar qué sensaciones tenemos cuando la producimos; o en casos de deglución funcional, hay que tomar conciencia del movimiento de la lengua cuando tragamos.',
        'Cuando trabajo con niños, es a través del juego: ¡todos los niños y niñas juegan! Y, además, la motivación es clave para que los objetivos propuestos se consigan. Es por ello que hay que aprender jugando.',
      ],
    },
    {
      q: '¿Cuánto duran las sesiones?',
      a: [
        'Las sesiones tienen una duración de 45 minutos y son individuales y personalizadas, ya que no hay ningún caso igual.',
        'Hay que tener en cuenta que la rehabilitación (recuperar una habilidad que se tenía y se ha perdido) o reeducación (crear un nuevo aprendizaje) logopédica es un proceso y que los resultados no son inmediatos. Esto no significa que sea un proceso lento, sino que simplemente cada persona necesita tiempo para integrar los nuevos hábitos que ha trabajado en las sesiones: depende un poco de cada uno.',
      ],
    },
  ],
  contactPage: {
    kicker: 'Contacto',
    title: ['Demos el', 'primer paso', 'juntos'],
    lead: 'Llámame, escríbeme o rellena el formulario y te responderé lo antes posible.',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    address: 'Dirección',
    addressNote: 'Espacio CINER',
    directions: 'Cómo llegar',
    social: 'Redes',
  },
  form: {
    title: 'Envíame un mensaje',
    name: 'Nombre y apellidos',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    reason: 'Motivo de la consulta',
    reasons: ['Lectura y escritura', 'Habla', 'Voz', 'Disfunciones orofaciales', 'Talleres de salud vocal', 'Otros'],
    who: '¿Para quién es la consulta?',
    whoOptions: ['Para un niño o niña', 'Para mí (adulto)', 'Para un grupo o entidad'],
    message: 'Mensaje',
    privacyA: 'He leído y acepto la',
    privacyLink: 'política de privacidad',
    send: 'Enviar el mensaje',
    sending: 'Enviando…',
    ok: '¡Gracias! He recibido tu mensaje y te responderé pronto.',
    error: 'No se ha podido enviar. Vuelve a intentarlo o escríbeme a',
    subject: 'Nuevo mensaje desde laialogopeda.com',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Quizá la dirección ha cambiado. Vuelve al inicio o mira los servicios.',
  },
};
