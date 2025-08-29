import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search, Wand2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import NameCard from '../components/NameCard';
import FilterPanel from '../components/FilterPanel';
import SEO from '../components/SEO';
import { generateMockNames, debounce, formatPageTitle } from '../utils/helpers';
import { EXAMPLE_KEYWORDS } from '../utils/constants';
import { getSEOConfig } from '../utils/seo';

const Generator = () => {
  const location = useLocation();
  const [keywords, setKeywords] = useState('');
  const [generatedNames, setGeneratedNames] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [filters, setFilters] = useState({
    industry: '',
    style: '',
    length: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get SEO configuration for current page
  const seoConfig = getSEOConfig(location.pathname);

  // Debounced name generation
  const debouncedGenerate = debounce(async (searchKeywords, currentFilters) => {
    if (!searchKeywords.trim()) return;
    
    setIsGenerating(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const names = generateMockNames(searchKeywords, currentFilters);
      setGeneratedNames(names);
    } catch (error) {
      console.error('Error generating names:', error);
      setGeneratedNames([]);
    } finally {
      setIsGenerating(false);
    }
  }, 800);

  const handleGenerateNames = () => {
    if (keywords.trim()) {
      debouncedGenerate(keywords, filters);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGenerateNames();
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (keywords.trim() && generatedNames.length > 0) {
      debouncedGenerate(keywords, newFilters);
    }
  };

  const handleClearFilters = () => {
    setFilters({ industry: '', style: '', length: '' });
    if (keywords.trim() && generatedNames.length > 0) {
      debouncedGenerate(keywords, { industry: '', style: '', length: '' });
    }
  };

  const getRandomKeyword = () => {
    const randomKeyword = EXAMPLE_KEYWORDS[Math.floor(Math.random() * EXAMPLE_KEYWORDS.length)];
    setKeywords(randomKeyword);
    debouncedGenerate(randomKeyword, filters);
  };

  return (
    <>
      <SEO
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        structuredData={seoConfig.structuredData}
        canonical={`https://generador-nombres-espanol.com${location.pathname}`}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-12 h-12 text-blue-600 mr-3" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Generador de Nombres para Empresas con IA
              </h1>
            </div>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Crea nombres únicos y memorables para tu negocio con nuestro generador inteligente.
              Utiliza palabras clave y filtros para obtener resultados personalizados.
            </p>
          </motion.div>

          {/* Main Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe palabras clave para tu negocio (ej: café, tecnología, moda)..."
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 bg-white/80 backdrop-blur-sm"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <button
                onClick={handleGenerateNames}
                disabled={!keywords.trim() || isGenerating}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Generando...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Generar Nombres
                  </>
                )}
              </button>
              
              <button
                onClick={getRandomKeyword}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
              >
                Ejemplo Aleatorio
              </button>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-6 py-3 border-2 rounded-xl font-semibold transition-all duration-200 ${
                  showFilters
                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                Filtros
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Panel */}
      {showFilters && (
        <div className="max-w-6xl mx-auto px-4">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>
      )}

      {/* Results Section */}
      {generatedNames.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Nombres Creativos para tu Negocio
              <span className="block text-lg font-normal text-gray-600 mt-2">
                {generatedNames.length} nombres únicos generados para "{keywords}"
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedNames.map((nameData, index) => (
                <NameCard
                  key={`${nameData.name}-${index}`}
                  name={nameData.name}
                  style={nameData.style}
                  length={nameData.length}
                  industry={nameData.industry}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Empty State */}
      {!isGenerating && generatedNames.length === 0 && keywords.trim() && (
        <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No se encontraron resultados
            </h3>
            <p className="text-gray-600">
              Intenta con diferentes palabras clave o ajusta los filtros.
            </p>
          </motion.div>
        </section>
      )}

      {/* SEO Content Section */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Cómo Generar Nombres Únicos para tu Empresa?
              </h3>
              <p className="text-gray-600 mb-4">
                Nuestro generador de nombres utiliza inteligencia artificial para crear nombres creativos y memorables. 
                Simplemente ingresa palabras clave relacionadas con tu negocio y obtén sugerencias personalizadas.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Nombres para restaurantes y cafeterías</li>
                <li>• Marcas de moda y boutiques</li>
                <li>• Empresas de tecnología y startups</li>
                <li>• Negocios de servicios profesionales</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Consejos para Elegir el Nombre Perfecto
              </h3>
              <p className="text-gray-600 mb-4">
                Un buen nombre de empresa debe ser memorable, fácil de pronunciar y reflejar la personalidad de tu marca.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Mantén el nombre corto y simple</li>
                <li>• Asegúrate de que sea fácil de recordar</li>
                <li>• Verifica la disponibilidad del dominio</li>
                <li>• Considera el significado en otros idiomas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default Generator;