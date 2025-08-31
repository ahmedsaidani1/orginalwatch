import React from 'react';
import { Clock, Users, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  const milestones = [
    {
      year: '2018',
      title: 'Fondation',
      description: 'Création de Chronos Elite par un maître horloger passionné'
    },
    {
      year: '2020',
      title: 'Reconnaissance',
      description: 'Premier prix d\'excellence en horlogerie de luxe'
    },
    {
      year: '2023',
      title: 'Expansion',
      description: 'Ouverture de notre atelier de haute horlogerie'
    },
    {
      year: '2025',
      title: 'Innovation',
      description: 'Lancement de notre collection digitale exclusive'
    }
  ];

  const values = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Tradition',
      description: 'Plus de 40 ans d\'expertise dans l\'horlogerie de luxe'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Chaque montre est une œuvre d\'art méticuleusement crafted'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Service',
      description: 'Un accompagnement personnalisé pour chaque client'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion',
      description: 'L\'amour du beau geste et de la précision horlogère'
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1034063/pexels-photo-1034063.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 fade-in">
            Notre <span className="text-yellow-500">Histoire</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed slide-up">
            original watch  incarne l'excellence de l'horlogerie de luxe, 
            alliant tradition séculaire et innovation contemporaine.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-up">
              <h2 className="text-4xl font-bold text-white mb-6">
                L'Art de Mesurer le Temps
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  Fondée en 2018, original watch est née d'une passion dévorante 
                  pour la précision et la beauté horlogère.
                </p>
                <p>
                  Chaque montre de notre collection est le fruit d'un savoir-faire artisanal 
                  transmis de génération en génération. Nos horlogers, véritables artistes du temps, 
                  consacrent des centaines d'heures à la création de chaque pièce.
                </p>
                <p>
                  Aujourd'hui, original watch est reconnue internationalement pour ses créations 
                  d'exception, alliant innovation technologique et esthétique raffinée.
                </p>
              </div>
            </div>
            
            <div className="relative slide-up">
              <img
                src="https://images.pexels.com/photos/1034063/pexels-photo-1034063.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Atelier horlogerie"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-4xl font-bold text-white mb-4">Nos Étapes Clés</h2>
            <p className="text-xl text-gray-400">
              Quatre décennies d'innovation et d'excellence
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-500 to-yellow-600"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } slide-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="card-luxury p-6">
                      <div className="text-3xl font-bold text-yellow-500 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full border-4 border-black"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-4xl font-bold text-white mb-4">Nos Valeurs</h2>
            <p className="text-xl text-gray-400">
              Les principes qui guident notre passion horlogère
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center card-luxury p-8 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.cloneElement(value.icon, { className: 'w-8 h-8 text-black' })}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 luxury-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 slide-up">
          <h2 className="text-4xl font-bold text-white mb-6">
            Découvrez l'Excellence
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Visitez notre showroom pour une expérience personnalisée et découvrez 
            nos créations d'exception dans un cadre prestigieux.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-luxury">
              Prendre Rendez-vous
            </button>
            <button className="px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300">
              Nous Contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;