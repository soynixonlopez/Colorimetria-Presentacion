export type SlideLayout =
  | 'hero'
  | 'profile'
  | 'welcome'
  | 'objective'
  | 'splitLeft'
  | 'splitRight'
  | 'fullImage'
  | 'gridCards'
  | 'diagram'
  | 'table'
  | 'checklist'
  | 'process'
  | 'mistakes'
  | 'offer'

export type SlideContent = {
  id: string
  title: string
  subtitle?: string
  kicker?: string
  bullets?: string[]
  note?: string
  image?: {
    url: string
    alt: string
    position?: 'center' | 'right' | 'left'
  }
  stats?: { label: string; value: string }[]
  chips?: string[]
  table11?: { level: string; reflection: string; description: string }[]
  steps?: { title: string; text: string }[]
  price?: { before: string; today: string; urgency: string; cta: string }
  layout: SlideLayout
  theme?: 'purple' | 'gold' | 'mono'
}

// Imágenes gratis (Unsplash) via URLs públicas.
// Nota: Unsplash permite hotlinking; agregamos parámetros para encuadre/calidad.
export const slides: SlideContent[] = [
  {
    id: 'cover',
    title: 'Dominando la Colorimetría Capilar',
    subtitle: 'Masterclass para principiantes',
    kicker: 'Por Carmen González · Estilista profesional (+25 años)',
    image: {
      url: '/img/heroimage.png',
      alt: 'Coloración capilar en salón profesional',
      position: 'center',
    },
    layout: 'hero',
    theme: 'gold',
  },
  {
    id: 'about',
    title: 'Sobre Carmen González',
    subtitle: 'Experiencia real, enfoque didáctico y resultados',
    bullets: [
      'Más de 25 años en salón: color, correcciones y transformaciones.',
      'Especialista en diagnóstico capilar: seguridad antes que tendencia.',
      'Metodología clara: teoría mínima + práctica aplicable desde el día 1.',
    ],
    stats: [
      { label: 'Años de experiencia', value: '25+' },
      { label: 'Enfoque', value: 'Principiantes' },
      { label: 'Objetivo', value: 'Resultados seguros' },
    ],
    image: {
      url: '/img/carmenestilista.png',
      alt: 'Carmen González, estilista profesional',
      position: 'right',
    },
    layout: 'profile',
    theme: 'purple',
  },
  {
    id: 'welcome',
    title: 'Bienvenida',
    subtitle: 'Hoy vas a entender el “por qué” detrás de cada color',
    bullets: [
      'La colorimetría no es magia: es lógica + observación.',
      'Aprenderás a corregir sin dañar y a predecir resultados.',
      'Te llevarás un mapa mental simple para decidir mezclas.',
    ],
    image: {
      url: '/img/hairstyle.png',
      alt: 'Inspiración de coloración y estilos de cabello',
      position: 'left',
    },
    layout: 'welcome',
    theme: 'mono',
  },
  {
    id: 'objective',
    title: 'Objetivo de la masterclass',
    subtitle: 'Dominar la base para formular con confianza',
    bullets: [
      'Identificar pigmentos y alturas de tono.',
      'Comprender neutralización y correctores.',
      'Elegir peróxidos y proporciones con criterio.',
      'Evitar errores comunes que arruinan el resultado.',
    ],
    note: 'Al final, tendrás una guía práctica para tus primeras formulaciones.',
    layout: 'objective',
    theme: 'gold',
  },
  {
    id: 'what-is',
    title: '¿Qué es la colorimetría?',
    subtitle: 'El estudio del color aplicado al cabello',
    bullets: [
      'Cómo se forma el color (mezcla y percepción).',
      'Cómo interactúa con la base natural y artificial.',
      'Cómo corregir reflejos no deseados con neutralización.',
    ],
    image: {
      url: '/img/colorimetria.png',
      alt: 'Colorimetría capilar (referencia visual)',
      position: 'right',
    },
    layout: 'splitRight',
    theme: 'purple',
  },
  {
    id: 'key-concepts',
    title: 'Conceptos clave',
    chips: ['Altura de tono', 'Reflejo', 'Fondo de aclaración', 'Neutralización', 'Correctores'],
    bullets: [
      'Altura: qué tan claro u oscuro es el cabello.',
      'Reflejo: el matiz visible (dorado, cenizo, cobrizo...).',
      'Fondo: pigmento que aparece al aclarar.',
    ],
    layout: 'gridCards',
    theme: 'mono',
  },
  {
    id: 'primary',
    title: 'Colores primarios',
    subtitle: 'La base del sistema: no se “crean”, se combinan',
    bullets: ['Rojo', 'Azul', 'Amarillo'],
    note: 'Todo reflejo en cabello es una mezcla de estos tres.',
    image: {
      url: '/img/coloresprimarios.png',
      alt: 'Colores primarios en colorimetría capilar',
      position: 'left',
    },
    layout: 'splitLeft',
    theme: 'gold',
  },
  {
    id: 'secondary',
    title: 'Colores secundarios',
    subtitle: 'Cuando mezclas dos primarios',
    bullets: ['Rojo + Azul = Violeta', 'Azul + Amarillo = Verde', 'Amarillo + Rojo = Naranja'],
    image: {
      url: '/img/coloressecundarios.png',
      alt: 'Colores secundarios en colorimetría capilar',
      position: 'right',
    },
    layout: 'diagram',
    theme: 'purple',
  },
  {
    id: 'neutralization',
    title: 'Neutralización',
    subtitle: 'El truco pro: color opuesto para apagar reflejos',
    bullets: [
      'Amarillo se neutraliza con violeta.',
      'Naranja se neutraliza con azul.',
      'Rojo se neutraliza con verde.',
    ],
    note: 'Neutralizar ≠ oscurecer: es equilibrar el reflejo, no “pintar encima”.',
    layout: 'splitRight',
    image: {
      url: '/img/neutralizacion.png',
      alt: 'Neutralización de reflejos en coloración capilar',
      position: 'right',
    },
    theme: 'mono',
  },
  {
    id: 'hair-pigments',
    title: 'Pigmentos del cabello',
    subtitle: 'Eumelanina vs Feomelanina (en simple)',
    bullets: [
      'Eumelanina: aporta castaños/negros (más profundidad).',
      'Feomelanina: aporta rojizos/dorados (más calidez).',
      'Al aclarar: siempre aparece un fondo cálido (en mayor o menor medida).',
    ],
    image: {
      url: '/img/pigmentoscabello.png',
      alt: 'Pigmentos del cabello (referencia visual)',
      position: 'left',
    },
    layout: 'splitLeft',
    theme: 'purple',
  },
  {
    id: 'tone-heights',
    title: 'Alturas de tono',
    subtitle: 'Escala del 1 (negro) al 10 (rubio muy claro)',
    bullets: [
      'Mientras más subes, más visible es el fondo cálido.',
      'La altura define el “lienzo” sobre el que trabajas.',
      'Diagnóstico: altura natural + color previo + porosidad.',
    ],
    image: {
      url: '/img/alturastono.png',
      alt: 'Alturas de tono (referencia visual)',
      position: 'right',
    },
    layout: 'process',
    theme: 'gold',
  },
  {
    id: 'table-11',
    title: 'Tabla del 11',
    subtitle: 'Atajo mental para recordar fondos de aclaración',
    image: {
      url: '/img/tabla11.png',
      alt: 'Tabla del 11 (referencia visual)',
      position: 'center',
    },
    table11: [
      { level: '1–2', reflection: 'Rojo profundo', description: 'Al aclarar, aparece un rojo intenso' },
      { level: '3–4', reflection: 'Rojo / Rojo-naranja', description: 'Cálido evidente, corrección frecuente' },
      { level: '5–6', reflection: 'Naranja', description: 'Muy común en castaños claros' },
      { level: '7', reflection: 'Naranja-amarillo', description: 'Zona crítica: puede verse “latón”' },
      { level: '8', reflection: 'Amarillo', description: 'Rubio: tiende a amarillear' },
      { level: '9–10', reflection: 'Amarillo pálido', description: 'Ideal para matices fríos si el cabello lo permite' },
    ],
    layout: 'table',
    theme: 'mono',
  },
  {
    id: 'correctors',
    title: 'Correctores',
    subtitle: 'Pequeñas dosis, gran impacto',
    bullets: [
      'Violeta: apaga amarillos (nivel 8+).',
      'Azul: apaga naranjas (nivel 5–7).',
      'Verde: apaga rojos (correcciones específicas).',
    ],
    note: 'Regla de oro: si te pasas, te vas a verdoso/cenizo apagado.',
    image: {
      url: '/img/correctores.png',
      alt: 'Correctores en colorimetría capilar',
      position: 'right',
    },
    layout: 'splitRight',
    theme: 'gold',
  },
  {
    id: 'diagnosis',
    title: 'Diagnóstico capilar',
    subtitle: 'Antes de formular: 60 segundos que te ahorran 6 meses',
    bullets: [
      'Historial: ¿tinte? ¿decoloración? ¿keratina? ¿metales?',
      'Porosidad: uniforme o puntas muy abiertas.',
      'Elasticidad: ¿resiste o se rompe?',
      'Objetivo realista: qué sí y qué no en una sesión.',
    ],
    layout: 'checklist',
    theme: 'purple',
  },
  {
    id: 'hair-condition',
    title: 'Estado del cabello',
    subtitle: 'El color “se agarra” distinto según la fibra',
    steps: [
      { title: 'Cabello sano', text: 'Deposita parejo. Matiza con precisión.' },
      { title: 'Cabello poroso', text: 'Absorbe de más. Riesgo de oscurecer y manchar.' },
      { title: 'Cabello sensibilizado', text: 'Prioriza tratamiento; el color puede ser inestable.' },
    ],
    image: {
      url: '/img/estadodecabello.png',
      alt: 'Estado del cabello (referencia visual)',
      position: 'left',
    },
    layout: 'splitLeft',
    theme: 'mono',
  },
  {
    id: 'peroxides',
    title: 'Peróxidos (oxidantes)',
    subtitle: 'Subida vs depósito: elige con intención',
    bullets: [
      '10 vol: depósito / matiz suave.',
      '20 vol: cobertura y aclaración ligera.',
      '30 vol: aclara más (más riesgo si el cabello está frágil).',
      '40 vol: casos específicos, con muchísima precaución.',
    ],
    note: 'Más volumen no es “mejor”: es más impacto químico.',
    layout: 'gridCards',
    theme: 'gold',
  },
  {
    id: 'mixes',
    title: 'Mezclas',
    subtitle: 'Proporción, orden y control del reflejo',
    steps: [
      { title: 'Define el objetivo', text: 'altura final + reflejo deseado' },
      { title: 'Identifica el fondo', text: 'qué aparecerá al aclarar (Tabla del 11)' },
      { title: 'Compensa', text: 'usa reflejo y/o corrector para equilibrar' },
      { title: 'Controla la porosidad', text: 'pre-tratamiento o relleno si hace falta' },
    ],
    layout: 'process',
    theme: 'purple',
  },
  {
    id: 'application',
    title: 'Aplicación',
    subtitle: 'Dónde pones el producto define el resultado',
    bullets: [
      'Secciona fino: mejor saturación, mejor control.',
      'Primero donde necesites más trabajo (normalmente medios/puntas).',
      'Emulsiona al final para uniformar y dar brillo.',
    ],
    image: {
      url: '/img/carmencolor.png',
      alt: 'Carmen aplicando color',
      position: 'right',
    },
    layout: 'fullImage',
    theme: 'mono',
  },
  {
    id: 'common-errors',
    title: 'Errores comunes',
    subtitle: 'Los 5 que más veo en principiantes',
    bullets: [
      'Formular sin diagnóstico (y sorprenderte del resultado).',
      'No considerar porosidad: puntas “tragan” pigmento.',
      'Usar oxidante alto para matizar (innecesario y agresivo).',
      'Corrector “a ojo”: termina en verde/azul/gris.',
      'No controlar tiempos: sobre-procesado y opacidad.',
    ],
    layout: 'mistakes',
    theme: 'gold',
  },
  {
    id: 'ebook',
    title: 'Oferta del eBook',
    subtitle: 'Tu guía de consulta rápida para formular sin miedo',
    bullets: [
      'Tablas claras: alturas, fondos y neutralización.',
      'Formulaciones tipo para casos reales.',
      'Checklist de diagnóstico + ejemplos de corrección.',
    ],
    price: {
      before: '$12.99',
      today: '$8.99',
      urgency: '⏳ Oferta por 24 horas',
      cta: 'Comprar ahora',
    },
    image: {
      url: '/img/finalimage.png',
      alt: 'Fondo final de la oferta',
      position: 'center',
    },
    layout: 'hero',
    theme: 'purple',
  },
]

