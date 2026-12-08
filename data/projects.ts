export type Project = {
  title: string;
  type: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  image: string;
  accent: string;
  accentSoft: string;
  liveUrl?: string;
  caseUrl?: string;
  collaboration?: {
    name: string;
    url: string;
  };
  teamProject?: boolean;
};

export const projects: Project[] = [
  {
    title: "Santa Dominga",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Mayma Bikinis",
    type: "E-commerce",
    description:
      "Tienda online de bikinis con catálogo, variantes por talle y color, carrito, checkout, cálculo de envío, pagos online y una experiencia especial para personalizar cada conjunto.",
    problem:
      "Integrar en una sola plataforma la venta de productos con variantes, los pedidos personalizados, los medios de pago, los envíos y la gestión diaria del negocio.",
    solution:
      "Desarrollamos la tienda y su panel administrativo, con productos y pedidos en base de datos, checkout con Mercado Pago y transferencia, tarifas de envío, cupones, notificaciones y consultas personalizadas por WhatsApp.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Neon",
      "Vercel Functions",
      "Mercado Pago",
      "Resend"
    ],
    image: "/images/projects/mayma.jpeg",
    accent: "#c76568",
    accentSoft: "rgba(199, 101, 104, 0.16)",
    liveUrl: "https://www.maymabikinis.com.ar/",
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Sistema Odontológico Completo",
    type: "Sistema de gestión odontológica",
    description:
      "Sistema privado para centralizar pacientes, turnos, historia clínica, odontograma, tratamientos, presupuestos, pagos y la gestión diaria de un consultorio odontológico.",
    problem:
      "Reunir la información clínica y administrativa en una herramienta compartida, con acceso definido según el rol de cada integrante del equipo.",
    solution:
      "Diseñamos y desarrollamos un sistema modular con fichas de pacientes, odontograma FDI, historia clínica, agenda sincronizada con Google Calendar, tratamientos, presupuestos, pagos, reportes y gestión de roles y consultorios.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Hono",
      "Cloudflare Workers",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Google Calendar API",
      "Cloudinary"
    ],
    image: "/images/projects/sistema-odontologico-completo.webp",
    accent: "#087e79",
    accentSoft: "rgba(8, 126, 121, 0.15)",
    caseUrl: "https://www.lufinhastudio.dev/work/sistema-odontologico-completo",
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Uruguaí Yerba Mate",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "CoFi Lab Creativo",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "BPP Consultores",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Cosas de Casa Deco",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Xeneize Regalería",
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
    collaboration: {
      name: "Luca Saboredo",
      url: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
    }
  },
  {
    title: "Flor de Postre",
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
    title: "Popularidad de Noticias",
    type: "Análisis de datos + Machine Learning",
    description:
      "Trabajo final de Bases de Datos Avanzadas: analizamos 39.644 noticias reales con Python para ver si se puede anticipar cuáles se van a compartir más, y lo contamos en un carrusel de LinkedIn.",
    problem:
      "Definir qué es una noticia popular, elegir una métrica que no engañe con clases desbalanceadas y comprobar si un modelo realmente le gana a una regla trivial.",
    solution:
      "Auditamos el dataset, comparamos 14 modelos (regresión logística, árbol y Random Forest) en cuatro experimentos con división temporal y analizamos sus errores. El mejor modelo superó por poco a la regla trivial, y documentamos sus límites.",
    technologies: ["Python", "pandas", "scikit-learn", "matplotlib", "Google Colab", "Machine Learning"],
    image: "/images/projects/popularidad-noticias.jpg",
    accent: "#d4472b",
    accentSoft: "rgba(212, 71, 43, 0.14)",
    caseUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7531394367610052608/",
    teamProject: true
  },
  {
    title: "Azul Sanna",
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
