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
        eyebrow: "Discovery & Strategy",
        title: "Entender el negocio antes de diseñar",
        description:
          "La primera fase se centra en comprender las necesidades de la marca, identificar sus prioridades y transformar la información obtenida en requisitos y decisiones de producto.",
        items: [
          "Project Overview",
          "Stakeholder Interview",
          "Key Findings",
          "Open Questions",
          "Decision Log",
          "Product Requirements",
        ],
        technologies: [
          "Stakeholder Research",
          "Product Strategy",
          "Requirements Definition",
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
        eyebrow: "User Flows",
        title: "Definir los recorridos antes de las pantallas",
        description:
          "Los principales recorridos se estructuran según la intención del usuario, diferenciando las acciones de compra, consulta y exploración.",
        items: [
          "Exploración de productos, ficha de producto y carrito",
          "Solicitud de encargos personalizados",
          "Exploración de la agenda de actividades",
          "Contacto y consultas",
        ],
        technologies: [
          "User Flows",
          "Interaction Design",
          "E-commerce UX",
        ],
      },

      {
        id: "wireframing",
        image: "/images/casa-de-papel/casa-de-papel-purchase.webp",
        alt: "Wireframes del recorrido de compra de Casa de Papel, desde la tienda hasta el carrito.",
        caption: "Purchase Experience — Wireframes de escritorio y estados de interacción.",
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
