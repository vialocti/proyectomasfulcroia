/**
 * ============================================================
 *  MASFULCROIA — ARCHIVO DE CONTENIDO
 *  Editá este archivo para modificar todo el texto y datos
 *  de la landing sin tocar el diseño ni el HTML.
 * ============================================================
 */

const CONTENT = {

  // ── MARCA ──────────────────────────────────────────────────
  brand: {
    name: "MasFulcroIA",
    tagline: "Automatización e IA para empresas y profesionales",

    // ── LOGOS SVG inline ──────────────────────────────────────
    // Editá los SVG acá para cambiar el logo en toda la página.
    // logo_nav    → aparece en la barra de navegación
    // logo_footer → aparece en el pie de página

    logo_nav: `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="44" viewBox="0 0 340 72" role="img" aria-label="MasFulcroIA">
      <polygon points="36,58 16,58 26,38" fill="#6C3EFF" opacity="0.9"/>
      <polygon points="36,58 56,58 46,38" fill="#00E5C3" opacity="0.85"/>
      <rect x="8" y="32" width="56" height="5" rx="2.5" fill="#F0EEF8" opacity="0.9"/>
      <circle cx="36" cy="34.5" r="5" fill="#6C3EFF"/>
      <circle cx="36" cy="34.5" r="2.5" fill="#00E5C3"/>
      <rect x="10" y="20" width="12" height="12" rx="2" fill="#6C3EFF" opacity="0.7"/>
      <rect x="48" y="14" width="16" height="18" rx="2" fill="#00E5C3" opacity="0.85"/>
      <line x1="16" y1="20" x2="16" y2="33" stroke="#6C3EFF" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <line x1="56" y1="14" x2="56" y2="32" stroke="#00E5C3" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
      <text x="78" y="30" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="14" font-weight="300" letter-spacing="3" fill="#9896B0">MAS</text>
      <text x="76" y="56" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="34" font-weight="700" letter-spacing="-1" fill="#F0EEF8">Fulcro</text>
      <text x="232" y="56" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="34" font-weight="300" letter-spacing="1" fill="#00E5C3">IA</text>
    </svg>`,

    logo_footer: `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="33" viewBox="0 0 340 72" role="img" aria-label="MasFulcroIA">
      <polygon points="36,58 16,58 26,38" fill="#6C3EFF" opacity="0.9"/>
      <polygon points="36,58 56,58 46,38" fill="#00E5C3" opacity="0.85"/>
      <rect x="8" y="32" width="56" height="5" rx="2.5" fill="#F0EEF8" opacity="0.9"/>
      <circle cx="36" cy="34.5" r="5" fill="#6C3EFF"/>
      <circle cx="36" cy="34.5" r="2.5" fill="#00E5C3"/>
      <rect x="10" y="20" width="12" height="12" rx="2" fill="#6C3EFF" opacity="0.7"/>
      <rect x="48" y="14" width="16" height="18" rx="2" fill="#00E5C3" opacity="0.85"/>
      <line x1="16" y1="20" x2="16" y2="33" stroke="#6C3EFF" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <line x1="56" y1="14" x2="56" y2="32" stroke="#00E5C3" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
      <text x="78" y="30" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="14" font-weight="300" letter-spacing="3" fill="#9896B0">MAS</text>
      <text x="76" y="56" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="34" font-weight="700" letter-spacing="-1" fill="#F0EEF8">Fulcro</text>
      <text x="232" y="56" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-size="34" font-weight="300" letter-spacing="1" fill="#00E5C3">IA</text>
    </svg>`,
  },

  // ── NAV ────────────────────────────────────────────────────
  nav: {
    links: [
      { label: "Cursos",       href: "#servicios" },
      { label: "Servicios",    href: "#casos"     },
      { label: "Nosotros",     href: "#nosotros"  },
      { label: "Contacto",     href: "#contacto"  },
    ],
    cta: "Escribinos",
  },

  // ── HERO ───────────────────────────────────────────────────
  hero: {
    badge: "Formación y automatización con IA",
    headline: ["Aprendé IA,", "automatizá tu trabajo,", "transformá tu empresa."],
    // Las palabras con color especial se marcan entre *asteriscos*
    // La segunda línea se muestra en violeta, la tercera en cian
    subheading: "Cursos prácticos de IA y automatización con N8N, más soluciones a medida para empresas que quieren trabajar diferente.",
    cta_primary:   "Ver cursos",
    cta_secondary: "Hablar con el equipo →",
    stats: [
      { number: "IA",   label: "aplicada a procesos reales de negocio" },
      { number: "N8N",  label: "automatización sin código, desde cero" },
      { number: "3",    label: "modalidades: grabado, en vivo y presencial" },
    ],
  },

  // ── SERVICIOS ──────────────────────────────────────────────
  services: {
    label: "Lo que ofrecemos",
    title: "Cursos y servicios\npara equipos que quieren más",
    subtitle: "Desde formación práctica hasta implementación a medida — todo enfocado en resultados concretos.",
    items: [
      {
        group: "formacion",
        icon: "🧠",
        title: "Curso de IA aplicada",
        description: "Formación práctica en inteligencia artificial para profesionales y equipos. Desde los fundamentos hasta el uso de modelos de lenguaje en procesos reales de negocio. Modalidades: grabado, en vivo y presencial.",
        tag: "Formación",
      },
      {
        group: "formacion",
        icon: "⚙️",
        title: "Curso de automatización con N8N",
        description: "Aprendé a construir agentes y flujos de automatización sin código con N8N. Casos reales, ejercicios prácticos y soporte post-curso. Modalidades: grabado, en vivo y presencial.",
        tag: "N8N · Agentes",
      },
      {
        group: "servicios",
        icon: "🤖",
        title: "Agentes de IA personalizados",
        description: "Creamos agentes que razonan, deciden y actúan dentro de tus procesos internos: desde atención al cliente hasta gestión de datos.",
        tag: "IA generativa",
      },
      {
        group: "servicios",
        icon: "⚡",
        title: "Automatización de flujos",
        description: "Conectamos tus herramientas y eliminamos el trabajo manual repetitivo mediante pipelines inteligentes sin código ni fricciones.",
        tag: "Integración",
      },
      {
        group: "servicios",
        icon: "💬",
        title: "Asistentes y chatbots",
        description: "Asistentes conversacionales entrenados con el conocimiento de tu empresa, disponibles 24/7 en cualquier canal.",
        tag: "NLP",
      },
      {
        group: "servicios",
        icon: "🎯",
        title: "Consultoría de adopción",
        description: "Auditamos tu empresa, identificamos dónde la IA genera más impacto y trazamos una hoja de ruta clara para implementarla.",
        tag: "Estrategia",
      },
    ],
  },

  // ── CASOS DE USO ───────────────────────────────────────────
  usecases: {
    label: "¿Para quién es esto?",
    title: "Profesionales y equipos\nque quieren dar el salto",
    featured: {
      title: "Si usás Excel para todo y sentís que hay una forma mejor — este es el lugar",
      description: "Nuestros cursos están diseñados para personas sin experiencia técnica que quieren incorporar IA y automatización a su trabajo real, no a un caso de laboratorio.",
    },
    items: [
      {
        icon: "💼",
        title: "Profesionales independientes",
        description: "Consultores, freelancers y emprendedores que quieren multiplicar su capacidad de trabajo sin contratar más personas.",
      },
      {
        icon: "🏢",
        title: "Equipos de empresas medianas",
        description: "Áreas de operaciones, administración, ventas o marketing que tienen procesos repetitivos y quieren automatizarlos sin depender de IT.",
      },
      {
        icon: "🛒",
        title: "Dueños de pequeños negocios",
        description: "Personas que gestionan su propio negocio y quieren que la tecnología trabaje por ellos, sin necesidad de saber programar.",
      },
      {
        icon: "📊",
        title: "Profesionales de RR.HH., finanzas o legal",
        description: "Roles con mucha carga de documentos, reportes y comunicaciones — exactamente donde la IA genera más impacto inmediato.",
      },
    ],
  },

  // ── PRECIOS ────────────────────────────────────────────────
  // Sección desactivada — descomentar cuando estén definidos los precios
  // pricing: { ... },

  // ── SOBRE NOSOTROS ─────────────────────────────────────────
  about: {
    label: "Sobre nosotros",
    title: "Apasionados por la IA\ny lo que puede hacer",
    paragraphs: [
      "MasFulcroIA nace de la convicción de que la inteligencia artificial no es solo para grandes empresas o equipos técnicos. Cualquier profesional puede incorporarla y cambiar la forma en que trabaja.",
      "Somos un equipo con experiencia real en automatización e IA aplicada a negocios. Enseñamos lo que usamos y construimos lo que enseñamos.",
    ],
    values: [
      "Formación práctica, sin teoría vacía",
      "Casos reales desde el primer día",
      "Acompañamiento antes, durante y después",
      "Tecnología accesible para cualquier perfil",
    ],
  },

  // ── TESTIMONIOS ────────────────────────────────────────────
  // Sección desactivada — agregar cuando haya testimonios reales
  // testimonials: { ... },


  // ── CONTACTO ───────────────────────────────────────────────
  contact: {
    label: "Contacto",
    title: "¿Hablamos?",
    subtitle: "Contanos qué necesitás — un curso, una automatización, o simplemente una consulta. Te respondemos en menos de 24 horas.",
    fields: {
      name:    { label: "Nombre",          placeholder: "Tu nombre" },
      email:   { label: "Email",           placeholder: "tu@email.com" },
      company: { label: "Empresa o rubro", placeholder: "¿En qué trabajás?" },
      interest: {
        label: "¿Qué te interesa?",
        options: [
          "Curso de IA aplicada",
          "Curso de automatización con N8N",
          "Automatización para mi empresa",
          "Agente o chatbot con IA",
          "Consultoría de adopción",
          "Tengo una pregunta puntual",
        ],
      },
      message: { label: "Contanos más (opcional)", placeholder: "¿Qué querés lograr? ¿Qué proceso querés mejorar?" },
    },
    cta: "Enviar →",
    sending_message: "Enviando…",
    success_message: "✓ ¡Mensaje recibido! Te contactamos pronto.",
    error_message: "✗ Algo salió mal. Probá de nuevo en un momento.",
    webhook_url: "https://produccionautomatizacion.fce.uncu.edu.ar/webhook/contacto",
  },

  // ── FOOTER ─────────────────────────────────────────────────
  footer: {
    copy: "© 2026 MasFulcroIA. Automatización e IA para empresas y profesionales.",
  },

};
