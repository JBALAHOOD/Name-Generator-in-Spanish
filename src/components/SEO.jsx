import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'Generador de Nombres de Empresas en Español',
  description = 'Genera nombres únicos y creativos para tu negocio en español. Generador gratuito de nombres para empresas, restaurantes, tiendas de moda, tecnología y servicios.',
  keywords = 'generador de nombres, nombres de empresas, nombres comerciales, generador nombres español, nombres creativos, nombres únicos, branding, marketing',
  image = '/og-image.jpg',
  url = 'https://generador-nombres-espanol.com',
  type = 'website',
  author = 'Generador de Nombres España',
  canonical,
  noindex = false,
  structuredData
}) => {
  const fullTitle = title.includes('Generador') ? title : `${title} | Generador de Nombres`;
  const fullUrl = canonical || `${url}${typeof window !== 'undefined' ? window.location.pathname : ''}`;

  return (
    <Helmet>
      {/* Título principal */}
      <title>{fullTitle}</title>
      
      {/* Meta tags básicos */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="Generador de Nombres" />
      <meta property="og:locale" content="es_ES" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Idioma */}
      <html lang="es" />
      
      {/* Viewport y responsive */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Datos estructurados JSON-LD */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
      
      {/* Preconnect para mejorar rendimiento */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </Helmet>
  );
};

export default SEO;