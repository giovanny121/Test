import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Target, Eye, CheckCircle, Users, Building, Lightbulb } from 'lucide-react';
import { mockData } from './mock';

const About = () => {
  return (
    <section id="a-propos" className="py-20 bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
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

        {/* Company Info Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Company Description */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                <Lightbulb className="h-6 w-6 text-amber-500 mr-3" />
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
                  <div className="bg-amber-100 p-3 rounded-full mr-4">
                    <Target className="h-6 w-6 text-amber-600" />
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
                  <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-2xl font-bold rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    {item.number}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Professional Image */}
        <div className="text-center">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzU1MzIxNDEyfDA&ixlib=rb-4.1.0&q=85"
            alt="Leadership professionnel Step Up Skills"
            className="w-full max-w-2xl mx-auto h-96 object-cover rounded-2xl shadow-2xl"
          />
          <div className="mt-8">
            <Badge className="bg-green-100 text-green-800 px-4 py-2">
              <Award className="h-4 w-4 mr-2" />
              Agrément Ministère de l'Énergie
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;