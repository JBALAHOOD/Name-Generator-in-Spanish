import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Search, Sparkles, Utensils, Coffee, Wine } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import NameCard from '../components/NameCard';
import FilterPanel from '../components/FilterPanel';
import SEO from '../components/SEO';
import { generateMockNames, debounce, getRandomItem } from '../utils/helpers';
import { EXAMPLE_KEYWORDS, FILTER_OPTIONS } from '../utils/constants';
import { getSEOConfig } from '../utils/seo';

const RestaurantNames = () => {
  const location = useLocation();
  const [keywords, setKeywords] = useState('');
  const [generatedNames, setGeneratedNames] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    industry: 'restaurant',
    style: '',
    length: ''
  });

  // Get SEO configuration for current page
  const seoConfig = getSEOConfig(location.pathname);

  // Set page title and meta
  useEffect(() => {
    document.title = 'Generador de Nombres para Restaurantes | Nombres Únicos con IA';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Genera nombres creativos y únicos para tu restaurante con inteligencia artificial. Encuentra el nombre perfecto para tu negocio gastronómico.');
    }
  }, []);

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
    
    const names = generateMockNames(searchKeywords, { ...currentFilters, industry: 'restaurant' });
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
    const clearedFilters = { industry: 'restaurant', style: '', length: '' };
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
    const restaurantKeywords = [
      'comida italiana', 'cocina mediterránea', 'tapas españolas', 'sushi japonés',
      'parrilla argentina', 'cocina mexicana', 'bistro francés', 'pizzería artesanal',
      'mariscos frescos', 'cocina vegana', 'café gourmet', 'bar de vinos'
    ];
    const randomKeyword = getRandomItem(restaurantKeywords);
    setKeywords(randomKeyword);
    debouncedGenerate(randomKeyword, filters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <SEO {...seoConfig} />
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10" />
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-orange-100 rounded-2xl">
                <ChefHat className="w-12 h-12 text-orange-600" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Nombres para
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
                Restaurantes
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Crea nombres únicos y memorables para tu restaurante con inteligencia artificial.
              Desde bistros elegantes hasta food trucks creativos.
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
                  placeholder="Ej: cocina italiana, mariscos, café gourmet..."
                  className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button
                onClick={handleGenerateNames}
                disabled={isGenerating || !keywords.trim()}
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-2xl hover:from-orange-700 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl"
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
                <Utensils className="w-5 h-5" />
                Idea Aleatoria
              </button>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-medium rounded-2xl hover:bg-white transition-all duration-300 border border-gray-200 hover:border-gray-300"
              >
                Filtros {showFilters ? '▲' : '▼'}
              </button>
            </div>

            {/* Restaurant Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Coffee className="w-6 h-6 text-orange-600" />
                <span className="text-gray-700 font-medium">Cafeterías</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Utensils className="w-6 h-6 text-red-600" />
                <span className="text-gray-700 font-medium">Restaurantes</span>
              </div>
              <div className="flex items-center justify-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200">
                <Wine className="w-6 h-6 text-purple-600" />
                <span className="text-gray-700 font-medium">Bares</span>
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
              Nombres para Restaurantes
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

export default RestaurantNames;