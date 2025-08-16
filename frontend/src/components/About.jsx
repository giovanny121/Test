import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Target, Eye, CheckCircle, Users, Building, Lightbulb } from 'lucide-react';
import { mockData } from './mock';

const About = () => {
  return (
    <section id="a-propos" className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Building className="h-4 w-4 mr-2" />
            À Propos de Nous
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Step Up Skills SARL
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Une expertise reconnue dans le domaine électrique depuis notre création, 
            avec un engagement constant vers l'excellence et l'innovation.
          </p>
        </div>

        {/* CEO Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Notre Direction</h3>
            <div className="max-w-md mx-auto">
              <img
                src={mockData.company.ceoImage}
                alt="Direction Step Up Skills SARL"
                className="w-full h-64 object-cover rounded-2xl shadow-xl mb-6"
              />
              <div className="bg-white p-6 rounded-xl shadow-lg border">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Direction Générale</h4>
                <p className="text-slate-600 mb-4">
                  Sous la direction d'une équipe expérimentée, Step Up Skills SARL s'engage 
                  à fournir des services électriques de qualité supérieure et une formation 
                  professionnelle reconnue.
                </p>
                <Badge className="bg-red-600 text-white">
                  <Award className="h-4 w-4 mr-2" />
                  Leadership d'Excellence
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Company Description */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                <Lightbulb className="h-6 w-6 text-red-500 mr-3" />
                Notre Expertise
              </h3>
              <p className="text-slate-700 leading-relaxed mb-4">
                {mockData.company.description}
              </p>
              <p className="text-slate-700 leading-relaxed">
                Nous croyons fermement que la performance passe par la maîtrise technique, 
                et c'est dans cette optique que nous développons nos contenus et nos services. 
                Soutenue par une équipe de formateurs expérimentés et des partenaires experts, 
                notre structure s'engage à transmettre des savoirs concrets, à jour, et en phase 
                avec les dernières évolutions du secteur énergétique.
              </p>
            </div>

            {/* Registration Info */}
            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <h4 className="text-lg font-semibold text-slate-900 mb-4">Informations Légales</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Type d'entreprise:</span>
                  <span className="font-medium text-slate-900">{mockData.company.registrationInfo.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">RCCM:</span>
                  <span className="font-medium text-slate-900">{mockData.company.registrationInfo.rccm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">ID National:</span>
                  <span className="font-medium text-slate-900">{mockData.company.registrationInfo.idNat}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Mission & Vision */}
          <div className="space-y-8">
            {/* Mission */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <Target className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Notre Mission</h3>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {mockData.company.mission}
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <Eye className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Notre Vision</h3>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {mockData.company.vision}
                </p>
              </CardContent>
            </Card>

            {/* Additional Vision */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Centre de Formation</h3>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Créer un centre de formation afin de renforcer et d'améliorer les compétences, 
                  rebâtir la confiance des ingénieurs et techniciens dans le milieu professionnel. 
                  Nous croyons en un avenir où la technologie, la formation et l'excellence vont 
                  de pair pour créer un impact durable.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* What Makes Us Different */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-12">
            Ce qui nous distingue
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.differentiators.map((item, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className="bg-gradient-to-r from-red-600 to-red-700 text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    {item.number}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Professional Achievement */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
            <Badge className="bg-green-600 text-white px-4 py-2 mb-4">
              <Award className="h-4 w-4 mr-2" />
              Agrément Ministère de l'Énergie
            </Badge>
            <h3 className="text-2xl font-bold mb-4">Reconnaissance Officielle</h3>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Step Up Skills SARL bénéficie de l'agrément du Ministère de l'Énergie de la République 
              Démocratique du Congo comme prestataire de services qualifié dans le secteur électrique.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;