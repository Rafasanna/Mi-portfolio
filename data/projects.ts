export type ProjectCategory = "featured" | "client";
export type ProjectContext = "commercial" | "innovation" | "academic";
export type ProjectTeam = "solo" | "lufinha" | "group";
export type ProjectStatusKind = "live" | "development" | "private" | "completed" | "award";
export type ProjectLinkKind = "site" | "case" | "demo" | "linkedin" | "press";

export type ProjectLink = {
  kind: ProjectLinkKind;
  url: string;
};

/**
 * Spanish copy lives here; English copy lives in data/projectTranslations.ts (keyed by slug).
 * Featured projects use the extra fields (role, architecture, status, highlight, modules).
 */
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  context: ProjectContext;
  team: ProjectTeam;
  type: string;
  description: string;
  problem: string;
  solution: string;
  role?: string;
  architecture?: string;
  status?: { kind: ProjectStatusKind; label: string };
  highlight?: string;
  modules?: string[];
  technologies: string[];
  image: string;
  imagePosition?: string;
  accent: string;
  accentSoft: string;
  liveUrl?: string;
  caseUrl?: string;
  links?: ProjectLink[];
  collaboration?: {
    name: string;
    url: string;
  };
};

const lucaSaboredo = {
  name: "Luca Saboredo",
  url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
};

