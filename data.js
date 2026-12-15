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
// crown: posición de la corona ('3', '3.8' o '4'). Si el kit y
// la esfera la indican y no coinciden, la web avisa (la ventana
// de fecha quedaría torcida). Si no lo sabes, deja crown: ''.
//
// Las correas extra (STRAPS) encajan si su "width" coincide con
// el lugWidth (ancho entre asas) del kit de caja.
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
  contactEmail: 'watchmodhub.info@gmail.com',
  // 👇 Tu nombre o el de tu negocio (sale en los textos legales)
  ownerName: '',
  currency: '€',
  // 👇 Mes en que revisaste los precios por última vez (año-mes)
  pricesCheckedOn: '2026-12'
};


// ---------- MOVEMENTS (the engine of the watch) --------------
// look.date: 'date' = ventana de fecha, 'daydate' = día + fecha
const MOVEMENTS = [
  {
    id: 'mov-nh35',
    name: 'NH35 automatic',
    nameEs: 'Automático NH35',
    family: 'NH35',
    price: 101,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4SaPLQD',
    note: 'The most popular movement for modding. Genuine Japanese movement: clones often fail, so we only link the original.',
    noteEs: 'El movimiento más usado para mods. Japonés original: los clones suelen fallar, así que solo enlazamos el original.',
    look: { date: 'date' }
  },
  {
    id: 'mov-nh36',
    name: 'NH36 automatic (day + date)',
    nameEs: 'Automático NH36 (día y fecha)',
    family: 'NH36',
    price: 114.39,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c32bkv5r',
    note: 'Same as the NH35, but it also shows the day of the week.',
    noteEs: 'Igual que el NH35, pero además muestra el día de la semana.',
    look: { date: 'daydate' }
  },
  {
    id: 'mov-miyota8215',
    name: '8215 automatic (Miyota-type)',
    nameEs: 'Automático 8215 (tipo Miyota)',
    family: 'MIYOTA82',
    price: 42,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4pv6FJb',
    note: 'Budget alternative. Uses different dials and hands than the NH35.',
    noteEs: 'Alternativa económica. Usa esferas y agujas distintas al NH35.',
    look: { date: 'date' }
  }
];


// ---------- CASE KITS (case + bezel + strap) -----------------
// look.shape: 'diver' | 'cushion' | 'dress'  (cushion sigue disponible en el dibujo)
// look.bezel: color del bisel  ·  look.strap: color de la correa
const CASE_KITS = [
  {
    id: 'kit-diver-classic',
    name: 'Classic diver kit 40mm',
    nameEs: 'Kit diver clásico 40mm',
    price: 43.22,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3ldDkk1',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '3',
    diameter: 40,
    lugWidth: 20,
    note: '200m diver case with sapphire crystal, rotating bezel and steel bracelet.',
    noteEs: 'Caja diver 200 m con cristal de zafiro, bisel giratorio y brazalete de acero.',
    look: { shape: 'diver', steel: '#c9ccce', bezel: '#151a1e', strap: '#2a2f33' }
  },
  {
    id: 'kit-compact',
    name: 'Compact dress kit 38mm',
    nameEs: 'Kit compacto 38mm',
    price: 29.59,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3nWJjg9',
    fitsMovementFamily: ['MIYOTA82', 'NH35', 'NH36'],
    crown: '3',
    diameter: 38,
    lugWidth: 18,
    note: 'Slim 38mm case with sapphire crystal. Made for the 8215, also takes the NH35.',
    noteEs: 'Caja fina de 38mm con cristal de zafiro. Pensada para el 8215, también admite el NH35.',
    look: { shape: 'dress', steel: '#d4c29a', bezel: '', strap: '#5a3a22' }
  },
  {
    id: 'kit-field-39',
    name: 'Sport case 39mm',
    nameEs: 'Caja sport 39mm',
    price: 24.19,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c41lCfKZ',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '',
    diameter: 39,
    lugWidth: 20,
    note: 'Polished steel case with sapphire crystal. A versatile everyday size.',
    noteEs: 'Caja de acero pulido con cristal de zafiro. Un tamaño versátil para diario.',
    look: { shape: 'dress', steel: '#c9ccce', bezel: '', strap: '#2a2f33' }
  },
  {
    id: 'kit-pilot-black-39',
    name: 'Black pilot case 39mm',
    nameEs: 'Caja piloto negra 39mm',
    price: 23.79,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3OioglL',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '',
    diameter: 39,
    lugWidth: 20,
    note: 'Brushed black PVD case with sapphire crystal. Pairs well with a NATO strap.',
    noteEs: 'Caja negra PVD cepillada con cristal de zafiro. Queda genial con correa NATO.',
    look: { shape: 'dress', steel: '#2b2d30', bezel: '', strap: '#4a5236' }
  }
];


