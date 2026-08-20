// ============================================================
// WATCHMODHUB — ARCHIVO DE DATOS
// ============================================================
//
// Este es el ÚNICO archivo que necesitas tocar para:
//   - Añadir o quitar piezas
//   - Cambiar precios
//   - Cambiar imágenes
//   - Poner tus enlaces de afiliado reales de AliExpress
//
// No necesitas entender JavaScript para editar esto.
// Solo respeta las comillas ' ' y las comas , al final de cada línea.
//
// ------------------------------------------------------------
// CÓMO FUNCIONA LA COMPATIBILIDAD (léelo una vez, es sencillo)
// ------------------------------------------------------------
// Ahora solo hay 4 categorías: Movimiento, Kit de caja, Esfera
// y Agujas. Fusionamos caja + bisel + correa en un solo "Kit de
// caja" porque en AliExpress casi siempre se venden juntos, y
// así evitamos que alguien combine un bisel o correa que no
// encaje con la caja.
//
// Cada movimiento (motor del reloj) tiene una "familia", por
// ejemplo "NH35". El kit de caja, la esfera y las agujas solo
// encajan en ciertas familias de movimiento, así que cada uno
// declara en qué familias entra:
//   fitsMovementFamily: ['NH35', 'NH36']
//
// La web compara esto automáticamente y avisa si eliges piezas
// que no encajan entre sí.
// ============================================================


// ---------- CONFIGURACIÓN GENERAL DEL SITIO ------------------
// Nombre y textos que aparecen en la cabecera. Cámbialos aquí
// y se actualizan solos en toda la web.
const SITE_CONFIG = {
  brandName: 'WatchModHub',
  tagline: 'Diseña tu reloj a medida, pieza a pieza',
  heroKicker: 'CONFIGURADOR DE MODIFICACIONES',
  heroTitle: 'Construye el reloj que nadie más tiene',
  heroBody: 'Elige movimiento, kit de caja, esfera y agujas. Te avisamos al instante si dos piezas no encajan, para que compres con seguridad.'
};


// ---------- MOVIMIENTOS (el motor del reloj) ----------------
// "family" es el nombre que usan las demás piezas para saber
// si encajan con este movimiento.
//
// ⚠️ NOTA LEGAL: usa solo el nombre del calibre (NH35, NH36...),
// sin escribir "Seiko" delante. El calibre es un número de pieza
// técnica y se puede usar; el nombre de marca del fabricante no.
const MOVEMENTS = [
  {
    id: 'mov-nh35',
    name: 'Automático NH35',
    family: 'NH35',
    price: 65,
    img: 'https://ae-pic-a1.aliexpress-media.com/kf/S585d2059a019427c89ed4ce64a6b552bO.jpg_960x960q75.jpg_.avif',
    // 👇 PON AQUÍ TU ENLACE DE AFILIADO REAL DE ALIEXPRESS
    buyLink: 'https://aliexpress.com/PLACEHOLDER-nh35',
    note: 'El movimiento más común para mods. Piezas fáciles de encontrar.'
  },
  {
    id: 'mov-nh36',
    name: 'Automático NH36 (con fecha y día)',
    family: 'NH36',
    price: 75,
    img: 'https://ae-pic-a1.aliexpress-media.com/kf/S0dffcfeacd27470b96997b245c4120b8h.jpg_960x960q75.jpg_.avif',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-nh36',
    note: 'Igual que el NH35 pero muestra también el día de la semana.'
  },
  {
    id: 'mov-miyota8215',
    name: 'Miyota 8215 Automático',
    family: 'MIYOTA82',
    price: 35,
    img: 'https://ae-pic-a1.aliexpress-media.com/kf/Sa675eea5c199483d8b96b171fee2dda3F.jpg?has_lang=1&ver=2_960x960q75.jpg_.avif',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-miyota8215',
    note: 'Alternativa económica, pero usa esferas y agujas distintas al NH35.'
  }
];


