import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { mockData } from './mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top contact bar */}
      <div className="bg-slate-900 text-white py-2 text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>{mockData.contact.phones[0]}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>{mockData.contact.email}</span>
            </div>
          </div>
          <div className="text-sm">
            Kinshasa, République Démocratique du Congo
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-3 rounded-lg">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Step Up Skills</h1>
                <p className="text-sm text-slate-600">SARL</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('accueil')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                Accueil
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('galerie')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                Galerie
              </button>
              <button
                onClick={() => scrollToSection('a-propos')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                À Propos
              </button>
              <button
                onClick={() => scrollToSection('clients')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                Clients
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-slate-700 hover:text-red-600 font-medium transition-colors"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-2"
              >
                Demander un Devis
              </Button>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-slate-700" />
              ) : (
                <Menu className="h-6 w-6 text-slate-700" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection('accueil')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  Accueil
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('galerie')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  Galerie
                </button>
                <button
                  onClick={() => scrollToSection('a-propos')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  À Propos
                </button>
                <button
                  onClick={() => scrollToSection('clients')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  Clients
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-slate-700 hover:text-red-600 font-medium text-left transition-colors"
                >
                  Contact
                </button>
                <Button
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white mt-4"
                >
                  Demander un Devis
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;