export const projects: Project[] = [
  {
    slug: "dental",
    title: "Sistema de Gestión Odontológica",
    category: "featured",
    context: "commercial",
    team: "lufinha",
    type: "Software de gestión clínica",
    description:
      "Plataforma privada que centraliza pacientes, agenda, historia clínica, odontograma, tratamientos, presupuestos y pagos de un consultorio, con acceso según el rol de cada integrante.",
    problem:
      "Reunir la información clínica y administrativa en una herramienta compartida, con acceso definido según el rol de cada integrante del equipo.",
    role: "Diseño de producto y desarrollo full stack junto a Luca Saboredo, en Lufinha Studio.",
    solution:
      "Sistema modular con odontograma FDI por pieza y por cara (dentición permanente y temporal), anamnesis, presupuestos generados desde el plan de tratamiento, pagos vinculados al paciente, reportes de turnos, producción y cobros, y cuatro roles con permisos: administrador, odontólogo, recepción y asistente. Google Calendar es la fuente de verdad de los turnos y se sincroniza por agenda o por sillón.",
    architecture:
      "Frontend en React + TypeScript (Vite) · API con Hono sobre Cloudflare Workers · Neon PostgreSQL con Drizzle ORM · integración con Google Calendar API · Cloudinary.",
    status: { kind: "private", label: "Proyecto privado para un consultorio" },
    highlight: "13 módulos · 4 roles con permisos",
    modules: ["Pacientes", "Agenda", "Google Calendar", "Odontograma FDI", "Historia clínica", "Presupuestos", "Pagos", "Reportes"],
    technologies: ["React", "TypeScript", "Vite", "Hono", "Cloudflare Workers", "Neon PostgreSQL", "Drizzle ORM", "Google Calendar API", "Cloudinary"],
    image: "/images/projects/sistema-odontologico-completo.webp",
    imagePosition: "0% 0%",
    accent: "#087e79",
    accentSoft: "rgba(8, 126, 121, 0.15)",
    caseUrl: "https://www.lufinhastudio.dev/work/sistema-odontologico-completo",
    links: [{ kind: "case", url: "https://www.lufinhastudio.dev/work/sistema-odontologico-completo" }],
    collaboration: lucaSaboredo
  },
  {
    slug: "enjambre",
    title: "ENJAMBRE",
    category: "featured",
    context: "innovation",
    team: "group",
    type: "Coordinación de drones para emergencias",
    description:
      "Plataforma para reunir en tiempo real la telemetría de varios drones durante una emergencia, como base para coordinar flotas. La inteligencia artificial forma parte de la visión para etapas siguientes.",
    problem:
      "En una inundación, un incendio o un derrumbe, cuando operan varios drones la información queda dispersa: cada uno con su propia estación de control, sin una vista común ni un registro de lo ocurrido.",
    role: "Equipo de Backend y Datos: infraestructura, base de datos y procesamiento de la telemetría.",
    solution:
      "Primera etapa de 8 semanas en 4 sprints: drones simulados con PX4 SITL y Gazebo, un gateway en Python que normaliza la telemetría MAVLink, un backend que la valida, almacena y distribuye en tiempo real, y un dashboard con mapa, estado, alertas e historial. Los contratos entre equipos se definen con JSON Schema y OpenAPI y se validan con GitHub Actions.",
    architecture:
      "Drones simulados (PX4 SITL + Gazebo) → Gateway en Python con MAVSDK → API REST → validación, estados e historial → WebSocket → dashboard.",
    status: { kind: "development", label: "En desarrollo · primera etapa" },
    highlight: "1.º puesto local y 8.º en Argentina · Rally Latinoamericano de Innovación 2026",
    technologies: ["Python", "MAVSDK", "MAVLink", "PX4 SITL", "Gazebo", "API REST", "WebSocket", "OpenAPI", "JSON Schema", "GitHub Actions"],
    image: "/images/achievements/enjambre-team.jpeg",
    imagePosition: "50% 30%",
    accent: "#2f6fd6",
    accentSoft: "rgba(47, 111, 214, 0.14)",
    links: [
      {
        kind: "press",
        url: "https://infouniversidades.edu.ar/noticia.php?id=6163&titulo=estudiantes_de_la_uner_se_destacaron_en_el_rally_latinoamericano_de_innovacion"
      }
    ]
  },
  {
    slug: "stugo",
    title: "STUGO",
    category: "featured",
    context: "innovation",
    team: "group",
    type: "App móvil para estudiantes",
    description:
      "App móvil que reúne lo que necesita un estudiante en Concepción del Uruguay: actividades y eventos, viajes compartidos, vivienda y servicios de la ciudad, con un buscador para preguntarle a STUGO.",
    problem:
      "La información que necesita un estudiante para su día a día (qué hacer, cómo viajar, dónde vivir, qué servicios tiene cerca) está dispersa en grupos, redes y páginas distintas.",
    role: "Producto, diseño UX/UI y desarrollo: inicio, explorar, viajes, vivienda, navegación, autenticación y base de datos.",
    solution:
      "App en Expo y React Native con inicio por ciudad, accesos a agenda, viajes y vivienda, secciones para descubrir actividades y buscar o compartir viajes, navegación inferior y un acceso rápido para hacer consultas.",
    highlight: "3.er puesto · Desafío de Innovación CiudadanIA 2026",
    technologies: ["Expo", "React Native"],
    image: "/images/projects/stugo.jpg",
    imagePosition: "50% 0%",
    accent: "#f26b2a",
    accentSoft: "rgba(242, 107, 42, 0.14)"
  },
  {
    slug: "news-popularity",
    title: "Popularidad de Noticias",
    category: "featured",
    context: "academic",
    team: "group",
    type: "Machine Learning y análisis de datos",
    description:
      "¿Se puede anticipar qué noticia se va a compartir más? Analizamos 39.644 noticias reales con Python y comparamos 14 modelos contra reglas triviales.",
    problem:
      "Definir qué es una noticia popular, elegir una métrica que no engañe con clases desbalanceadas y comprobar si un modelo realmente le gana a una regla trivial.",
    role: "Análisis de datos, modelado y comunicación de resultados, junto a Joaquín González Calderón.",
    solution:
      "Auditamos el dataset, comparamos 14 modelos (regresión logística, árbol y Random Forest) en cuatro experimentos con división temporal y analizamos sus errores. El mejor modelo superó por poco a la regla trivial, y documentamos sus límites.",
    architecture:
      "Dataset de la UCI (61 columnas) → auditoría y limpieza con pandas → división temporal entrenamiento/prueba → regresión logística, árbol de decisión y Random Forest con scikit-learn → análisis de errores.",
    status: { kind: "completed", label: "Completado · TP final de Bases de Datos Avanzadas" },
    highlight: "F1 0,376 frente a 0,357 de la regla trivial",
    technologies: ["Python", "pandas", "scikit-learn", "matplotlib", "Google Colab", "Machine Learning"],
    image: "/images/projects/popularidad-noticias.jpg",
    accent: "#d4472b",
    accentSoft: "rgba(212, 71, 43, 0.14)",
    caseUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7531394367610052608/",
    links: [
      { kind: "demo", url: "https://tp-noticias-bbdd.vercel.app/" },
      { kind: "linkedin", url: "https://www.linkedin.com/feed/update/urn:li:activity:7531394367610052608/" }
    ]
  },
  {
    slug: "mayma",
    title: "Mayma Bikinis",
    category: "featured",
    context: "commercial",
    team: "lufinha",
    type: "E-commerce full stack",
    description:
      "Tienda online con catálogo, variantes por talle y color, checkout, envíos, pagos online y una experiencia para personalizar cada conjunto, con su propio panel de administración.",
    problem:
      "Integrar en una sola plataforma la venta de productos con variantes, los pedidos personalizados, los medios de pago, los envíos y la gestión diaria del negocio.",
    role: "Desarrollo full stack de la tienda y del panel administrativo, junto a Luca Saboredo.",
    solution:
      "Desarrollamos la tienda y su panel administrativo, con productos y pedidos en base de datos, checkout con Mercado Pago y transferencia, tarifas de envío, cupones, notificaciones y consultas personalizadas por WhatsApp.",
    architecture:
      "React + Vite con Zustand · funciones serverless en Vercel · Neon PostgreSQL · Mercado Pago · Resend.",
    status: { kind: "live", label: "Online" },
    technologies: ["React", "Vite", "Tailwind CSS", "Zustand", "Neon", "Vercel Functions", "Mercado Pago", "Resend"],
    image: "/images/projects/mayma.jpeg",
    accent: "#c76568",
    accentSoft: "rgba(199, 101, 104, 0.16)",
    liveUrl: "https://www.maymabikinis.com.ar/",
    links: [{ kind: "site", url: "https://www.maymabikinis.com.ar/" }],
    collaboration: lucaSaboredo
  },
  {
    slug: "santa-dominga",
    title: "Santa Dominga",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "Sitio institucional multilingüe",
    description:
      "Sitio institucional para una productora argentina de arroz orgánico, orientado a comunicar el origen, el proceso productivo, las certificaciones y la propuesta comercial en mercados nacionales e internacionales.",
    problem:
      "Presentar una marca agroindustrial con claridad, respaldar la calidad y trazabilidad del producto y facilitar el contacto con potenciales clientes de distintos países.",
    solution:
      "Diseñamos y desarrollamos una experiencia responsive en español, inglés y portugués, con contenido institucional, producto, proceso, certificaciones, mercados internacionales, SEO técnico y canales de contacto comercial.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "SEO",
      "Sitio multilingüe",
      "Diseño responsive"
    ],
    image: "/images/projects/santa-dominga.jpeg",
    accent: "#245b49",
    accentSoft: "rgba(36, 91, 73, 0.15)",
    liveUrl: "https://www.santadominga.com.ar/",
    collaboration: lucaSaboredo
  },
  {
    slug: "cosas-de-casa-deco",
    title: "Cosas de Casa Deco",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "Catálogo e-commerce + pedidos por WhatsApp",
    description:
      "Catálogo online interactivo para una tienda de juguetes y decoración infantil, con productos, categorías, variantes y carrito; la compra se prepara en la web y la venta se cierra por WhatsApp.",
    problem:
      "Ordenar un catálogo amplio, simplificar la selección de productos y facilitar el cierre de cada pedido sin incorporar un sistema de pagos online.",
    solution:
      "Diseñamos y desarrollamos el catálogo con búsqueda, categorías, variantes, disponibilidad, carrito persistente y mensaje de pedido automático para WhatsApp, además de un panel para administrar productos, imágenes y configuración.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "Neon",
      "Cloudinary",
      "WhatsApp",
      "Vercel"
    ],
    image: "/images/projects/cosas-de-casa-deco.jpeg",
    accent: "#bc5d85",
    accentSoft: "rgba(188, 93, 133, 0.16)",
    liveUrl: "https://www.cosasdecasajugueteria.com.ar/",
    collaboration: lucaSaboredo
  },
  {
    slug: "xeneize-regaleria",
    title: "Xeneize Regalería",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "E-commerce",
    description:
      "E-commerce desarrollado para vender productos a todo el país, con catálogo administrable, variantes de producto, carrito de compra y pagos integrados con Mercado Pago.",
    problem:
      "Crear una tienda online que permita mostrar productos con variantes, gestionar disponibilidad y facilitar compras desde cualquier punto del país.",
    solution:
      "Desarrollamos la lógica de productos, variantes, stock, carrito, flujo de compra e integración de pagos con Mercado Pago, cuidando que la experiencia sea clara y responsive.",
    technologies: [
      "React",
      "Supabase",
      "Base de datos",
      "Variantes",
      "Carrito",
      "Mercado Pago",
      "E-commerce",
      "Administración"
    ],
    image: "/images/projects/xeneize-regaleria.png",
    accent: "#c03f78",
    accentSoft: "rgba(192, 63, 120, 0.14)",
    liveUrl: "https://www.xeneizeregaleria.com.ar/",
    collaboration: lucaSaboredo
  },
  {
    slug: "uruguai",
    title: "Uruguaí Yerba Mate",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "Sitio institucional + captación de distribuidores",
    description:
      "Sitio institucional para una marca entrerriana de yerba mate, creado para presentar su historia y variedades, comunicar novedades y generar consultas de distribuidores, comercios y cadenas.",
    problem:
      "Profesionalizar la presencia digital de la marca y convertir el interés comercial en consultas concretas desde un único sitio.",
    solution:
      "Desarrollamos una web responsive con rutas institucionales, novedades, landing de campaña para distribuidores, formularios validados con salida a WhatsApp, analítica y optimización SEO.",
    technologies: [
      "React",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Express",
      "Google Tag Manager",
      "WhatsApp",
      "SEO"
    ],
    image: "/images/projects/uruguai.jpeg",
    accent: "#8b6b2f",
    accentSoft: "rgba(139, 107, 47, 0.16)",
    liveUrl: "https://yerbamateuruguai.com/",
    collaboration: lucaSaboredo
  },
  {
    slug: "flor-de-postre",
    title: "Flor de Postre",
    category: "client",
    context: "commercial",
    team: "solo",
    type: "Catálogo web + pedidos por WhatsApp",
    description:
      "Sitio web para una pastelería local, pensado para mostrar productos, menú diario y postres por encargo, permitiendo armar pedidos y enviarlos directamente por WhatsApp.",
    problem:
      "Centralizar productos, fotos, información y pedidos en un solo lugar.",
    solution:
      "Desarrollo frontend, diseño responsive, carrito, integración con WhatsApp, estructura de productos administrable y conexión con herramientas simples de gestión.",
    technologies: [
      "React",
      "Vite",
      "Google Sheets",
      "Cloudinary",
      "Vercel",
      "WhatsApp"
    ],
    image: "/images/projects/flor-de-postre.png",
    accent: "#b95678",
    accentSoft: "rgba(185, 86, 120, 0.15)",
    liveUrl: "https://flordepostre.com.ar/"
  },
  {
    slug: "cofi-lab",
    title: "CoFi Lab Creativo",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "Sitio para laboratorio creativo",
    description:
      "Sitio para un laboratorio creativo de estrategia de marca y contenido para redes, pensado para mostrar sus servicios, sus clientes y su forma de trabajar con una identidad visual fuerte.",
    problem:
      "Transmitir la personalidad de la marca y presentar servicios, casos de clientes y testimonios de forma clara, llevando a las marcas interesadas a contar su idea.",
    solution:
      "Desarrollamos un sitio responsive con secciones de servicios, casos de clientes, testimonios, equipo y formulario de contacto, con imágenes optimizadas y metadatos para compartir en redes.",
    technologies: ["Next.js", "React", "Cloudinary", "Vercel", "SEO"],
    image: "/images/projects/cofi-lab.jpeg",
    accent: "#5d6fd8",
    accentSoft: "rgba(174, 191, 255, 0.28)",
    liveUrl: "https://www.cofilabcreativo.com/",
    collaboration: lucaSaboredo
  },
  {
    slug: "bpp-consultores",
    title: "BPP Consultores",
    category: "client",
    context: "commercial",
    team: "lufinha",
    type: "Sitio institucional para asesoría profesional",
    description:
      "Sitio para un estudio de asesoramiento contable, impositivo, laboral y financiero, pensado para presentar sus servicios y facilitar el contacto con empresas, profesionales y organizaciones.",
    problem:
      "Reunir una propuesta de servicios amplia en una presencia digital clara, que ayude a potenciales clientes a entender el enfoque del estudio.",
    solution:
      "Una experiencia responsive con presentación institucional, áreas de servicio, contenido sobre el equipo y accesos directos a contacto.",
    technologies: ["React", "Vite", "Diseño responsive"],
    image: "/images/projects/bpp-consultores.jpg",
    accent: "#665646",
    accentSoft: "rgba(102, 84, 70, 0.15)",
    liveUrl: "https://www.bppconsultores.com/",
    collaboration: lucaSaboredo
  },
  {
    slug: "azul-sanna",
    title: "Azul Sanna",
    category: "client",
    context: "commercial",
    team: "solo",
    type: "Sitio profesional",
    description:
      "Sitio web profesional para una Licenciada en Terapia Ocupacional, pensado para presentar su perfil, explicar qué es la Terapia Ocupacional, mostrar áreas de abordaje y facilitar el contacto y la solicitud de turnos por WhatsApp.",
    problem:
      "Centralizar la información profesional, explicar servicios de forma clara y generar un canal simple de contacto y reserva de turnos para pacientes y familias.",
    solution:
      "Diseño y desarrollo de una web clara, cálida y responsive, con secciones informativas, navegación simple, contenido profesional, accesos directos de contacto y solicitud de turnos por WhatsApp.",
    technologies: [
      "React",
      "Diseño responsive",
      "Vercel",
      "WhatsApp",
      "Reserva de turnos",
      "Terapia Ocupacional",
      "Web profesional",
      "Contacto directo",
      "Salud"
    ],
    image: "/images/projects/azul-sanna.png",
    accent: "#58758a",
    accentSoft: "rgba(88, 117, 138, 0.15)",
    liveUrl: "https://licmazulsanna.com/"
  }
];

export const featuredProjects = projects.filter((project) => project.category === "featured");
export const clientProjects = projects.filter((project) => project.category === "client");
