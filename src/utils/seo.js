// Utilidades SEO para el generador de nombres

// Datos estructurados base para la organización
export const getOrganizationStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Generador de Nombres de Empresas",
  "url": "https://generador-nombres-espanol.com",
  "logo": "https://generador-nombres-espanol.com/logo.png",
  "description": "Generador gratuito de nombres creativos para empresas y negocios en español",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "ES"
  },
  "sameAs": [
    "https://twitter.com/generadornombres",
    "https://facebook.com/generadornombres"
  ]
});

// Datos estructurados para la aplicación web
export const getWebApplicationStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Generador de Nombres de Empresas",
  "url": "https://generador-nombres-espanol.com",
  "description": "Herramienta gratuita para generar nombres únicos y creativos para empresas, restaurantes, tiendas y servicios en español",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "EUR"
  },
  "featureList": [
    "Generación de nombres por industria",
    "Filtros por estilo y longitud",
    "Nombres para restaurantes",
    "Nombres para moda y ropa",
    "Nombres para tecnología",
    "Nombres para servicios"
  ]
});

// Configuraciones SEO por página
export const seoConfigs = {
  home: {
    title: "Generador de Nombres de Empresas Gratis en Español | Nombres Creativos",
    description: "🚀 Genera nombres únicos para tu empresa GRATIS. +1000 combinaciones creativas para restaurantes, moda, tecnología y servicios. ¡Pruébalo ahora!",
    keywords: "generador nombres empresas, nombres comerciales gratis, generador nombres español, nombres creativos negocios, branding empresas, nombres únicos startups",
    structuredData: [
      getOrganizationStructuredData(),
      getWebApplicationStructuredData()
    ]
  },
  
  restaurantes: {
    title: "Generador de Nombres para Restaurantes | +500 Ideas Creativas Gratis",
    description: "🍽️ Encuentra el nombre perfecto para tu restaurante. Generador gratuito con ideas creativas para bares, cafeterías, pizzerías y más. ¡Inspírate ya!",
    keywords: "nombres restaurantes, generador nombres bares, nombres cafeterías, nombres pizzerías, branding gastronómico, nombres creativos comida",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Generador de Nombres para Restaurantes",
        "description": "Herramienta especializada para generar nombres creativos para restaurantes, bares y negocios gastronómicos",
        "mainEntity": {
          "@type": "SoftwareApplication",
          "name": "Generador de Nombres para Restaurantes",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web Browser"
        }
      }
    ]
  },
  
  moda: {
    title: "Nombres para Tiendas de Ropa y Moda | Generador Gratuito de Ideas",
    description: "👗 Crea nombres únicos para tu tienda de ropa. Generador especializado en moda, boutiques, accesorios y marcas de vestir. ¡Encuentra tu estilo!",
    keywords: "nombres tiendas ropa, generador nombres moda, nombres boutiques, marcas ropa, branding moda, nombres creativos vestir",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Generador de Nombres para Moda y Ropa",
        "description": "Generador especializado en nombres para tiendas de ropa, boutiques y marcas de moda"
      }
    ]
  },
  
  tecnologia: {
    title: "Nombres para Empresas de Tecnología | Generador IT y Startups Tech",
    description: "💻 Genera nombres innovadores para tu startup tech. Ideas creativas para empresas de software, apps, desarrollo web y tecnología. ¡Destaca en el mercado!",
    keywords: "nombres empresas tecnología, generador nombres startups, nombres software, empresas IT, branding tecnológico, nombres apps",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Generador de Nombres para Tecnología",
        "description": "Herramienta para generar nombres innovadores para empresas de tecnología y startups"
      }
    ]
  },
  
  servicios: {
    title: "Nombres para Empresas de Servicios | Generador Profesional Gratis",
    description: "🔧 Encuentra nombres profesionales para tu empresa de servicios. Consultoría, limpieza, mantenimiento, asesoría y más. ¡Transmite confianza!",
    keywords: "nombres empresas servicios, generador nombres consultoría, nombres profesionales, empresas mantenimiento, branding servicios",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Generador de Nombres para Servicios",
        "description": "Generador especializado en nombres para empresas de servicios profesionales"
      }
    ]
  }
};

// Función para obtener configuración SEO por ruta
export const getSEOConfig = (pathname) => {
  const route = pathname.replace('/', '') || 'home';
  
  // Mapear rutas a configuraciones
  const routeMap = {
    '': 'home',
    'generator': 'home',
    'nombres-restaurantes': 'restaurantes',
    'nombres-moda': 'moda',
    'nombres-tecnologia': 'tecnologia',
    'nombres-servicios': 'servicios'
  };
  
  const configKey = routeMap[route] || 'home';
  return seoConfigs[configKey] || seoConfigs.home;
};

// Generar breadcrumbs estructurados
export const getBreadcrumbStructuredData = (breadcrumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": crumb.name,
    "item": crumb.url
  }))
});

// Meta tags para redes sociales específicas
export const getSocialMetaTags = (config) => ({
  // Facebook específico
  'og:image:width': '1200',
  'og:image:height': '630',
  'og:image:alt': config.title,
  
  // Twitter específico
  'twitter:creator': '@generadornombres',
  'twitter:site': '@generadornombres',
  
  // WhatsApp
  'og:image:type': 'image/jpeg'
});