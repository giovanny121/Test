import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Camera, ZoomIn, X } from 'lucide-react';
import { mockData } from './mock';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Installation', 'Formation', 'Tests', 'Infrastructure'];
  
  const filteredImages = filter === 'All' 
    ? mockData.gallery 
    : mockData.gallery.filter(item => item.category === filter);

  return (
    <section id="galerie" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Camera className="h-4 w-4 mr-2" />
            Nos Réalisations
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Galerie de Nos Travaux
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Découvrez quelques-unes de nos réalisations dans le domaine électrique. 
            Chaque projet témoigne de notre expertise et de notre engagement envers l'excellence.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === category
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "border-slate-300 hover:border-red-500 hover:text-red-600"
              }`}
            >
              {category === 'All' ? 'Tout' : category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredImages.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-red-600 text-white mb-2">
                      {item.category}
                    </Badge>
                    <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-white/90 text-sm">{item.description}</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0"
                        onClick={() => setSelectedImage(item)}
                      >
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle className="text-slate-900">{item.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-96 object-cover rounded-lg"
                        />
                        <div>
                          <Badge className="bg-red-600 text-white mb-2">
                            {item.category}
                          </Badge>
                          <p className="text-slate-600">{item.description}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">500+</div>
              <div className="text-slate-300">Projets Électriques</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">15+</div>
              <div className="text-slate-300">Années d'Expérience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">1000+</div>
              <div className="text-slate-300">Techniciens Formés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-400 mb-2">100%</div>
              <div className="text-slate-300">Satisfaction Client</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;