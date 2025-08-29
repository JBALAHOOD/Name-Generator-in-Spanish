import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Search, Sparkles, Zap, Code, Rocket } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import NameCard from '../components/NameCard';
import FilterPanel from '../components/FilterPanel';
import SEO from '../components/SEO';
import { generateMockNames, debounce, getRandomItem } from '../utils/helpers';
import { EXAMPLE_KEYWORDS, FILTER_OPTIONS } from '../utils/constants';
import { getSEOConfig } from '../utils/seo';

const TechNames = () => {
  const location = useLocation();
  const [keywords, setKeywords] = useState('');
  const [generatedNames, setGeneratedNames] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [filters, setFilters] = useState({
    industry: 'tecnologia',
    style: '',
    length: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get SEO configuration for current page
  const seoConfig = getSEOConfig(location.pathname);

  // Debounced name generation
  const debouncedGenerate = debounce(async (searchKeywords, currentFilters) => {
    if (!searchKeywords.trim()) {
      setGeneratedNames([]);
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const names = generateMockNames(searchKeywords, { ...currentFilters, industry: 'tech' });
    setGeneratedNames(names);
    setIsGenerating(false);
  }, 800);

  const handleGenerateNames = () => {
    debouncedGenerate(keywords, filters);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (keywords.trim()) {
      debouncedGenerate(keywords, newFilters);
    }
  };

  const handleClearFilters = () => {
    const clearedFilters = { industry: 'tech', style: '', length: '' };
    setFilters(clearedFilters);
    if (keywords.trim()) {
      debouncedGenerate(keywords, clearedFilters);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGenerateNames();
    }
  };

  const getRandomKeyword = () => {
    const techKeywords = [
      'inteligencia artificial', 'desarrollo software', 'aplicación móvil', 'startup innovadora',
      'plataforma digital', 'tecnología blockchain', 'soluciones cloud', 'automatización',
      'big data', 'ciberseguridad', 'realidad virtual', 'internet de las cosas'
    ];
    const randomKeyword = getRandomItem(techKeywords);
    setKeywords(randomKeyword);
    debouncedGenerate(randomKeyword, filters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <SEO {...seoConfig} />
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-blue-100 rounded-2xl">
                <Cpu className="w-12 h-12 text-blue-600" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Nombres para
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Tecnología
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Crea nombres innovadores y futuristas para tu empresa de tecnología con inteligencia artificial.
              Desde startups hasta aplicaciones móviles.
            </p>

            {/* Search Input */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ej: inteligencia artificial, app móvil, startup..."
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button
                onClick={handleGenerateNames}
                disabled={isGenerating || !keywords.trim()}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generar Nombres
                  </>
                )}
              </button>
              
              <button
                onClick={getRandomKeyword}
                className="px-6 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-medium rounded-2xl hover:bg-white transition-all duration-300 border border-gray-200 hover:border-gray-300 flex items-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Idea Aleatoria
              </button>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-medium rounded-2xl hover:bg-white transition-all duration-300 border border-gray-200 hover:border-gray-300"
              >
                Filtros {showFilters ? '▲' : '▼'}
              </button>
            </div>

            {/* Tech Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Code className="w-6 h-6 text-blue-600" />
                <span className="text-gray-700 font-medium">Software</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Rocket className="w-6 h-6 text-purple-600" />
                <span className="text-gray-700 font-medium">Startups</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Cpu className="w-6 h-6 text-indigo-600" />
                <span className="text-gray-700 font-medium">IA & ML</span>
              </div>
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
              Nombres para Tecnología
              <span className="block text-lg font-normal text-gray-600 mt-2">
                {generatedNames.length} resultados para "{keywords}"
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
    </div>
  );
};

export default TechNames;