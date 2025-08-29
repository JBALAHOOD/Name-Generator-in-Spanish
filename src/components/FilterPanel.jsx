import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { FILTER_OPTIONS } from '../utils/constants';

const FilterPanel = ({ filters, onFilterChange, onClearFilters }) => {
  const handleFilterChange = (type, value) => {
    onFilterChange({
      ...filters,
      [type]: filters[type] === value ? '' : value
    });
  };

  const hasActiveFilters = Object.values(filters).some(filter => filter !== '');

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl p-6 mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filtros Avanzados</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:text-red-600 transition-colors"
          >
            <X className="w-4 h-4" />
            Limpiar filtros
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Industry Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Industria
          </label>
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.industries.map((industry) => (
              <button
                key={industry}
                onClick={() => handleFilterChange('industry', industry)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filters.industry === industry
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {industry.charAt(0).toUpperCase() + industry.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Style Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Estilo
          </label>
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.styles.map((style) => (
              <button
                key={style}
                onClick={() => handleFilterChange('style', style)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filters.style === style
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Length Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Longitud
          </label>
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.lengths.map((length) => (
              <button
                key={length}
                onClick={() => handleFilterChange('length', length)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filters.length === length
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {length.charAt(0).toUpperCase() + length.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Filtros activos:</span>
            {Object.entries(filters).map(([key, value]) => {
              if (!value) return null;
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                >
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                  <button
                    onClick={() => handleFilterChange(key, '')}
                    className="hover:text-blue-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default FilterPanel;