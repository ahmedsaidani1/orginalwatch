import React, { useState } from 'react';
import { X, User, Mail, Phone, MapPin, Truck, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import OrderConfirmationModal from './OrderConfirmationModal';

interface OrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onOrderComplete: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ isOpen, onClose, total, onOrderComplete }) => {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Shipping Address
    address: '',
    city: '',
    postalCode: '',
    country: 'Tunisie',
    
    // Additional
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate order number
    const orderNum = `OW${Date.now().toString().slice(-6)}`;
    setOrderNumber(orderNum);

    setIsSubmitting(false);
    setShowConfirmation(true);
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'Tunisie',
      notes: ''
    });
  };

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
    onOrderComplete();
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto luxury-scroll">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-2xl font-bold text-white">Finaliser la Commande</h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Column - Personal & Shipping */}
              <div className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <User className="w-5 h-5 text-yellow-500 mr-2" />
                    Informations Personnelles
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                        placeholder="votre@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                        placeholder="+216 XX XXX XXX"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <MapPin className="w-5 h-5 text-yellow-500 mr-2" />
                    Adresse de Livraison
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Adresse complète *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                        placeholder="Rue, numéro, appartement..."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Ville *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                          placeholder="Tunis"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Code Postal *
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          required
                          value={formData.postalCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg"
                          placeholder="1001"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Payment & Summary */}
              <div className="space-y-8">
                {/* Payment Method */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Truck className="w-5 h-5 text-yellow-500 mr-2" />
                    Mode de Paiement
                  </h3>
                  <div className="bg-gray-800/50 rounded-lg p-6 border-2 border-yellow-500/30">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                        <Truck className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">Paiement à la Livraison</h4>
                        <p className="text-gray-400 text-sm">Payez en espèces lors de la réception de votre commande</p>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                      <p className="text-yellow-400 text-sm flex items-start">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        Livraison gratuite pour toute commande supérieure à 5000 TND
                      </p>
                      <p className="text-yellow-400 text-sm flex items-start mt-2">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        Délai de livraison : 2-3 jours ouvrables
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-800/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Résumé de la Commande</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-300">
                      <span>Sous-total</span>
                      <span>{total.toLocaleString()} TND</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Livraison</span>
                      <span className="text-green-400">
                        {total >= 5000 ? 'Gratuite' : '15 TND'}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>TVA (19%)</span>
                      <span>{((total + (total >= 5000 ? 0 : 15)) * 0.19).toFixed(0)} TND</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3">
                      <div className="flex justify-between text-white font-bold text-lg">
                        <span>Total</span>
                        <span className="text-yellow-500">
                          {((total + (total >= 5000 ? 0 : 15)) * 1.19).toFixed(0)} TND
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Notes spéciales (optionnel)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 transition-colors duration-300 rounded-lg resize-none"
                    placeholder="Instructions de livraison, demandes spéciales..."
                  />
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-8 p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center text-gray-300 text-sm">
                <Lock className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                <span>Vos informations personnelles sont sécurisées et protégées. Paiement sécurisé à la livraison.</span>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border-2 border-gray-600 text-gray-300 font-semibold hover:bg-gray-800 transition-all duration-300 rounded-lg"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 btn-luxury disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center rounded-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin mr-2"></div>
                    Traitement...
                  </>
                ) : (
                  <>
                    <Truck className="w-5 h-5 mr-2" />
                    Confirmer la Commande ({((total + (total >= 5000 ? 0 : 15)) * 1.19).toFixed(0)} TND)
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <OrderConfirmationModal
        isOpen={showConfirmation}
        onClose={handleConfirmationClose}
        orderNumber={orderNumber}
      />
    </div>
  );
};

export default OrderForm;