// ---------- DIALS --------------------------------------------
// look.style: 'sunburst' | 'sandwich' | 'minimal'
const DIALS = [
  {
    id: 'dial-blue-sunburst',
    name: 'Blue sunburst dial',
    nameEs: 'Esfera azul sunburst',
    price: 4.09,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4UoTdFx',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '3',
    note: 'Catches the light with a radial shine.',
    noteEs: 'Brillo radial que cambia con la luz.',
    look: { style: 'sunburst', color: '#1f3f7a', marker: '#e9e6dc' }
  },
  {
    id: 'dial-black-sandwich',
    name: 'Black luminous dial',
    nameEs: 'Esfera negra luminosa',
    price: 7.19,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3RbtVY5',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '3',
    note: 'Clean black dial with luminous markers. Very legible at night.',
    noteEs: 'Esfera negra limpia con índices luminosos. Muy legible de noche.',
    look: { style: 'sandwich', color: '#101214', marker: '#d8e6c8' }
  },
  {
    id: 'dial-miyota-white',
    name: 'Minimal white dial (8215)',
    nameEs: 'Esfera blanca minimalista (8215)',
    price: 7.39,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4F2p4px',
    fitsMovementFamily: ['MIYOTA82'],
    crown: '3',
    note: 'Clean and simple, a classic dress-watch look.',
    noteEs: 'Limpia y sencilla, look de reloj de vestir clásico.',
    look: { style: 'minimal', color: '#efece4', marker: '#1c1f22' }
  },
  {
    id: 'dial-green-sunburst',
    name: 'Green sunburst dial',
    nameEs: 'Esfera verde sunburst',
    price: 4.09,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4UoTdFx',
    fitsMovementFamily: ['NH35', 'NH36'],
    crown: '3',
    note: 'Deep green with a radial shine. Choose the green version on the page.',
    noteEs: 'Verde intenso con brillo radial. Elige la versión verde en el anuncio.',
    look: { style: 'sunburst', color: '#1f4a35', marker: '#e9e6dc' }
  }
];


// ---------- HANDS --------------------------------------------
// look.style: 'sword' | 'snowflake' | 'thin'
const HANDS = [
  {
    id: 'hands-sword-lume',
    name: 'Sword hands with lume',
    nameEs: 'Agujas tipo espada con lume',
    price: 4.79,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3jc4YcD',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'Classic diver hands that glow in the dark.',
    noteEs: 'Agujas diver clásicas que brillan en la oscuridad.',
    look: { style: 'sword', color: '#e6e3da', accent: '#c0392b' }
  },
  {
    id: 'hands-snowflake',
    name: 'Snowflake-style hands',
    nameEs: 'Agujas estilo "snowflake"',
    price: 4.59,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3Te2GJn',
    fitsMovementFamily: ['NH35', 'NH36'],
    note: 'A bold hour hand with a square tip. Instantly recognisable.',
    noteEs: 'Aguja horaria con punta cuadrada. Muy reconocible.',
    look: { style: 'snowflake', color: '#e6e3da', accent: '#e0bb7d' }
  },
  {
    id: 'hands-miyota-thin',
    name: 'Slim dress hands (8215)',
    nameEs: 'Agujas finas (8215)',
    price: 5.99,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4kOaHdB',
    fitsMovementFamily: ['MIYOTA82'],
    note: 'Elegant slim hands for a dress watch.',
    noteEs: 'Agujas finas y elegantes para reloj de vestir.',
    look: { style: 'thin', color: '#1c1f22', accent: '#1c1f22' }
  },
  {
    id: 'hands-vintage',
    name: 'Vintage-style lume hands',
    nameEs: 'Agujas vintage con lume',
    price: 5.09,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3CG7PnL',
    fitsMovementFamily: ['NH35', 'NH36', 'MIYOTA82'],
    note: 'Classic tool-watch hands with lume. Versions for NH35 and 8215.',
    noteEs: 'Agujas clásicas de reloj de herramienta con lume. Hay versión para NH35 y para 8215.',
    look: { style: 'sword', color: '#e6e3da', accent: '#e6e3da' }
  }
];


