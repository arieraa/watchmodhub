// ============================================================
// WATCHMODHUB — DATA FILE  (archivo de datos)
// ============================================================
//
// Este es el ÚNICO archivo que necesitas tocar para:
//   - Añadir o quitar piezas
//   - Cambiar precios
//   - Poner tus enlaces de afiliado reales de AliExpress
//   - Poner tus fotos de producto
//   - Cambiar el nombre de la web o el email de contacto
//
// Reglas de oro para no romper nada:
//   1. Respeta las comillas ' ' alrededor de los textos.
//   2. Respeta la coma , al final de cada línea.
//   3. Si algo deja de verse, deshaz el último cambio.
//
// ------------------------------------------------------------
// ENLACES DE COMPRA (buyLink)
// ------------------------------------------------------------
// Mientras buyLink esté vacío ('') la web muestra
// "Link coming soon" en vez de un botón roto. Cuando tengas el
// enlace de afiliado de AliExpress Portals, pégalo entre las
// comillas:   buyLink: 'https://s.click.aliexpress.com/e/_XXXXX',
//
// ------------------------------------------------------------
// FOTOS (img)
// ------------------------------------------------------------
// Si img está vacío (''), la web dibuja sola una ilustración de
// la pieza usando los datos de "look". Cuando tengas tu foto
// (cuadrada, 800x800, fondo transparente, PNG) súbela a la
// carpeta images/ y pon:   img: 'images/nh35.png',
//
// ------------------------------------------------------------
// COMPATIBILIDAD
// ------------------------------------------------------------
// Cada movimiento tiene una "family" (ej. 'NH35'). El kit de
// caja, la esfera y las agujas dicen en qué familias encajan:
//   fitsMovementFamily: ['NH35', 'NH36']
// La web compara esto sola y avisa si algo no encaja.
//
// ------------------------------------------------------------
// TEXTOS EN DOS IDIOMAS
// ------------------------------------------------------------
// name / note    → inglés (idioma principal de la web)
// nameEs / noteEs → español (versión /es/). Si lo dejas vacío,
//                   se usa el texto en inglés.
//
// ⚠️ NOTA LEGAL: nunca escribas marcas (Seiko, Rolex,
// "Submariner"...). Los calibres (NH35, NH36, 8215) sí se pueden.
// ============================================================


// ---------- GENERAL SITE SETTINGS ----------------------------
const SITE_CONFIG = {
  brandName: 'WatchModHub',
  // 👇 Pon aquí el email de contacto (sale en About y en Privacy)
  contactEmail: '',
  // 👇 Tu nombre o el de tu negocio (sale en los textos legales)
  ownerName: '',
  currency: '€'
};


// ---------- MOVEMENTS (the engine of the watch) --------------
// look.date: 'date' = ventana de fecha, 'daydate' = día + fecha
const MOVEMENTS = [
  {
    id: 'mov-nh35',
    name: 'NH35 automatic',
    nameEs: 'Automático NH35',
    family: 'NH35',
    price: 65,
    img: '',
    buyLink: '',
    note: 'The most popular movement for modding. Reliable, hackable, and every part on this site fits it.',
    noteEs: 'El movimiento más usado para mods. Fiable y con muchísimas piezas compatibles.',
    look: { date: 'date' }
  },
  {
    id: 'mov-nh36',
    name: 'NH36 automatic (day + date)',
    nameEs: 'Automático NH36 (día y fecha)',
    family: 'NH36',
    price: 75,
    img: '',
    buyLink: '',
    note: 'Same as the NH35, but it also shows the day of the week.',
    noteEs: 'Igual que el NH35, pero además muestra el día de la semana.',
    look: { date: 'daydate' }
  },
  {
    id: 'mov-miyota8215',
    name: '8215 automatic (Miyota-type)',
    nameEs: 'Automático 8215 (tipo Miyota)',
    family: 'MIYOTA82',
    price: 35,
    img: '',
    buyLink: '',
    note: 'Budget alternative. Uses different dials and hands than the NH35.',
    noteEs: 'Alternativa económica. Usa esferas y agujas distintas al NH35.',
    look: { date: 'date' }
  }
];