// ---------- KITS DE CAJA (case + bisel + correa) ----------------
// Cada kit ya incluye caja, bisel y correa a juego, tal y como
// se venden en AliExpress. Solo necesita declarar con qué
// movimientos encaja (fitsMovementFamily).
//
// diameter y lugWidth son solo informativos (se muestran en la
// ficha técnica), ya no se usan para comprobar compatibilidad
// porque el kit ya viene ensamblado y a juego.
//
// ⚠️ NOTA LEGAL: evita nombres de modelos de marcas conocidas
// (ej. "Submariner" es de Rolex). Usa descripciones genéricas
// como "estilo diver", "clásico", "cojín", etc.
const CASE_KITS = [
  {
    id: 'kit-diver-classic',
    name: 'Kit diver clásico 40mm (caja + bisel + correa)',
    price: 27.99,
    img: 'https://ae-pic-a1.aliexpress-media.com/kf/S30b067ea6efd4e8bae1601cd7dc4478ao.jpg_960x960q75.jpg_.avif',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-case-skx',
    fitsMovementFamily: ['NH35', 'NH36'],
    diameter: 40,
    lugWidth: 20,
    note: 'Estilo diver clásico, robusto y con mucha oferta biseles y correas.'
  },
  {
    id: 'kit-cushion',
    name: 'Kit cojín 44mm (caja + bisel + correa)',
    price: 52.00,
    img: 'https://placehold.co/400x400/14171a/c9a05a?text=Kit+Cushion',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-case-turtle',
    fitsMovementFamily: ['NH35', 'NH36'],
    diameter: 44,
    lugWidth: 22,
    note: 'Forma de cojín, más presencia en la muñeca.'
  },
  {
    id: 'kit-compact',
    name: 'Kit compacto 38mm (caja + bisel + correa)',
    price: 38.00,
    img: 'https://placehold.co/400x400/14171a/8fa3ad?text=Kit+38',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-case-mini',
    fitsMovementFamily: ['MIYOTA82'],
    diameter: 38,
    lugWidth: 18,
    note: 'Pensado para el Miyota 8215, más discreto.'
  }
];


// ---------- ESFERAS (dial) -------------------------------------
const DIALS = [
  {
    id: 'dial-blue-sunburst',
    name: 'Esfera azul sunburst',
    price: 14.00,
    img: 'https://placehold.co/400x400/14171a/c9a05a?text=Dial+Blue',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-dial-blue',
    fitsMovementFamily: ['NH35', 'NH36']
  },
  {
    id: 'dial-black-sandwich',
    name: 'Esfera negra "sandwich"',
    price: 16.50,
    img: 'https://placehold.co/400x400/14171a/c9a05a?text=Dial+Black',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-dial-black',
    fitsMovementFamily: ['NH35', 'NH36']
  },
  {
    id: 'dial-miyota-white',
    name: 'Esfera blanca minimalista (Miyota)',
    price: 13.00,
    img: 'https://placehold.co/400x400/14171a/8fa3ad?text=Dial+White',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-dial-white',
    fitsMovementFamily: ['MIYOTA82']
  }
];


// ---------- AGUJAS (hands) --------------------------------------
const HANDS = [
  {
    id: 'hands-sword-lume',
    name: 'Agujas tipo espada con lume',
    price: 9.90,
    img: 'https://placehold.co/400x400/14171a/c9a05a?text=Hands+Sword',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-hands-sword',
    fitsMovementFamily: ['NH35', 'NH36']
  },
  {
    id: 'hands-snowflake',
    name: 'Agujas estilo "snowflake"',
    price: 11.90,
    img: 'https://placehold.co/400x400/14171a/c9a05a?text=Hands+Snow',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-hands-snowflake',
    fitsMovementFamily: ['NH35', 'NH36']
  },
  {
    id: 'hands-miyota-thin',
    name: 'Agujas finas (Miyota)',
    price: 8.50,
    img: 'https://placehold.co/400x400/14171a/8fa3ad?text=Hands+Thin',
    buyLink: 'https://aliexpress.com/PLACEHOLDER-hands-thin',
    fitsMovementFamily: ['MIYOTA82']
  }
];


// ------------------------------------------------------------
// NO TOQUES DESDE AQUÍ HACIA ABAJO
// (esto solo empaqueta todo para que app.js lo pueda leer)
// ------------------------------------------------------------
const PARTS = {
  movement: MOVEMENTS,
  kit: CASE_KITS,
  dial: DIALS,
  hands: HANDS
};

// Orden y etiquetas en español para mostrar en la web
const CATEGORY_ORDER = ['movement', 'kit', 'dial', 'hands'];
const CATEGORY_LABELS = {
  movement: 'Movimiento',
  kit: 'Kit de caja (caja + bisel + correa)',
  dial: 'Esfera',
  hands: 'Agujas'
};