// ---------- EXTRA STRAPS (correas opcionales) ----------------
// Opcional: el kit ya trae correa. width = ancho en mm, tiene que
// coincidir con el lugWidth del kit. look.color = color dibujado.
const STRAPS = [
  {
    id: 'strap-leather-brown-20',
    name: 'Brown leather strap 20mm',
    nameEs: 'Correa de piel marrón 20mm',
    price: 3.19,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3mtEWfX',
    width: 20,
    note: 'Warm vintage look. Quick-release pins, no tools needed.',
    noteEs: 'Look vintage cálido. Pasadores rápidos, sin herramientas.',
    look: { color: '#6b4226' }
  },
  {
    id: 'strap-nato-olive-20',
    name: 'Olive NATO strap 20mm',
    nameEs: 'Correa NATO verde oliva 20mm',
    price: 5.74,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4DE34lb',
    width: 20,
    note: 'Tough nylon, the classic field-watch strap.',
    noteEs: 'Nailon resistente, la correa clásica de reloj de campo.',
    look: { color: '#4b5531' }
  },
  {
    id: 'strap-leather-black-18',
    name: 'Black leather strap 18mm',
    nameEs: 'Correa de piel negra 18mm',
    price: 3.19,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3mtEWfX',
    width: 18,
    note: 'Slim and formal, made for dress watches.',
    noteEs: 'Fina y formal, para relojes de vestir.',
    look: { color: '#141414' }
  },
  {
    id: 'strap-steel-20',
    name: 'Solid steel bracelet 20mm',
    nameEs: 'Brazalete de acero macizo 20mm',
    price: 11.79,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c2zxc9hP',
    width: 20,
    note: 'Solid steel links, oyster or jubilee style. Choose 20mm.',
    noteEs: 'Eslabones de acero macizo, estilo oyster o jubilee. Elige 20mm.',
    look: { color: '#b9bdc0' }
  },
  {
    id: 'strap-milanese-20',
    name: 'Milanese mesh strap 20mm',
    nameEs: 'Correa milanesa de malla 20mm',
    price: 3.45,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c4ke2dwh',
    width: 20,
    note: 'Steel mesh with quick-release pins. Dressy and light.',
    noteEs: 'Malla de acero con pasadores rápidos. Elegante y ligera.',
    look: { color: '#a9adb0' }
  },
  {
    id: 'strap-rubber-black-20',
    name: 'Black rubber strap 20mm',
    nameEs: 'Correa de caucho negra 20mm',
    price: 14.51,
    img: '',
    buyLink: 'https://s.click.aliexpress.com/e/_c3hz47Gl',
    width: 20,
    note: 'Soft FKM rubber with curved ends, waterproof. Choose 20mm.',
    noteEs: 'Caucho FKM suave con extremos curvos, resistente al agua. Elige 20mm.',
    look: { color: '#1b1d1f' }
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
    price: 16.89,
    buyLink: 'https://s.click.aliexpress.com/e/_c2RLhBr7',
    note: 'Everything to open a case back and swap a strap.',
    noteEs: 'Todo lo necesario para abrir la tapa y cambiar la correa.'
  },
  {
    id: 'tool-hand-press',
    name: 'Hand setting press + hand levers',
    nameEs: 'Prensa para agujas + palancas para quitarlas',
    price: 4.49,
    buyLink: 'https://s.click.aliexpress.com/e/_c3XH2fuH',
    note: 'Fits hands straight and without scratches. The one tool not to skip.',
    noteEs: 'Coloca las agujas rectas y sin rayar. La herramienta que no debes saltarte.'
  },
  {
    id: 'tool-movement-holder',
    name: 'Movement holder for NH35 / 8215',
    nameEs: 'Soporte de movimiento para NH35 / 8215',
    price: 5.39,
    buyLink: 'https://s.click.aliexpress.com/e/_c4oXpMi9',
    note: 'Holds the movement steady while you fit the dial and hands.',
    noteEs: 'Sujeta el movimiento mientras pones la esfera y las agujas.'
  },
  {
    id: 'tool-blower-gloves',
    name: 'Air blower + finger cots',
    nameEs: 'Pera de aire + dediles',
    price: 6.29,
    buyLink: 'https://s.click.aliexpress.com/e/_c31sZbNJ',
    note: 'Keeps dust and fingerprints off the dial. Cheap and essential.',
    noteEs: 'Evita polvo y huellas en la esfera. Barato e imprescindible.'
  },
  {
    id: 'tool-spring-bar',
    name: 'Spring bar tool',
    nameEs: 'Herramienta para pasadores de correa',
    price: 3.69,
    buyLink: 'https://s.click.aliexpress.com/e/_c4qEQK9T',
    note: 'Swap straps in seconds without scratching the lugs.',
    noteEs: 'Cambia la correa en segundos sin rayar las asas.'
  },
  {
    id: 'tool-loupe',
    name: 'Watchmaker loupe',
    nameEs: 'Lupa de relojero',
    price: 2.81,
    buyLink: 'https://s.click.aliexpress.com/e/_c3WxiCMt',
    note: 'Check for dust and hand alignment before closing the case.',
    noteEs: 'Para revisar polvo y alineación de agujas antes de cerrar.'
  },
  {
    id: 'tool-cleaning-putty',
    name: 'Cleaning putty',
    nameEs: 'Masilla de limpieza',
    price: 2.24,
    buyLink: 'https://s.click.aliexpress.com/e/_c31COmZF',
    note: 'Lifts dust and fingerprints from dials and hands without residue.',
    noteEs: 'Quita polvo y huellas de esfera y agujas sin dejar restos.'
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
    name: 'Ocean Field', nameEs: 'Campo Océano',
    movement: 'mov-nh36', kit: 'kit-field-39', dial: 'dial-blue-sunburst', hands: 'hands-snowflake'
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
  hands: HANDS,
  strap: typeof STRAPS !== 'undefined' ? STRAPS : []
};
const CATEGORY_ORDER = ['movement', 'kit', 'dial', 'hands', 'strap'];
const OPTIONAL_CATEGORIES = ['strap'];
