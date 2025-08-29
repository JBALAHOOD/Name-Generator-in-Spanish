// Application constants and configuration

// Mock names data for demonstration
export const MOCK_NAMES = {
  restaurante: [
    { name: "La Mesa Dorada", style: "elegante", length: "medio", industry: "restaurante" },
    { name: "Sabor Casero", style: "tradicional", length: "corto", industry: "restaurante" },
    { name: "El Rincón del Chef", style: "moderno", length: "largo", industry: "restaurante" },
    { name: "Cocina Fusión", style: "creativo", length: "corto", industry: "restaurante" },
    { name: "Bistro Mediterráneo", style: "elegante", length: "medio", industry: "restaurante" },
    { name: "Casa del Buen Gusto", style: "tradicional", length: "largo", industry: "restaurante" },
    { name: "Parrilla Argentina", style: "auténtico", length: "medio", industry: "restaurante" },
    { name: "Mariscos del Puerto", style: "fresco", length: "medio", industry: "restaurante" }
  ],
  moda: [
    { name: "Estilo Único", style: "moderno", length: "corto", industry: "moda" },
    { name: "Boutique Elegancia", style: "elegante", length: "medio", industry: "moda" },
    { name: "Moda Urbana Plus", style: "creativo", length: "medio", industry: "moda" },
    { name: "Tendencias Actuales", style: "moderno", length: "medio", industry: "moda" },
    { name: "Closet Premium", style: "elegante", length: "corto", industry: "moda" },
    { name: "Vestidos de Ensueño", style: "romántico", length: "medio", industry: "moda" },
    { name: "Ropa Artesanal", style: "auténtico", length: "corto", industry: "moda" },
    { name: "Moda Sostenible", style: "natural", length: "corto", industry: "moda" }
  ],
  tecnologia: [
    { name: "Soluciones Digitales", style: "moderno", length: "medio", industry: "tecnologia" },
    { name: "InnovaTech España", style: "creativo", length: "medio", industry: "tecnologia" },
    { name: "Sistemas Avanzados", style: "profesional", length: "medio", industry: "tecnologia" },
    { name: "Código Maestro", style: "creativo", length: "corto", industry: "tecnologia" },
    { name: "Tecnología del Futuro", style: "moderno", length: "largo", industry: "tecnologia" },
    { name: "Desarrollo Web Pro", style: "profesional", length: "medio", industry: "tecnologia" },
    { name: "Apps Inteligentes", style: "innovador", length: "corto", industry: "tecnologia" },
    { name: "Consultoría IT", style: "profesional", length: "corto", industry: "tecnologia" }
  ],
  servicios: [
    { name: "Servicios Integrales", style: "profesional", length: "medio", industry: "servicios" },
    { name: "Consultoría Experta", style: "elegante", length: "medio", industry: "servicios" },
    { name: "Soluciones Rápidas", style: "moderno", length: "medio", industry: "servicios" },
    { name: "Apoyo Total", style: "tradicional", length: "corto", industry: "servicios" },
    { name: "Gestión Profesional", style: "profesional", length: "medio", industry: "servicios" },
    { name: "Asesoría Personalizada", style: "cercano", length: "medio", industry: "servicios" },
    { name: "Mantenimiento Express", style: "eficiente", length: "medio", industry: "servicios" },
    { name: "Limpieza Premium", style: "calidad", length: "corto", industry: "servicios" }
  ]
};

// Filter options
export const INDUSTRIES = [
  { value: "tecnologia", label: "Tecnología" },
  { value: "comida", label: "Comida y Restaurantes" },
  { value: "moda", label: "Moda y Ropa" },
  { value: "servicios", label: "Servicios" },
  { value: "salud", label: "Salud y Bienestar" },
  { value: "educacion", label: "Educación" },
  { value: "construccion", label: "Construcción" },
  { value: "otros", label: "Otros" }
];

export const STYLES = [
  { value: "moderno", label: "Moderno" },
  { value: "clasico", label: "Clásico" },
  { value: "divertido", label: "Divertido" },
  { value: "elegante", label: "Elegante" },
  { value: "creativo", label: "Creativo" }
];

export const LENGTHS = [
  { value: "corto", label: "Corto (1-2 palabras)" },
  { value: "medio", label: "Medio (2-3 palabras)" },
  { value: "largo", label: "Largo (3+ palabras)" }
];

// Navigation pages
export const NAVIGATION_PAGES = [
  {
    title: "Restaurantes",
    path: "/nombres-restaurantes",
    icon: "Utensils"
  },
  {
    title: "Ropa y Moda",
    path: "/nombres-moda",
    icon: "Shirt"
  },
  {
    title: "Tecnología",
    path: "/nombres-tecnologia",
    icon: "Building2"
  },
  {
    title: "Servicios",
    path: "/nombres-servicios",
    icon: "Wrench"
  }
];

// Example keywords for inspiration
export const EXAMPLE_KEYWORDS = [
  "tecnología", "café", "moda", "servicios", "fitness", "educación",
  "restaurante", "tienda", "consultoría", "salud", "belleza", "construcción"
];

// Combined filter options for easy access
export const FILTER_OPTIONS = {
  industries: INDUSTRIES,
  styles: STYLES,
  lengths: LENGTHS
};