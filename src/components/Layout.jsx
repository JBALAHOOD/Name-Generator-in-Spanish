import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Building2, Utensils, Shirt, Wrench, Menu, X } from 'lucide-react';
import { NAVIGATION_PAGES } from '../utils/constants';

const Layout = ({ children }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const iconComponents = {
    Utensils,
    Shirt,
    Building2,
    Wrench
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/"
              className="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
            >
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span>Generador de Nombres</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  location.pathname === "/" || location.pathname === "/generator"
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                Generador Principal
              </Link>
              {NAVIGATION_PAGES.map((page) => {
                const IconComponent = iconComponents[page.icon];
                return (
                  <Link
                    key={page.title}
                    to={page.path}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                      location.pathname === page.path
                        ? "bg-blue-50 text-blue-700" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {page.title}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-2 space-y-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  location.pathname === "/" || location.pathname === "/generator"
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                Generador Principal
              </Link>
              {NAVIGATION_PAGES.map((page) => {
                const IconComponent = iconComponents[page.icon];
                return (
                  <Link
                    key={page.title}
                    to={page.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-3 ${
                      location.pathname === page.path
                        ? "bg-blue-50 text-blue-700" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {page.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Generador de Nombres</span>
              </div>
              <p className="text-gray-600 text-sm">
                Crea nombres únicos y creativos para tu empresa, tienda o startup en español.
                Generador gratuito de nombres para negocios en línea.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Categorías</h3>
              <ul className="space-y-2">
                {NAVIGATION_PAGES.map((page) => (
                  <li key={page.title}>
                    <Link
                      to={page.path}
                      className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Herramientas</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                  >
                    Generador Principal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 Generador de Nombres de Empresas. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;