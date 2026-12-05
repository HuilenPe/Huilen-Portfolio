const casaDePapel = {
  id: "casa-de-papel",
  slug: "casa-de-papel",
  type: "case-study",
  visible: true,
  status: "in-progress",

  title: "Casa de Papel",
  description:
    "Estrategia de producto y diseño UX/UI de una experiencia de comercio electrónico para una marca de encuadernación artesanal y creación editorial.",

  img: "/images/casa-de-papel/casa-de-papel-cover.webp",
  demo: "",
  github: "",
  figma: "",

  presentation: {
    name: "Casa de Papel",
    categoryKey: "projects.cards.casaDePapel.category",
    roleKey: "projects.cards.casaDePapel.role",
    statusKey: "projects.status.inProgress",
    image: "/images/casa-de-papel/casa-de-papel-cover.webp",
  },

  details: {
    hero: {
      title: "Casa de Papel",
      subtitle:
        "Diseño de una experiencia digital que conecta la venta de productos artesanales, los encargos personalizados y la actividad cultural de la marca.",
      tags: [
        "Product Thinking",
        "UX/UI Design",
        "E-commerce",
      ],
      mockup: "",
    },

    origin: {
      image: "/images/casa-de-papel/casa-de-papel-bookbinding.webp",
      alt: "Detalle de un libro encuadernado artesanalmente con cubierta rosa y páginas doradas.",
      eyebrow: "El origen del proyecto",
      title:
        "De un proyecto artesanal a una experiencia digital.",
      content:
        "Casa de Papel es un proyecto de encuadernación artesanal y creación editorial. El encargo consiste en definir una presencia digital que permita comercializar sus productos, gestionar consultas personalizadas y comunicar las actividades y valores de la marca.",
    },

    context: {
      problema:
        "El reto consiste en integrar diferentes necesidades comerciales, editoriales y comunicativas dentro de una experiencia coherente, sin perder la identidad artesanal del proyecto.",

      objetivo:
        "Definir una arquitectura digital que facilite la exploración y compra de productos, los encargos personalizados y el descubrimiento de las actividades de Casa de Papel.",

      usuario: [
        "Personas interesadas en productos artesanales y editoriales",
        "Clientes que buscan encargos personalizados",
        "Personas interesadas en las actividades y eventos de la marca",
      ],
    },

    approach: {
      decisiones: [
        "Priorizar la tienda y los encargos personalizados como recorridos comerciales.",
        "Diferenciar la compra directa de las consultas que requieren atención personalizada.",
        "Integrar la agenda y la presentación de la marca dentro de la arquitectura de información.",
        "Definir los requisitos y recorridos antes de abordar el diseño visual.",
        "Considerar Tiendanube como plataforma para la futura implementación.",
      ],
    },

    sections: [
      {
        id: "discovery-strategy",
        galleryDisclosure: "Ver documentación de Discovery & Strategy",
        eyebrow: "Discovery & Strategy",
        title: "Entender el negocio antes de diseñar",
        description:
          "La estrategia de producto se definió a partir de una entrevista con la responsable de la marca y una auditoría del catálogo existente en Tiendanube. Los hallazgos permitieron establecer prioridades comerciales, criterios de diseño y requisitos funcionales antes de abordar la interfaz.",
        metrics: [
          { value: "13", label: "Productos auditados" },
          { value: "6", label: "Criterios de diseño" },
          { value: "16", label: "Requisitos definidos" },
        ],
        items: [
          "Priorizar la venta de cuadernos y libros.",
          "Simplificar los encargos personalizados mediante contacto directo.",
          "Normalizar la estructura y los datos del catálogo.",
          "Definir el alcance inicial y documentar las decisiones de producto.",
          "Evaluar una arquitectura headless con Tiendanube, pendiente de validación técnica en la tienda.",
        ],
        technologies: [
          "Stakeholder Research",
          "Catalog Audit",
          "Product Strategy",
          "Requirements Definition",
        ],
        galleryLayout: "documents",
        images: [
          {
            src: "/images/casa-de-papel/casa-de-papel-findings.webp",
            alt: "Seis hallazgos de la entrevista y sus implicaciones para el diseño.",
            caption: "Interview Findings — De las necesidades a los criterios de diseño.",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-catalog.webp",
            alt: "Auditoría de categorías, productos, variantes, precios y stock.",
            caption: "Catalog Audit — Análisis del catálogo existente.",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-decisions.webp",
            alt: "Registro de decisiones confirmadas y su impacto en el diseño.",
            caption: "Decision Log — Decisiones y trazabilidad.",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-requirements.webp",
            alt: "Requisitos de compra, contacto, contenido y catálogo.",
            caption: "Product Requirements — Definición del alcance funcional.",
          },
        ],
      },

      {
        id: "information-architecture",
        image: "/images/casa-de-papel/casa-de-papel-sitemap.webp",
        alt: "Sitemap de Casa de Papel con las principales secciones y recorridos de navegación.",
        caption: "Arquitectura de información — Sitemap.",
        eyebrow: "Information Architecture",
        title: "Organizar una experiencia con diferentes objetivos",
        description:
          "La arquitectura de información diferencia los recorridos comerciales de los contenidos informativos y editoriales, facilitando el acceso a la tienda, los encargos personalizados, la identidad de la marca, la agenda y el contacto.",
        technologies: [
          "Sitemap",
          "Content Hierarchy",
          "Navigation Design",
        ],
      },

      {
        id: "user-flows",
        galleryDisclosure: "Ver los cuatro recorridos de usuario",
        eyebrow: "User Flows",
        title: "Definir los recorridos antes de las pantallas",
        description:
          "A partir de la arquitectura de información y los requisitos definidos durante Discovery, se diseñaron cuatro recorridos principales. Cada flujo contempla las decisiones del usuario, las alternativas de navegación y los posibles estados de interacción antes de trasladarlos a los wireframes.",
        items: [
          "Compra: exploración, selección de productos, variantes y carrito.",
          "Encargos personalizados: identificación de necesidades y contacto.",
          "Agenda: consulta de eventos y estados sin actividades publicadas.",
          "Experiencia de marca: descubrimiento del proyecto y del proceso artesanal.",
        ],
        technologies: [
          "User Flows",
          "Interaction Design",
          "Decision Points",
          "E-commerce UX",
        ],
        galleryLayout: "documents",
        images: [
          {
            src: "/images/casa-de-papel/casa-de-papel-flow-purchase.webp",
            alt: "Diagrama del recorrido de compra, selección de productos y acceso al checkout.",
            caption: "01 — Purchase Experience",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-flow-custom-orders.webp",
            alt: "Diagrama del recorrido de solicitud de encargos personalizados.",
            caption: "02 — Custom Orders",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-flow-events.webp",
            alt: "Diagrama del recorrido de consulta de eventos y actividades.",
            caption: "03 — Events & Agenda",
          },
          {
            src: "/images/casa-de-papel/casa-de-papel-flow-brand.webp",
            alt: "Diagrama del recorrido de descubrimiento de la marca y del proceso artesanal.",
            caption: "04 — Brand Experience",
          },
        ],
      },

      {
        id: "wireframing",
        galleryGroups: [
          {
            "id": "purchase",
            "title": "01 — Recorrido de compra",
            "images": [
              {
                "src": "/images/casa-de-papel/wireframes/purchase/01-home.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Inicio.",
                "caption": "01 — Inicio"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/02-shop.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Tienda.",
                "caption": "02 — Tienda"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/03-product-detail.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Ficha de producto.",
                "caption": "03 — Ficha de producto"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/04-no-variant.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Sin variante seleccionada.",
                "caption": "04 — Sin variante seleccionada"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/05-out-of-stock.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Producto sin stock.",
                "caption": "05 — Producto sin stock"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/06-added-to-cart.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Producto añadido al carrito.",
                "caption": "06 — Producto añadido al carrito"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/07-cart.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Carrito.",
                "caption": "07 — Carrito"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/08-empty-cart.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Carrito vacío.",
                "caption": "08 — Carrito vacío"
              }
            ]
          },
          {
            "id": "custom-orders",
            "title": "02 — Encargos personalizados",
            "images": [
              {
                "src": "/images/casa-de-papel/wireframes/purchase/01-home.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Inicio.",
                "caption": "01 — Inicio"
              },
              {
                "src": "/images/casa-de-papel/wireframes/custom-orders/02-custom-order.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Encargos personalizados.",
                "caption": "02 — Encargos personalizados"
              },
              {
                "src": "/images/casa-de-papel/wireframes/custom-orders/03-contact.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Formulario de solicitud.",
                "caption": "03 — Formulario de solicitud"
              },
              {
                "src": "/images/casa-de-papel/wireframes/custom-orders/04-validation-error.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Error de validación.",
                "caption": "04 — Error de validación"
              }
            ]
          },
          {
            "id": "events",
            "title": "03 — Agenda y eventos",
            "images": [
              {
                "src": "/images/casa-de-papel/wireframes/purchase/01-home.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Inicio.",
                "caption": "01 — Inicio"
              },
              {
                "src": "/images/casa-de-papel/wireframes/events/02-agenda.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Agenda.",
                "caption": "02 — Agenda"
              },
              {
                "src": "/images/casa-de-papel/wireframes/events/03-agenda-empty.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Agenda sin eventos.",
                "caption": "03 — Agenda sin eventos"
              },
              {
                "src": "/images/casa-de-papel/wireframes/contact/02-contact.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Contacto.",
                "caption": "04 — Contacto"
              }
            ]
          },
          {
            "id": "brand-discovery",
            "title": "04 — Experiencia de marca",
            "images": [
              {
                "src": "/images/casa-de-papel/wireframes/purchase/01-home.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Inicio.",
                "caption": "01 — Inicio"
              },
              {
                "src": "/images/casa-de-papel/wireframes/brand-discovery/02-casa-de-papel.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Casa de Papel — El proyecto.",
                "caption": "02 — Casa de Papel — El proyecto"
              },
              {
                "src": "/images/casa-de-papel/wireframes/purchase/02-shop.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Tienda.",
                "caption": "03 — Tienda"
              },
              {
                "src": "/images/casa-de-papel/wireframes/custom-orders/02-custom-order.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Encargos personalizados.",
                "caption": "04 — Encargos personalizados"
              }
            ]
          },
          {
            "id": "contact",
            "title": "05 — Contacto",
            "images": [
              {
                "src": "/images/casa-de-papel/wireframes/purchase/01-home.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Inicio.",
                "caption": "01 — Inicio"
              },
              {
                "src": "/images/casa-de-papel/wireframes/contact/02-contact.webp",
                "alt": "Wireframe de escritorio de Casa de Papel: Contacto.",
                "caption": "02 — Contacto"
              }
            ]
          }
        ],
        eyebrow: "Low-fidelity Wireframes",
        title: "De la arquitectura a la interfaz",
        description:
          "Los wireframes de escritorio permiten explorar la jerarquía del contenido, la navegación y las acciones principales antes de introducir decisiones de identidad visual. Esta fase sirve como base para revisar los recorridos y preparar su adaptación a dispositivos móviles.",
        technologies: [
          "Figma",
          "Wireframing",
          "Layout Design",
          "UX Design",
        ],
      },
    ],

    result: {
      title: "Un producto digital en construcción",
      content:
        "El proyecto se encuentra en fase de diseño UX/UI. La definición estratégica, la arquitectura de información y los principales recorridos constituyen la base de los wireframes de escritorio. Las siguientes etapas incluyen la adaptación móvil, la exploración de identidad visual, el sistema de diseño y la preparación de la implementación en Tiendanube.",
    },
  },
}

export default casaDePapel
