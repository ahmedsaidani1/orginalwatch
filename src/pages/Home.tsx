import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Home: React.FC = () => {
  const { addToCart } = useCart();

  const featuredWatches = [
    {
      id: '1',
      name: 'Chronos Royal Gold',
      price: 155,
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Montre automatique en or 18 carats'
    },
    {
      id: '2',
      name: 'Elite Platinum',
      price: 220,
      image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Édition limitée en platine'
    },
    {
      id: '3',
      name: 'Heritage Classic',
      price: 150,
      image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Tradition horlogère suisse'
    }
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Garantie à vie',
      description: 'Service après-vente premium'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Certification authentique',
      description: 'Chaque montre est certifiée'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Exclusivité',
      description: 'Collections limitées'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=1920)'
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-4xl mx-auto fade-in">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight">
            L'Art du
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mt-2">
              Temps Précieux
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Découvrez notre collection exclusive de montres de luxe, 
            où chaque seconde devient une œuvre d'art.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Link to="/collection" className="btn-luxury inline-flex items-center justify-center group text-sm sm:text-base">
              Découvrir la Collection
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link 
              to="/about" 
              className="px-6 sm:px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300 inline-flex items-center justify-center text-sm sm:text-base"
            >
              Notre Histoire
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 slide-up">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">Excellence & Prestige</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Trois piliers fondamentaux qui définissent notre engagement envers l'horlogerie de luxe
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 sm:p-8 card-luxury group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.cloneElement(feature.icon, { className: 'w-6 h-6 sm:w-8 sm:h-8 text-black' })}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Watches */}
      <section className="py-12 sm:py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 slide-up">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">Montres les Plus Vendues</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Nos créations les plus prisées par les connaisseurs
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredWatches.map((watch, index) => (
              <div 
                key={watch.id}
                className="card-luxury p-4 sm:p-6 group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden rounded-lg mb-4 sm:mb-6">
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="w-full h-48 sm:h-56 lg:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{watch.name}</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4">{watch.description}</p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                  <span className="text-xl sm:text-2xl font-bold text-yellow-500">{watch.price.toLocaleString()} TND</span>
                  <button
                    onClick={() => addToCart(watch)}
                    className="w-full sm:w-auto bg-yellow-500 text-black px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold hover:bg-yellow-400 transition-colors duration-300 group-hover:scale-105 transform"
                  >
                    Ajouter
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8 sm:mt-12">
            <Link to="/collection" className="btn-luxury inline-flex items-center group">
              Voir Toute la Collection
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 luxury-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 slide-up">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
            Rejoignez l'Élite Horlogère
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
            Inscrivez-vous à notre newsletter exclusive et soyez les premiers informés 
            de nos nouvelles collections et événements privés.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 sm:px-6 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 text-sm sm:text-base"
            />
            <button className="btn-luxury whitespace-nowrap text-sm sm:text-base px-6 sm:px-8">
              S'inscrire
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;