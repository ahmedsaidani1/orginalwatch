import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Collection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  const watches = [
    {
      id: '1',
      name: 'Chronos Royal Gold',
      price: 15500,
      category: 'luxury',
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Montre automatique en or 18 carats avec mouvement suisse de haute précision. Cadran nacré et bracelet en cuir d\'alligator véritable.'
    },
    {
      id: '2',
      name: 'Elite Platinum',
      price: 22000,
      category: 'luxury',
      image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Édition limitée en platine 950 avec complications horlogères exceptionnelles. Réserve de marche de 72 heures.'
    },
    {
      id: '3',
      name: 'Heritage Classic',
      price: 8900,
      category: 'classic',
      image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Tradition horlogère suisse dans un design intemporel. Boîtier en acier inoxydable et cadran guilloché.'
    },
    {
      id: '4',
      name: 'Sportive Carbon',
      price: 12300,
      category: 'sport',
      image: 'https://images.pexels.com/photos/1034063/pexels-photo-1034063.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Montre sportive haute performance en fibre de carbone. Étanche jusqu\'à 300 mètres avec chronographe.'
    },
    {
      id: '5',
      name: 'Vintage Prestige',
      price: 18700,
      category: 'vintage',
      image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Réédition d\'un modèle iconique des années 1950. Mouvement mécanique entièrement restauré à la main.'
    },
    {
      id: '6',
      name: 'Diamond Elegance',
      price: 35000,
      category: 'luxury',
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Montre sertie de diamants VVS avec boîtier en or blanc 18 carats. Pièce unique de notre collection prestige.'
    }
  ];

  const categories = [
    { id: 'all', name: 'Toutes' },
    { id: 'luxury', name: 'Luxe' },
    { id: 'classic', name: 'Classique' },
    { id: 'sport', name: 'Sport' },
    { id: 'vintage', name: 'Vintage' }
  ];

  const filteredWatches = selectedCategory === 'all' 
    ? watches 
    : watches.filter(watch => watch.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 fade-in">
            Collection Exclusive
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto slide-up px-4">
            Chaque montre de notre collection raconte une histoire unique d'excellence et de savoir-faire artisanal
          </p>
        </div>
      </section>

      {/* Filters & View Controls */}
      <section className="py-6 sm:py-8 bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Categories */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1 sm:gap-2">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mr-2 sm:mr-3" />
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-yellow-500 text-black'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex items-center space-x-2 mt-4 lg:mt-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors duration-300 ${
                  viewMode === 'grid' ? 'text-yellow-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors duration-300 ${
                  viewMode === 'list' ? 'text-yellow-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}>
            {filteredWatches.map((watch, index) => (
              <div 
                key={watch.id}
                className={`card-luxury group ${
                  viewMode === 'list' 
                    ? 'flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 p-4 sm:p-6' 
                    : 'p-4 sm:p-6'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`relative overflow-hidden ${
                  viewMode === 'list' 
                    ? 'w-full sm:w-40 md:w-48 h-40 sm:h-40 md:h-48 flex-shrink-0' 
                    : 'mb-4 sm:mb-6'
                }`}>
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className={`object-cover group-hover:scale-110 transition-transform duration-500 rounded-lg ${
                      viewMode === 'list' ? 'w-full h-full' : 'w-full h-48 sm:h-56 lg:h-64'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </div>
                
                <div className={viewMode === 'list' ? 'flex-1 w-full' : ''}>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-yellow-500 transition-colors duration-300">
                    {watch.name}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">
                    {watch.description}
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-yellow-500">
                      {watch.price.toLocaleString()} TND
                    </span>
                    <button
                      onClick={() => addToCart(watch)}
                      className="w-full sm:w-auto btn-luxury group-hover:scale-105 transform transition-all duration-300 text-sm sm:text-base px-4 sm:px-8"
                    >
                      Ajouter au Panier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collection;