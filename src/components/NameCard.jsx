import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { copyToClipboard } from '../utils/helpers';

const NameCard = ({ name, style, length, industry, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(name);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStyleColor = (style) => {
    const colors = {
      moderno: 'bg-blue-50 text-blue-700 border-blue-200',
      clasico: 'bg-amber-50 text-amber-700 border-amber-200',
      divertido: 'bg-pink-50 text-pink-700 border-pink-200',
      elegante: 'bg-purple-50 text-purple-700 border-purple-200',
      creativo: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return colors[style] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const getLengthColor = (length) => {
    const colors = {
      corto: 'bg-green-50 text-green-700 border-green-200',
      medio: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      largo: 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[length] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {name}
        </h3>
        <button
          onClick={handleCopy}
          className="p-2 rounded-lg bg-gray-50 hover:bg-blue-50 text-gray-600 hover:text-blue-600 transition-all duration-200 flex-shrink-0 ml-3"
          title="Copiar nombre"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-600" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {style && (
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStyleColor(style)}`}>
            {style.charAt(0).toUpperCase() + style.slice(1)}
          </span>
        )}
        {length && (
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getLengthColor(length)}`}>
            {length.charAt(0).toUpperCase() + length.slice(1)}
          </span>
        )}
        {industry && (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200">
            {industry.charAt(0).toUpperCase() + industry.slice(1)}
          </span>
        )}
      </div>
      
      {copied && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="mt-3 text-xs text-green-600 font-medium"
        >
          ¡Copiado al portapapeles!
        </motion.div>
      )}
    </motion.div>
  );
};

export default NameCard;