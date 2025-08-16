import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Zap, GraduationCap, Settings, CheckCircle, ArrowRight } from 'lucide-react';
import { mockData } from './mock';

const iconMap = {
  Zap: Zap,
  GraduationCap: GraduationCap,
  Settings: Settings
};

const Services = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Settings className="h-4 w-4 mr-2" />
            Nos Domaines d'Expertise
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Trois Pôles d'Excellence
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Step Up Skills SARL vous accompagne avec une expertise complète dans les services électriques, 
            la formation professionnelle et la fourniture d'équipements de qualité.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mockData.services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card 
                key={service.id}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl w-fit group-hover:scale-110 transition-transform">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full mt-6 group-hover:bg-amber-50 group-hover:border-amber-500 group-hover:text-amber-700 transition-colors"
                    onClick={scrollToContact}
                  >
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Service Images Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwZW5naW5lZXJpbmd8ZW58MHx8fHwxNzU1MzIxNDA2fDA&ixlib=rb-4.1.0&q=85"
              alt="Tests et diagnostic électrique"
              className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Tests & Diagnostic</h3>
                <p className="text-sm opacity-90">Équipements de pointe pour diagnostics précis</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1650698877967-734f036a0c08?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxlbGVjdHJpY2FsJTIwZW5naW5lZXJpbmd8ZW58MHx8fHwxNzU1MzIxNDA2fDA&ixlib=rb-4.1.0&q=85"
              alt="Infrastructure électrique"
              className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Infrastructure</h3>
                <p className="text-sm opacity-90">Lignes haute tension et réseaux électriques</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1635335874521-7987db781153?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxlbGVjdHJpY2FsJTIwZW5naW5lZXJpbmd8ZW58MHx8fHwxNzU1MzIxNDA2fDA&ixlib=rb-4.1.0&q=85"
              alt="Installation électrique"
              className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Installations</h3>
                <p className="text-sm opacity-90">Tableaux électriques et systèmes de contrôle</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-slate-50 to-amber-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Besoin d'un Service Personnalisé ?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Nos experts sont à votre disposition pour analyser vos besoins spécifiques 
            et vous proposer des solutions sur mesure.
          </p>
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold"
          >
            Demander un Devis Gratuit
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;