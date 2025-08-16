import React from 'react';
import { Button } from './ui/button';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe,
  Facebook,
  MessageSquare,
  Zap,
  ArrowUp
} from 'lucide-react';
import { mockData } from './mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-3 rounded-lg">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Step Up Skills</h3>
                <p className="text-slate-400">SARL</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              {mockData.company.description}
            </p>
            <div className="space-y-3 text-sm">
              <div className="bg-slate-800 p-4 rounded-lg">
                <h4 className="font-semibold text-white mb-2">Informations légales</h4>
                <p className="text-slate-300">RCCM: {mockData.company.registrationInfo.rccm}</p>
                <p className="text-slate-300">ID National: {mockData.company.registrationInfo.idNat}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Navigation</h4>
            <nav className="space-y-3">
              {[
                { name: 'Accueil', id: 'accueil' },
                { name: 'Services', id: 'services' },
                { name: 'Galerie', id: 'galerie' },
                { name: 'À Propos', id: 'a-propos' },
                { name: 'Clients', id: 'clients' },
                { name: 'Contact', id: 'contact' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-slate-300 hover:text-red-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Nos Services</h4>
            <div className="space-y-3">
              {mockData.services.map((service) => (
                <div key={service.id} className="text-slate-300 text-sm">
                  {service.title}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <h5 className="font-semibold text-white mb-3">Certifications</h5>
              <div className="bg-green-900 text-green-200 px-3 py-2 rounded-lg text-sm">
                Agrément Ministère de l'Énergie
              </div>
            </div>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-xs text-slate-400 uppercase">Téléphone</p>
                <p className="text-slate-200 text-sm">{mockData.contact.phones[0]}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-xs text-slate-400 uppercase">Email</p>
                <p className="text-slate-200 text-sm">{mockData.contact.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-xs text-slate-400 uppercase">Site Web</p>
                <p className="text-slate-200 text-sm">{mockData.contact.website}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-xs text-slate-400 uppercase">Localisation</p>
                <p className="text-slate-200 text-sm">Kinshasa, RDC</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & CTA */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <p className="text-slate-300">Suivez-nous:</p>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="bg-green-600 hover:bg-green-700 p-2 rounded-full transition-colors"
                  title="WhatsApp"
                >
                  <MessageSquare className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full transition-colors"
                  title="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-2"
            >
              Demander un Devis
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-800 border-t border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2025 Step Up Skills SARL. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-6">
              <button
                onClick={scrollToTop}
                className="bg-red-600 hover:bg-red-700 p-2 rounded-full transition-colors"
                title="Retour en haut"
              >
                <ArrowUp className="h-4 w-4 text-white" />
              </button>
              <div className="flex space-x-4 text-sm text-slate-400">
                <span>Kinshasa, République Démocratique du Congo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;