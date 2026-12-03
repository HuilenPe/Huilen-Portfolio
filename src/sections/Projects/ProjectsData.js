import photo from "/images/hero_health_Card.png";
import backgroundHeroHealth from "/images/backgroundHero.png";
import mockupDashboardScreen from "/images/Dashboard.png";

import photoAldo from "/images/aldo/aldo_bg_card.png";
import aldoHero from "/images/aldo/aldo-pena-hero.png";

import casaDePapel from "./data/casaDePapel.js";

export const projects = [
  {
    id: "aldo-pena",
    slug: "aldo-pena",
    title: "Aldo Peña — Archivo Artístico Digital",
    description:
      "Diseño UX/UI y desarrollo frontend de un archivo artístico digital bilingüe que conecta obras, trayectoria profesional y documentación histórica.",
    img: photoAldo,
    demo: "https://xn--aldopea-9za.com/",
    github: "",
    figma: "",

    details: {
      hero: {
        title: "Aldo Peña — Archivo Artístico Digital",
        subtitle:
          "Diseño UX/UI y desarrollo frontend de una plataforma digital para preservar, organizar y hacer accesible la obra, trayectoria y legado de Aldo Peña.",
        tags: [
          "UI Design",
          "Product Thinking",
          "Frontend Development",
        ],
        background: aldoHero,
        mockup: "",
      },

      origin: {
        eyebrow: "El origen del proyecto",
        title:
          "De mostrar obras a organizar una trayectoria.",
        content:
          "El proyecto comenzó como una web para reunir y mostrar la obra de Aldo Peña. La diversidad del material —obras, docencia, práctica profesional y documentación histórica— llevó a ampliar la propuesta hacia un archivo digital.",
      },

      context: {
        problema:
          "El reto fue transformar materiales artísticos, biográficos y documentales de distinta naturaleza en un archivo digital coherente, navegable y ampliable, preservando el contexto histórico de cada registro.",

        objetivo:
          "Facilitar la consulta de obras, proyectos y documentos históricos, establecer relaciones entre ellos y construir una plataforma capaz de crecer progresivamente. El archivo está pensado para los siguientes públicos:",

        usuario: [
          "Personas interesadas en la obra y trayectoria del artista",
          "Investigadores y perfiles vinculados al ámbito artístico y cultural",
          "Usuarios que necesitan explorar un archivo amplio sin perder el contexto de navegación",
        ],
      },

      approach: {
        decisiones: [
  "Separar la obra artística de la práctica profesional, con categorías y fichas propias.",
  "Incorporar categorías y ordenación para recorrer las obras.",
  "Consultar las piezas en un modal con imágenes, metadatos y navegación anterior y siguiente.",
  "Separar las consultas de datos de los componentes de interfaz y utilizar almacenamiento externo para las imágenes."
],
      },

      process: {
        sitemap: {
          title: "Arquitectura para una trayectoria extensa",
          description:
            "La arquitectura organiza el contenido en seis áreas: Inicio, Biografía, Obras, Prácticas, Legado y Archivo, y Contacto. Legado y Archivo amplía la experiencia mediante publicaciones, homenajes, documentación pedagógica y referencias históricas.",
          img: "/images/aldo/aldo-sitemap.png",
        },

        interaction: {
          title: "Explorar la obra sin perder el contexto",
          description:
            "El archivo permite elegir una categoría y ordenar las obras por fecha, título o destacadas. La opción de mostrar más amplía el número de piezas visibles. Al abrir una obra, su detalle se consulta en un modal y la selección queda reflejada en la URL.",
          img: "/images/aldo/aldo-painting-archive-desktop.png",
        },

        responsive: {
          title: "React y Supabase: del modelo de datos a la interfaz",
          description:
            "La plataforma combina una arquitectura modular en React con un modelo de datos relacional en PostgreSQL. Supabase gestiona registros, metadatos y relaciones, mientras que Supabase Storage aloja recursos multimedia. Los servicios de datos se mantienen separados de los componentes de interfaz y del contenido editorial.",
          dataModelImg: "/images/aldo/aldo-artwork-data-model.png",

          technologies: [
            "React 19",
            "React Router 7",
            "Vite 8",
            "PostgreSQL",
            "Supabase",
            "Supabase Storage",
            "i18next",
          ],
        },
      },

      artworkExperience: {
        eyebrow: "Detalle de obra",
        title: "Consultar una pieza sin abandonar el recorrido",
        description:
          "El detalle de cada obra permite explorar imágenes, metadatos, estudios preparatorios y documentación asociada sin abandonar el archivo. La navegación entre piezas y los enlaces directos preservan el contexto de exploración. Determinadas obras incorporan referencias bidireccionales con publicaciones históricas.",
        items: [
          "Navegación continua",
          "Galería de imágenes",
          "Metadatos",
          "Teclado + swipe",
          "Documentación vinculada",
          "Referencias cruzadas",
        ],
        image: "/images/aldo/aldo-artwork-modal-desktop.png",
        alt: "Detalle de una pintura con galería de imágenes, técnica, medidas y navegación entre obras",
      },

      practiceShowcase: {
  "title": "La práctica profesional en móvil",
  "description": "La página de Práctica presenta la actividad interdisciplinar del artista. Estas vistas muestran su portada y la sección de Curaduría y Diseño Expositivo, con acceso a sus categorías.",
  "heroImage": "/images/aldo/aldo-practice-hero-mobile.png",
  "heroAlt": "Portada móvil de Práctica con fotografía y presentación de la actividad interdisciplinar",
  "categoryImage": "/images/aldo/aldo-curatorship-mobile.png",
  "categoryAlt": "Sección móvil de Curaduría y Diseño Expositivo con tarjetas de categorías"
},

      sections: [
        {
          "id": "legacy-archive",
          "eyebrow": "Archivo y memoria",
          "title": "Más allá del catálogo artístico",
          "description": "La sección Legado y Archivo amplía el catálogo de obras mediante contenidos editoriales y documentales que permiten comprender la trayectoria del artista desde diferentes perspectivas.",
          "items": [
            "Un legado vivo",
            "Herencia de saberes",
            "Acervo documental (en preparación)",
            "Publicaciones y referencias"
          ],
          "image": "/images/aldo/aldo-legacy-archive-desktop.webp",
          "alt": "Página Legado y Archivo con cuatro categorías de exploración del archivo artístico.",
          "caption": "Legado y Archivo — Arquitectura de información y diseño editorial."
        },
        {
          "id": "documentary-connections",
          "eyebrow": "Relaciones documentales",
          "title": "Un archivo conectado",
          "description": "La documentación deja de funcionar como contenido aislado. Las referencias bidireccionales conectan determinadas obras con las publicaciones históricas que las contextualizan. La instalación Desplazamiento 0.1.0 y su referencia en La Nación (2016) ejemplifican este recorrido entre registros.",
          "items": [
            "Documentación asociada a las obras",
            "Publicaciones y referencias históricas",
            "Navegación bidireccional entre registros"
          ],
          "images": [
            {
              "src": "/images/aldo/aldo-artwork-reference-desktop.webp",
              "alt": "Detalle de la instalación Desplazamiento 0.1.0 con acceso a la nota de prensa relacionada.",
              "caption": "01 — De la obra a la publicación. Acceso contextual a la documentación periodística desde el detalle de la instalación."
            },
            {
              "src": "/images/aldo/aldo-publication-reference-desktop.webp",
              "alt": "Registro de la publicación de La Nación de 2016 con acceso a la instalación relacionada.",
              "caption": "02 — De la publicación a la obra. Acceso a la instalación relacionada desde el registro documental."
            }
          ]
        },
        {
          "id": "technical-quality",
          "eyebrow": "Calidad técnica",
          "title": "Una plataforma preparada para evolucionar",
          "description": "La implementación incorpora internacionalización, navegación mediante teclado, gestión del foco, preferencias de movimiento reducido, carga diferida de páginas y metadatos SEO. Las auditorías finales de accesibilidad y rendimiento forman parte de la fase de consolidación.",
          "technologies": [
            "Accessibility",
            "i18next",
            "SEO",
            "Lazy loading",
            "React",
            "Supabase"
          ]
        }
      ],

      result: {
        title: "Un archivo digital en evolución",
        content:
          "La arquitectura principal, el catálogo artístico, las prácticas profesionales y las funcionalidades documentales están implementados. El proyecto se encuentra en fase de consolidación de su primera versión estable, con revisiones de accesibilidad, rendimiento e indexación pendientes de cierre. La incorporación de nuevos materiales continuará como parte de la evolución del archivo.",
      },

      learnings: [
        "Diseñar para grandes volúmenes de contenido requiere pensar primero en relaciones y arquitectura, no solo en pantallas.",
        "Separar datos, lógica y presentación permite que una interfaz evolucione sin depender del volumen final del archivo.",
        "En un archivo cultural, la interacción debe facilitar la exploración sin competir visualmente con la obra.",
      ],
    },
  },

  {
    id: "equinox",
    slug: "equinox",
    title: "Equinox — Rediseño web corporativo",
    description:
      "Diseño UX/UI y desarrollo frontend de la web corporativa de Equinox, desde el diseño en Figma hasta la implementación en React.",
    img: "/images/equinox/equinox-cover.png",
    demo: "https://equinox.do/",
    github: "",
    figma: "",

    details: {
      hero: {
        title: "Equinox — Rediseño web corporativo",
        subtitle:
          "Rediseño e implementación frontend de una web B2B para presentar los servicios de Equinox y facilitar el contacto con la empresa.",
        tags: ["UX/UI Design", "Frontend Development", "React"],
        background: "",
        mockup: "/images/equinox/equinox-cover.png",
      },

      context: {
        problema:
          "El encargo fue modernizar visualmente una web antigua en WordPress y reconstruirla. El alcance inicial no incluía añadir funcionalidades ni conservar funciones existentes.",
        objetivo:
          "Rediseñar la presentación corporativa y desarrollar las páginas Home, About y Contact con adaptación a escritorio y móvil.",
      },

      result: {
        title: "Una web renovada y publicada",
        content:
          "La web corporativa reconstruida de Equinox está publicada, con Home, About y Contact adaptadas a escritorio y móvil. Mi aportación abarcó el proceso desde los primeros wireframes hasta la interfaz implementada en React.",
      },
    },
  },

  casaDePapel,

  {
    id: "health-client",
    visible: false,
    slug: "health",
    type: "case-study",
    title: "Health — Gestión médica clara y accesible",
    description:
      "Diseño UX/UI de una aplicación móvil para gestionar citas, información médica y comunicación con profesionales.",
    img: photo,
    github: "",
    figma:"",

    details: {
      hero: {
        title: "Health — Gestión médica clara y accesible",
        subtitle:
          "Diseño UX/UI de una aplicación móvil para centralizar citas, información médica y comunicación con profesionales, desde la definición del flujo hasta un sistema visual reutilizable.",
        tags: [
          "UX/UI",
          "Product Design",
          "Design System",
          "Figma",
        ],
        background: backgroundHeroHealth,
        mockup: mockupDashboardScreen,
      },

      origin: {
        eyebrow: "El punto de partida",
        title:
          "Diseñar una experiencia médica sin convertirla en un panel de opciones.",
        content:
          "Health nació como un proyecto formativo de UX/UI centrado en explorar cómo organizar distintas tareas relacionadas con la gestión médica dentro de una única experiencia móvil. El reto no era simplemente diseñar las pantallas, sino decidir qué información debía aparecer en cada momento y cómo guiar al usuario entre citas, profesionales, mensajes e información personal sin sobrecargar la interfaz.",
      },

      context: {
        problema:
          "El proyecto partió de una necesidad amplia: organizar distintas acciones relacionadas con la gestión médica —citas, profesionales, mensajes e información personal— dentro de una experiencia móvil clara y fácil de recorrer. El principal reto era evitar que la aplicación se convirtiera en un panel saturado de opciones y mantener visibles las acciones prioritarias.",

        objetivo:
          "Diseñar una experiencia móvil que ayudara al usuario a entender qué puede hacer en cada momento, estructurando los principales recorridos antes de avanzar hacia el diseño visual y construyendo una base reutilizable para mantener consistencia entre pantallas.",

        usuario: [
          "Personas que necesitan gestionar citas e información médica desde el móvil",
          "Usuarios con distintos niveles de familiaridad digital",
          "Personas que necesitan identificar rápidamente acciones y estados importantes",
        ],
      },

      approach: {
        decisiones: [
          "Definir los principales recorridos antes de diseñar las pantallas finales",
          "Priorizar las acciones médicas más frecuentes dentro de la jerarquía visual",
          "Dividir los flujos complejos en decisiones progresivas",
          "Construir foundations y componentes reutilizables para mantener consistencia",
          "Diseñar estados de interacción, error y confirmación como parte del sistema",
        ],
      },

      flow: {
        eyebrow: "Arquitectura de experiencia",
        alt: "User flow del proyecto Health",
        title: "Antes de diseñar pantallas, ordenar el recorrido",
        description:
          "El flujo se planteó para definir cómo accedería el usuario a las principales áreas de la aplicación y qué decisiones serían necesarias en cada recorrido. Esta estructura permitió separar autenticación, navegación principal y acciones específicas antes de avanzar hacia el diseño visual.",
        img: "/images/health-flow.png",
      },

      exploration: {
        eyebrow: "Exploración e iteración",
        alt: "Wireframes iniciales del proyecto Health",
        title: "De la estructura a la interfaz",
        description:
          "Los primeros wireframes sirvieron para explorar la distribución del contenido, la navegación y la jerarquía de las acciones principales sin depender todavía de decisiones visuales. A partir de esta base, fui iterando la experiencia y refinando la interfaz a medida que el producto tomaba forma.",
        img: "/images/health-wireframes.png",
      },

      designSystem: {
        eyebrow: "Design system",
        alt: "Foundations y componentes del sistema de diseño de Health",
        title: "Una base visual para mantener consistencia",
        description:
          "Definí foundations y componentes reutilizables para mantener coherencia entre pantallas y facilitar la evolución del prototipo. El sistema incluye color, tipografía, espaciado, iconografía, radios y estados de componentes.",
        image: "/images/health-design-system.png",

        items: [
          "Color",
          "Typography",
          "Spacing",
          "Components",
          "States",
        ],
      },

      bookingFlow: {
        eyebrow: "Flujo principal",
        title: "Reservar una cita reduciendo decisiones innecesarias",
        description:
          "El flujo de reserva se estructuró como una secuencia progresiva: iniciar la acción desde el dashboard, elegir profesional, seleccionar fecha y horario y confirmar la cita. Cada pantalla concentra una decisión principal para evitar mostrar demasiadas opciones al mismo tiempo.",

        screens: [
          {
            title: "1. Punto de entrada visible",
            description:
              "La reserva aparece como una acción principal desde el dashboard, permitiendo iniciar el flujo sin recorrer otras secciones.",
            img: "/images/health-booking-entry.png",
          },
          {
            title: "2. Elegir profesional",
            description:
              "La información necesaria para comparar profesionales se agrupa antes de avanzar a la selección de disponibilidad.",
            img: "/images/health-booking-doctor.png",
          },
          {
            title: "3. Fecha y horario",
            description:
              "La selección se concentra en una única tarea, utilizando estados visuales para diferenciar disponibilidad y elección.",
            img: "/images/health-booking-date.png",
          },
          {
            title: "4. Confirmación",
            description:
              "El flujo termina con un estado explícito de éxito y un resumen de la cita para confirmar qué se ha reservado.",
            img: "/images/health-booking-confirmation.png",
          },
        ],
      },

      finalDesign: {
        eyebrow: "Final UI",
        alt: "Diseño final del prototipo Health",
        title: "Del sistema al prototipo final",
        description:
          "El sistema visual y los componentes definidos se aplicaron al prototipo de alta fidelidad, manteniendo una jerarquía clara y una experiencia consistente a lo largo de los principales flujos.",
        image: "/images/health-final-ui.png",
      },

      result: {
        title: "Alcance del proyecto",
        content:
          "Health fue desarrollado como proyecto formativo de UX/UI y llegó hasta la definición de flujos, sistema visual, componentes reutilizables y prototipo interactivo en Figma. La investigación y las pruebas de usabilidad planteadas durante el proceso fueron ejercicios metodológicos y no estudios realizados con una muestra real de pacientes.",
      },

      learnings: [
        "Pensar en sistemas, no solo en pantallas: definir foundations y componentes ayudó a mantener coherencia a medida que el prototipo crecía.",
        "Resolver primero la jerarquía: una interfaz visualmente limpia no garantiza que la acción principal sea evidente.",
        "Diseñar estados también forma parte de la experiencia: error, selección, confirmación y feedback necesitan tanta atención como el estado ideal.",
        "Separar hipótesis de evidencia: una decisión de diseño puede estar razonada, pero necesita validación con usuarios reales antes de presentarse como una conclusión.",
      ],
    },
  },
];