// ---------- CASE KITS (case + bezel + strap) -----------------
// look.shape: 'diver' | 'cushion' | 'dress'
// look.bezel: color del bisel  ·  look.strap: color de la correa
const CASE_KITS = [
  {
    id: 'kit-diver-classic',
    name: 'Classic diver kit 40mm',
    nameEs: 'Kit diver clásico 40mm',
    price: 27.99,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    diameter: 40,
    lugWidth: 20,
    note: 'Case, bezel and strap included. A robust diver style with tons of compatible parts.',
    noteEs: 'Incluye caja, bisel y correa. Estilo diver robusto con muchísimas piezas compatibles.',
    look: { shape: 'diver', steel: '#c9ccce', bezel: '#151a1e', strap: '#2a2f33' }
  },
  {
    id: 'kit-cushion',
    name: 'Cushion kit 44mm',
    nameEs: 'Kit cojín 44mm',
    price: 52.00,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    diameter: 44,
    lugWidth: 22,
    note: 'Case, bezel and strap included. Cushion shape with real wrist presence.',
    noteEs: 'Incluye caja, bisel y correa. Forma de cojín, con mucha presencia en la muñeca.',
    look: { shape: 'cushion', steel: '#bfc3c6', bezel: '#1b2a44', strap: '#3b2a1e' }
  },
  {
    id: 'kit-compact',
    name: 'Compact dress kit 38mm',
    nameEs: 'Kit compacto 38mm',
    price: 38.00,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['MIYOTA82'],
    diameter: 38,
    lugWidth: 18,
    note: 'Case and strap included. A discreet, slim case made for the 8215.',
    noteEs: 'Incluye caja y correa. Caja fina y discreta pensada para el 8215.',
    look: { shape: 'dress', steel: '#d4c29a', bezel: '', strap: '#5a3a22' }
  }
];


// ---------- DIALS --------------------------------------------
// look.style: 'sunburst' | 'sandwich' | 'minimal'
const DIALS = [
  {
    id: 'dial-blue-sunburst',
    name: 'Blue sunburst dial',
    nameEs: 'Esfera azul sunburst',
    price: 14.00,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'Catches the light with a radial shine.',
    noteEs: 'Brillo radial que cambia con la luz.',
    look: { style: 'sunburst', color: '#1f3f7a', marker: '#e9e6dc' }
  },
  {
    id: 'dial-black-sandwich',
    name: 'Black sandwich dial',
    nameEs: 'Esfera negra "sandwich"',
    price: 16.50,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'Two-layer dial with cut-out lume markers. Very legible at night.',
    noteEs: 'Esfera de dos capas con índices luminosos recortados. Muy legible de noche.',
    look: { style: 'sandwich', color: '#101214', marker: '#d8e6c8' }
  },
  {
    id: 'dial-miyota-white',
    name: 'Minimal white dial (8215)',
    nameEs: 'Esfera blanca minimalista (8215)',
    price: 13.00,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['MIYOTA82'],
    note: 'Clean and simple, a classic dress-watch look.',
    noteEs: 'Limpia y sencilla, look de reloj de vestir clásico.',
    look: { style: 'minimal', color: '#efece4', marker: '#1c1f22' }
  }
];


