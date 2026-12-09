import type { ProjectStatusKind } from "@/data/projects";

// English presentation copy only. Project records and ordering stay in data/projects.ts.
export type ProjectTranslation = {
  title?: string;
  type: string;
  description: string;
  problem: string;
  solution: string;
  role?: string;
  architecture?: string;
  status?: { kind: ProjectStatusKind; label: string };
  highlight?: string;
  modules?: string[];
};

export const projectTranslations: Record<string, ProjectTranslation> = {
  dental: {
    title: "Dental Management System",
    type: "Clinical management software",
    description: "A private platform that brings patients, scheduling, clinical records, dental charting, treatments, quotes, and payments for a dental practice into one place, with role-based access for each team member.",
    problem: "Unify clinical and administrative information in a shared tool while giving each team member access appropriate to their role.",
    role: "Product design and full-stack development with Luca Saboredo at Lufinha Studio.",
    solution: "A modular system with FDI dental charting by tooth and surface (permanent and primary teeth), medical history, quotes generated from the treatment plan, payments linked to each patient, reports on appointments, production, and collections, and four permission-based roles: administrator, dentist, front desk, and assistant. Google Calendar is the source of truth for appointments and syncs by calendar or dental chair.",
    architecture: "React + TypeScript frontend (Vite) · Hono API on Cloudflare Workers · Neon PostgreSQL with Drizzle ORM · Google Calendar API integration · Cloudinary.",
    status: { kind: "private", label: "Private project for a dental practice" },
    highlight: "13 modules · 4 permission-based roles",
    modules: ["Patients", "Scheduling", "Google Calendar", "FDI dental chart", "Clinical records", "Quotes", "Payments", "Reports"]
  },
  enjambre: {
    type: "Drone coordination for emergencies",
    description: "A platform that brings real-time telemetry from multiple drones into a single view during emergencies, as the foundation for coordinating drone fleets. Artificial intelligence is part of the vision for later stages.",
    problem: "During a flood, wildfire, or building collapse, information gets scattered when several drones fly at once: each one has its own ground station, with no shared view and no record of what happened.",
    role: "Backend & Data team: infrastructure, database, and telemetry processing.",
    solution: "An 8-week first stage across 4 sprints: drones simulated with PX4 SITL and Gazebo, a Python gateway that normalizes MAVLink telemetry, a backend that validates, stores, and streams it in real time, and a dashboard with a map, status, alerts, and history. Contracts between teams are defined with JSON Schema and OpenAPI and validated with GitHub Actions.",
    architecture: "Simulated drones (PX4 SITL + Gazebo) → Python gateway with MAVSDK → REST API → validation, state, and history → WebSocket → dashboard.",
    status: { kind: "development", label: "In development · stage one" },
    highlight: "1st locally and 8th in Argentina · Latin American Innovation Rally 2026"
  },
  stugo: {
    type: "Mobile app for university students",
    description: "A mobile app that brings together what students in Concepción del Uruguay need: activities and events, shared rides, housing, and city services, with a search bar to ask STUGO.",
    problem: "The information students need day to day (what to do, how to get around, where to live, which services are nearby) is scattered across group chats, social media, and different websites.",
    role: "Product, UX/UI design, and development: home, explore, rides, housing, navigation, authentication, and database.",
    solution: "An Expo and React Native app with a city-based home screen, shortcuts to calendar, rides, and housing, sections to discover activities and find or share rides, bottom navigation, and a quick entry point for questions.",
    highlight: "3rd place · CiudadanIA Innovation Challenge 2026"
  },
  "news-popularity": {
    title: "News Popularity Prediction",
    type: "Machine learning & data analysis",
    description: "Can you predict which news articles will be shared the most? We analyzed 39,644 real articles with Python and compared 14 models against trivial baselines.",
    problem: "Define what makes an article popular, choose a metric that isn't misleading with imbalanced classes, and check whether a model actually beats a trivial rule.",
    role: "Data analysis, modeling, and presentation of results, with Joaquín González Calderón.",
    solution: "We audited the dataset, compared 14 models (logistic regression, decision tree, and Random Forest) across four experiments with a time-based split, and analyzed their errors. The best model narrowly beat the trivial rule, and we documented its limits.",
    architecture: "UCI dataset (61 columns) → audit and cleaning with pandas → time-based train/test split → logistic regression, decision tree, and Random Forest with scikit-learn → error analysis.",
    status: { kind: "completed", label: "Completed · Advanced Databases final project" },
    highlight: "F1 of 0.376 vs. 0.357 for the trivial baseline"
  },
  mayma: {
    type: "Full-stack e-commerce",
    description: "An online store with a catalog, size and color variants, checkout, shipping, online payments, and a flow to customize each set, plus its own admin panel.",
    problem: "Bring product sales, customization, payments, shipping, and daily store management into one platform.",
    role: "Full-stack development of the store and the admin panel, with Luca Saboredo.",
    solution: "We built the storefront and admin panel, with products and orders in a database, Mercado Pago and bank transfer checkout, shipping rates, coupons, notifications, and custom inquiries through WhatsApp.",
    architecture: "React + Vite with Zustand · serverless functions on Vercel · Neon PostgreSQL · Mercado Pago · Resend.",
    status: { kind: "live", label: "Live" }
  },
  "santa-dominga": {
    type: "Multilingual corporate website",
    description: "A three-language website for an Argentine organic rice producer, built to communicate its origins, production process, certifications, and international commercial offer.",
    problem: "Present an agricultural brand clearly, establish trust in product quality and traceability, and make it easy for buyers in different markets to get in touch.",
    solution: "We designed and developed a responsive experience in Spanish, English, and Portuguese, with product and process content, certifications, international market information, technical SEO, and commercial contact paths."
  },
  "cosas-de-casa-deco": {
    type: "Product catalogue & WhatsApp orders",
    description: "An interactive catalogue for a children's toys and décor store. Shoppers can browse variants and build a cart before completing their order through WhatsApp.",
    problem: "Organize a broad catalogue and simplify product selection and ordering without adding an online payment flow.",
    solution: "We built search, categories, variants, availability, a persistent cart, automatic WhatsApp order messages, and an admin panel for products, images, and settings."
  },
  "xeneize-regaleria": {
    type: "E-commerce",
    description: "An online store for nationwide sales, with an editable catalogue, product variants, cart, and Mercado Pago payments.",
    problem: "Show products and variants, manage availability, and make purchasing straightforward for customers across Argentina.",
    solution: "We developed product, variant, stock, cart, and checkout flows, integrated Mercado Pago, and kept the experience clear and responsive."
  },
  uruguai: {
    type: "Brand website & distributor acquisition",
    description: "A website for an Argentine yerba mate brand, presenting its story and products while creating a clear path for distributors, retailers, and chains to inquire.",
    problem: "Strengthen the brand's digital presence and turn commercial interest into concrete inquiries from a single website.",
    solution: "We built a responsive site with brand content, news, a distributor campaign page, validated forms connected to WhatsApp, analytics, and SEO improvements."
  },
  "flor-de-postre": {
    type: "Web catalogue & WhatsApp orders",
    description: "A website for a local bakery to showcase products, the daily menu, and custom desserts, with orders prepared online and sent through WhatsApp.",
    problem: "Bring products, photos, business information, and orders together in one place.",
    solution: "I developed the responsive frontend, cart, WhatsApp integration, manageable product structure, and connections to lightweight administration tools."
  },
  "cofi-lab": {
    type: "Creative studio website",
    description: "A website for a creative lab focused on brand strategy and social media content, built to showcase its services, clients, and way of working with a bold visual identity.",
    problem: "Convey the brand's personality and present services, client cases, and testimonials clearly, guiding interested brands to share their idea.",
    solution: "We built a responsive site with services, client cases, testimonials, team, and a contact form, with optimized images and social sharing metadata."
  },
  "bpp-consultores": {
    type: "Professional services website",
    description: "A website for an accounting and advisory practice, presenting its tax, labor, financial, and consulting services to companies, professionals, and organizations.",
    problem: "Bring a broad service offering into a clear digital presence that helps prospective clients understand the firm's approach.",
    solution: "A responsive experience with an introduction to the firm, service areas, team information, and direct contact paths."
  },
  "azul-sanna": {
    type: "Professional website",
    description: "A website for an occupational therapist, introducing her work, explaining the discipline and areas of care, and helping patients request appointments through WhatsApp.",
    problem: "Centralize professional information and offer patients and families a clear way to learn about services and request an appointment.",
    solution: "I designed and developed a warm, responsive website with informative sections, straightforward navigation, professional content, and direct contact and appointment links."
  }
};

const technologyTranslations: Record<string, string> = {
  "Sitio multilingüe": "Multilingual site",
  "Diseño responsive": "Responsive design",
  "Base de datos": "Database",
  "Variantes": "Product variants",
  "Carrito": "Cart",
  "Administración": "Administration",
  "Reserva de turnos": "Appointment booking",
  "Terapia Ocupacional": "Occupational therapy",
  "Web profesional": "Professional website",
  "Contacto directo": "Direct contact",
  "Salud": "Healthcare",
  "API REST": "REST API"
};

export function translateTechnology(technology: string) {
  return technologyTranslations[technology] ?? technology;
}
