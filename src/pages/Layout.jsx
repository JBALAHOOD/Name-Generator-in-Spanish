
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Sparkles, Building2, Utensils, Shirt, Wrench, Stethoscope, GraduationCap, Hammer, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const industryPages = [
  {
    title: "Restaurantes",
    url: createPageUrl("RestaurantNames"),
    icon: Utensils,
    path: "/nombres-para-restaurantes"
  },
  {
    title: "Ropa y Moda",
    url: createPageUrl("FashionNames"), 
    icon: Shirt,
    path: "/nombres-de-tiendas-de-ropa"
  },
  {
    title: "Tecnología",
    url: createPageUrl("TechNames"),
    icon: Building2,
    path: "/nombres-de-empresas-tecnologia"
  },
  {
    title: "Servicios",
    url: createPageUrl("ServiceNames"),
    icon: Wrench,
    path: "/nombres-de-empresas-servicios"
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Generador de Nombres de Empresas",
            "applicationCategory": "BusinessApplication",
            "description": "Crea nombres únicos y creativos para tu empresa, tienda o startup en español. Generador gratuito de nombres para negocios en línea.",
            "url": "https://generador-nombres-empresas.com",
            "operatingSystem": "Any",
            "permissions": "browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          })
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              to={createPageUrl("Generator")}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  Generador de Nombres
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Para Empresas</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link 
                to={createPageUrl("Generator")}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  currentPageName === "Generator" 
                    ? "bg-blue-50 text-blue-700" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                Generador
              </Link>
              {industryPages.map((page) => (
                <Link
                  key={page.title}
                  to={page.url}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                    location.pathname === page.url 
                      ? "bg-blue-50 text-blue-700" 
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <page.icon className="w-4 h-4" />
                  {page.title}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900">Generador de Nombres</h2>
                      <p className="text-xs text-gray-500">Para Empresas</p>
                    </div>
                  </div>
                </div>
                
                <nav className="space-y-2">
                  <Link 
                    to={createPageUrl("Generator")}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentPageName === "Generator" 
                        ? "bg-blue-50 text-blue-700" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    Generador Principal
                  </Link>
                  {industryPages.map((page) => (
                    <Link
                      key={page.title}
                      to={page.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-3 ${
                        location.pathname === page.url 
                          ? "bg-blue-50 text-blue-700" 
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      <page.icon className="w-4 h-4" />
                      Nombres para {page.title}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Generador de Nombres de Empresas</h3>
                  <p className="text-sm text-gray-500">Herramienta gratuita en español</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Crea nombres únicos y creativos para tu empresa, tienda o startup. 
                Nuestro generador utiliza inteligencia artificial para sugerir nombres 
                profesionales y memorables en español.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Categorías</h4>
              <div className="space-y-2">
                {industryPages.map((page) => (
                  <Link
                    key={page.title}
                    to={page.url}
                    className="block text-gray-600 hover:text-blue-600 transition-colors text-sm"
                  >
                    {page.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Recursos</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Generación ilimitada</p>
                <p>• Nombres únicos</p>
                <p>• Filtros avanzados</p>
                <p>• Copia instantánea</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
            <p>© 2024 Generador de Nombres de Empresas. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