// ---------- HANDS --------------------------------------------
// look.style: 'sword' | 'snowflake' | 'thin'
const HANDS = [
  {
    id: 'hands-sword-lume',
    name: 'Sword hands with lume',
    nameEs: 'Agujas tipo espada con lume',
    price: 9.90,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'Classic diver hands that glow in the dark.',
    noteEs: 'Agujas diver clásicas que brillan en la oscuridad.',
    look: { style: 'sword', color: '#e6e3da', accent: '#c0392b' }
  },
  {
    id: 'hands-snowflake',
    name: 'Snowflake-style hands',
    nameEs: 'Agujas estilo "snowflake"',
    price: 11.90,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'A bold hour hand with a square tip. Instantly recognisable.',
    noteEs: 'Aguja horaria con punta cuadrada. Muy reconocible.',
    look: { style: 'snowflake', color: '#e6e3da', accent: '#e0bb7d' }
  },
  {
    id: 'hands-miyota-thin',
    name: 'Slim dress hands (8215)',
    nameEs: 'Agujas finas (8215)',
    price: 8.50,
    img: '',
    buyLink: '',
    fitsMovementFamily: ['MIYOTA82'],
    note: 'Elegant slim hands for a dress watch.',
    noteEs: 'Agujas finas y elegantes para reloj de vestir.',
    look: { style: 'thin', color: '#1c1f22', accent: '#1c1f22' }
  }
];


// ---------- TOOLS (herramientas recomendadas) ----------------
// No afectan a la compatibilidad. Salen en el configurador y en
// la guía como "lo que necesitas para montarlo".
const TOOLS = [
  {
    id: 'tool-kit-basic',
    name: 'Watch repair tool kit (case opener, pin tool, tweezers)',
    nameEs: 'Kit de herramientas de relojería (abridor, botador, pinzas)',
    price: 15.00,
    buyLink: '',
    note: 'Everything to open a case back and swap a strap.',
    noteEs: 'Todo lo necesario para abrir la tapa y cambiar la correa.'
  },
  {
    id: 'tool-hand-press',
    name: 'Hand setting press + hand levers',
    nameEs: 'Prensa para agujas + palancas para quitarlas',
    price: 12.00,
    buyLink: '',
    note: 'Fits hands straight and without scratches. The one tool not to skip.',
    noteEs: 'Coloca las agujas rectas y sin rayar. La herramienta que no debes saltarte.'
  },
  {
    id: 'tool-movement-holder',
    name: 'Movement holder for NH35 / 8215',
    nameEs: 'Soporte de movimiento para NH35 / 8215',
    price: 6.00,
    buyLink: '',
    note: 'Holds the movement steady while you fit the dial and hands.',
    noteEs: 'Sujeta el movimiento mientras pones la esfera y las agujas.'
  },
  {
    id: 'tool-blower-gloves',
    name: 'Air blower + finger cots',
    nameEs: 'Pera de aire + dediles',
    price: 5.00,
    buyLink: '',
    note: 'Keeps dust and fingerprints off the dial. Cheap and essential.',
    noteEs: 'Evita polvo y huellas en la esfera. Barato e imprescindible.'
  }
];


// ---------- FEATURED BUILDS (diseños de ejemplo en la portada) ----
// Usa los id de las piezas de arriba.
const FEATURED_BUILDS = [
  {
    name: 'The Night Diver', nameEs: 'El Diver Nocturno',
    movement: 'mov-nh35', kit: 'kit-diver-classic', dial: 'dial-black-sandwich', hands: 'hands-sword-lume'
  },
  {
    name: 'Ocean Cushion', nameEs: 'Cojín Océano',
    movement: 'mov-nh36', kit: 'kit-cushion', dial: 'dial-blue-sunburst', hands: 'hands-snowflake'
  },
  {
    name: 'The Gentleman', nameEs: 'El Caballero',
    movement: 'mov-miyota8215', kit: 'kit-compact', dial: 'dial-miyota-white', hands: 'hands-miyota-thin'
  }
];


// ------------------------------------------------------------
// NO TOQUES DESDE AQUÍ HACIA ABAJO
// ------------------------------------------------------------
const PARTS = {
  movement: MOVEMENTS,
  kit: CASE_KITS,
  dial: DIALS,
  hands: HANDS
};
const CATEGORY_ORDER = ['movement', 'kit', 'dial', 'hands'];
