import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Quote, Users, Building2, MapPin } from 'lucide-react';
import { mockData } from './mock';

const Clients = () => {
  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Users className="h-4 w-4 mr-2" />
            Nos Clients & Partenaires
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Ils Nous Ont Fait Confiance
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Nous collaborons avec un large éventail d'acteurs du secteur énergétique, 
            des institutions gouvernementales aux entreprises privées.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mockData.testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-amber-500 mr-3" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-12">
            Nos Projets Réalisés
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {mockData.clients.map((client, index) => (
              <Card key={index} className="border-l-4 border-l-amber-500 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{client.name}</h4>
                      <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                        {client.type}
                      </Badge>
                    </div>
                    <Building2 className="h-8 w-8 text-amber-500" />
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-semibold text-slate-700 mb-3">Services fournis:</h5>
                    {client.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex items-start space-x-2">
                        <div className="h-2 w-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-600 text-sm">{service}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="text-center bg-gradient-to-r from-slate-50 to-amber-50 rounded-2xl p-8">
          <Building2 className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Devenir Notre Partenaire
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Rejoignez notre réseau de partenaires de confiance et bénéficiez de notre expertise 
            pour vos projets électriques et de formation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center text-slate-700">
              <MapPin className="h-5 w-5 text-amber-500 mr-2" />
              <span>Kinshasa, RDC</span>
            </div>
            <div className="flex items-center text-slate-700">
              <Users className="h-5 w-5 text-amber-500 mr-2" />
              <span>Réseau National</span>
            </div>
            <div className="flex items-center text-slate-700">
              <Building2 className="h-5 w-5 text-amber-500 mr-2" />
              <span>Secteur Privé & Public</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;