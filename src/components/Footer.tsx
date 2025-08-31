import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Shield,
  Award,
  Heart,
  Star
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'Notre Histoire', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Service Client', path: '/support' }
  ];

  const collections = [
    { name: 'Montres Homme', path: '/collection/men' },
    { name: 'Montres Femme', path: '/collection/women' },
    { name: 'Éditions Limitées', path: '/collection/limited' },
    { name: 'Chronographes', path: '/collection/chronograph' },
    { name: 'Montres Vintage', path: '/collection/vintage' }
  ];

  const services = [
    { name: 'Garantie à Vie', path: '/warranty' },
    { name: 'Réparations', path: '/repairs' },
    { name: 'Authentification', path: '/authentication' },
    { name: 'Entretien', path: '/maintenance' },
    { name: 'Gravure Personnalisée', path: '/engraving' }
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Clock className="w-8 h-8 text-yellow-500 mr-3" />
              <span className="text-2xl font-bold text-white">LuxeTime</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm sm:text-base">
              nous créons des montres d'exception qui transcendent le temps. 
              Chaque pièce incarne l'excellence de l'horlogerie suisse traditionnelle.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-400 text-sm sm:text-base">
                <MapPin className="w-4 h-4 mr-3 text-yellow-500 flex-shrink-0" />
                <span>Avenue Habib Bourguiba, Tunis, Tunisie</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm sm:text-base">
                <Phone className="w-4 h-4 mr-3 text-yellow-500 flex-shrink-0" />
                <span>+216 12 345 678</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm sm:text-base">
                <Mail className="w-4 h-4 mr-3 text-yellow-500 flex-shrink-0" />
                <span>contact@originalwatch.tn</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-yellow-500 hover:text-black transition-all duration-300 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-yellow-500 hover:text-black transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-yellow-500 hover:text-black transition-all duration-300 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <Shield className="w-5 h-5 text-yellow-500 mr-2" />
              Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm sm:text-base block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <Award className="w-5 h-5 text-yellow-500 mr-2" />
              Collections
            </h3>
            <ul className="space-y-3">
              {collections.map((collection, index) => (
                <li key={index}>
                  <Link 
                    to={collection.path}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm sm:text-base block py-1"
                  >
                    {collection.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <Star className="w-5 h-5 text-yellow-500 mr-2" />
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.path}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-sm sm:text-base block py-1"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>



      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-400">
              <p>© {currentYear} original watch. Tous droits réservés.</p>
              <div className="flex items-center gap-1">
                <span>Fait avec</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>en Tunisie</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Politique de Confidentialité
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Conditions d'Utilisation
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;