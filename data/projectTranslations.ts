// English presentation copy only. Project records and ordering stay in data/projects.ts.
export const projectTranslations: Record<string, {
  type: string;
  description: string;
  problem: string;
  solution: string;
}> = {
  "Santa Dominga": {
    type: "Multilingual corporate website",
    description: "A three-language website for an Argentine organic rice producer, built to communicate its origins, production process, certifications, and international commercial offer.",
    problem: "Present an agricultural brand clearly, establish trust in product quality and traceability, and make it easy for buyers in different markets to get in touch.",
    solution: "We designed and developed a responsive experience in Spanish, English, and Portuguese, with product and process content, certifications, international market information, technical SEO, and commercial contact paths."
  },
  "Mayma Bikinis": {
    type: "E-commerce",
    description: "An online swimwear store with product variants, cart, checkout, shipping calculations, online payments, and a custom bikini experience.",
    problem: "Bring product sales, customization, payments, shipping, and daily store management into one platform.",
    solution: "We built the storefront and admin panel, with products and orders in a database, Mercado Pago and bank transfer checkout, shipping rates, coupons, notifications, and custom inquiries through WhatsApp."
  },
  "Sistema Odontológico Completo": {
    type: "Dental practice management system",
    description: "A private system that brings patients, appointments, clinical records, dental charts, treatments, estimates, payments, and daily practice operations together.",
    problem: "Unify clinical and administrative information in a shared tool while giving each team member access appropriate to their role.",
    solution: "We designed and developed modular patient records, an FDI dental chart, clinical history, a Google Calendar-connected schedule, treatments, estimates, payments, reports, and role and practice management."
  },
  "Uruguaí Yerba Mate": {
    type: "Brand website & distributor acquisition",
    description: "A website for an Argentine yerba mate brand, presenting its story and products while creating a clear path for distributors, retailers, and chains to inquire.",
    problem: "Strengthen the brand's digital presence and turn commercial interest into concrete inquiries from a single website.",
    solution: "We built a responsive site with brand content, news, a distributor campaign page, validated forms connected to WhatsApp, analytics, and SEO improvements."
  },
  "CoFi Lab Creativo": {
    type: "Creative studio website",
    description: "A website for a creative lab focused on brand strategy and social media content, built to showcase its services, clients, and way of working with a bold visual identity.",
    problem: "Convey the brand's personality and present services, client cases, and testimonials clearly, guiding interested brands to share their idea.",
    solution: "We built a responsive site with services, client cases, testimonials, team, and a contact form, with optimized images and social sharing metadata."
  },
  "BPP Consultores": {
    type: "Professional services website",
    description: "A website for an accounting and advisory practice, presenting its tax, labor, financial, and consulting services to companies, professionals, and organizations.",
    problem: "Bring a broad service offering into a clear digital presence that helps prospective clients understand the firm's approach.",
    solution: "A responsive experience with an introduction to the firm, service areas, team information, and direct contact paths."
  },
  "Cosas de Casa Deco": {
    type: "Product catalogue & WhatsApp orders",
    description: "An interactive catalogue for a children's toys and décor store. Shoppers can browse variants and build a cart before completing their order through WhatsApp.",
    problem: "Organize a broad catalogue and simplify product selection and ordering without adding an online payment flow.",
    solution: "We built search, categories, variants, availability, a persistent cart, automatic WhatsApp order messages, and an admin panel for products, images, and settings."
  },
  "Xeneize Regalería": {
    type: "E-commerce",
    description: "An online store for nationwide sales, with an editable catalogue, product variants, cart, and Mercado Pago payments.",
    problem: "Show products and variants, manage availability, and make purchasing straightforward for customers across Argentina.",
    solution: "We developed product, variant, stock, cart, and checkout flows, integrated Mercado Pago, and kept the experience clear and responsive."
  },
  "Flor de Postre": {
    type: "Web catalogue & WhatsApp orders",
    description: "A website for a local bakery to showcase products, the daily menu, and custom desserts, with orders prepared online and sent through WhatsApp.",
    problem: "Bring products, photos, business information, and orders together in one place.",
    solution: "I developed the responsive frontend, cart, WhatsApp integration, manageable product structure, and connections to lightweight administration tools."
  },
  "Popularidad de Noticias": {
    type: "Data analysis + Machine Learning",
    description: "Final project for Advanced Databases: we analyzed 39,644 real news articles with Python to see whether we could predict which ones would be shared the most, and shared it as a LinkedIn carousel.",
    problem: "Define what makes an article popular, choose a metric that isn't misleading with imbalanced classes, and check whether a model actually beats a trivial rule.",
    solution: "We audited the dataset, compared 14 models (logistic regression, decision tree, and Random Forest) across four experiments with a time-based split, and analyzed their errors. The best model narrowly beat the trivial rule, and we documented its limits."
  },
  "Azul Sanna": {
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
  "Salud": "Healthcare"
};

export function translateTechnology(technology: string) {
  return technologyTranslations[technology] ?? technology;
}
