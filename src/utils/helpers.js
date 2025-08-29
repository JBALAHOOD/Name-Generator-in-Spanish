// Utility helper functions

/**
 * Generate realistic Spanish names based on keywords and filters
 * Creates authentic Spanish business names with proper grammar and structure
 */
export const generateMockNames = (keywords, filters = {}) => {
  const spanishPrefixes = [
    "La", "El", "Los", "Las", "Casa", "Grupo", "Centro", "Taller", "Estudio", "Mundo",
    "Rincón", "Espacio", "Villa", "Finca", "Hacienda", "Bodega", "Almacén", "Mercado"
  ];
  
  const spanishSuffixes = [
    "& Asociados", "y Compañía", "Hermanos", "e Hijos", "Profesional", "Integral",
    "Especializado", "Avanzado", "Moderno", "Tradicional", "Artesanal", "Gourmet",
    "Premium", "Exclusivo", "Selecto", "de Calidad", "Auténtico", "Original"
  ];
  
  const spanishAdjectives = [
    "Dorado", "Plateado", "Real", "Imperial", "Noble", "Fino", "Selecto", "Supremo",
    "Exquisito", "Delicioso", "Fresco", "Natural", "Puro", "Artesano", "Maestro",
    "Único", "Especial", "Perfecto", "Ideal", "Mágico", "Divino", "Celestial"
  ];

  const spanishNouns = [
    "Sol", "Luna", "Estrella", "Oro", "Plata", "Cristal", "Perla", "Diamante",
    "Rosa", "Jardín", "Fuente", "Palacio", "Torre", "Puente", "Camino", "Sendero",
    "Horizonte", "Aurora", "Brisa", "Oasis", "Paraíso", "Tesoro", "Fortuna", "Destino"
  ];

  const names = new Set(); // Use Set to avoid duplicates
  const keywordBase = keywords.toLowerCase().trim();
  const capitalizedKeyword = keywordBase.charAt(0).toUpperCase() + keywordBase.slice(1);
  
  const style = filters.style || getRandomItem(["moderno", "clasico", "divertido", "elegante", "creativo"]);
  const length = filters.length || getRandomItem(["corto", "medio", "largo"]);
  
  // Generate names until we have 25 unique ones
  while (names.size < 25) {
    let name = "";
    const randomType = Math.floor(Math.random() * 8);
    
    switch (randomType) {
      case 0: // Prefix + Keyword
        name = `${getRandomItem(spanishPrefixes)} ${capitalizedKeyword}`;
        break;
      case 1: // Keyword + Suffix
        name = `${capitalizedKeyword} ${getRandomItem(spanishSuffixes)}`;
        break;
      case 2: // Adjective + Keyword
        name = `${getRandomItem(spanishAdjectives)} ${capitalizedKeyword}`;
        break;
      case 3: // Keyword + Adjective
        name = `${capitalizedKeyword} ${getRandomItem(spanishAdjectives)}`;
        break;
      case 4: // Prefix + Adjective + Keyword
        name = `${getRandomItem(spanishPrefixes)} ${getRandomItem(spanishAdjectives)} ${capitalizedKeyword}`;
        break;
      case 5: // Keyword + de + Noun
        name = `${capitalizedKeyword} del ${getRandomItem(spanishNouns)}`;
        break;
      case 6: // Noun + Keyword
        name = `${getRandomItem(spanishNouns)} ${capitalizedKeyword}`;
        break;
      case 7: // Complex combination
        if (Math.random() > 0.5) {
          name = `${getRandomItem(spanishPrefixes)} ${capitalizedKeyword} ${getRandomItem(spanishAdjectives)}`;
        } else {
          name = `${capitalizedKeyword} y ${getRandomItem(spanishNouns)}`;
        }
        break;
    }
    
    // Apply length filter
    const wordCount = name.split(' ').length;
    if (length === "corto" && wordCount <= 2) {
      names.add(name.trim());
    } else if (length === "medio" && wordCount >= 2 && wordCount <= 3) {
      names.add(name.trim());
    } else if (length === "largo" && wordCount >= 3) {
      names.add(name.trim());
    } else if (!length) {
      names.add(name.trim());
    }
  }
  
  return Array.from(names).map(name => ({
    name,
    style,
    length,
    industry: filters.industry || "otros"
  }));
};

/**
 * Get a random item from an array
 */
export const getRandomItem = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Copy text to clipboard with fallback
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for browsers that don't support clipboard API
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textArea);
    return success;
  }
};

/**
 * Filter names based on criteria
 */
export const filterNames = (names, filters) => {
  return names.filter(nameData => {
    if (filters.style && nameData.style !== filters.style) return false;
    if (filters.length && nameData.length !== filters.length) return false;
    if (filters.industry && nameData.industry !== filters.industry) return false;
    return true;
  });
};

/**
 * Debounce function for search input
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Format page title for SEO
 */
export const formatPageTitle = (title, suffix = "Generador de Nombres de Empresas") => {
  return `${title} | ${suffix}`;
};

/**
 * Validate keywords input
 */
export const validateKeywords = (keywords) => {
  const trimmed = keywords.trim();
  if (!trimmed) return { valid: false, message: "Por favor ingresa algunas palabras clave" };
  if (trimmed.length < 2) return { valid: false, message: "Las palabras clave deben tener al menos 2 caracteres" };
  if (trimmed.length > 100) return { valid: false, message: "Las palabras clave no pueden exceder 100 caracteres" };
  return { valid: true, message: "" };
};