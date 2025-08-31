import React from 'react';
import { CheckCircle, Clock, Phone, Mail } from 'lucide-react';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
}

const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({ 
  isOpen, 
  onClose, 
  orderNumber 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-800">
          {/* Success Icon */}
          <div className="text-center pt-8 pb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2">
              Commande Confirmée !
            </h2>
            <p className="text-gray-400 text-sm">
              Numéro de commande : <span className="text-yellow-500 font-mono">{orderNumber}</span>
            </p>
          </div>

          {/* Content */}
          <div className="px-8 pb-8">
            <div className="bg-gray-800/50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                Nous avons bien reçu votre commande
              </h3>
              
              <div className="space-y-4 text-gray-300">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Traitement en cours</p>
                    <p className="text-sm">Votre commande est en cours de préparation</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Contact imminent</p>
                    <p className="text-sm">Notre équipe vous contactera sous 24h pour confirmer les détails</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Email de confirmation</p>
                    <p className="text-sm">Un récapitulatif détaillé vous sera envoyé par email</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
              <p className="text-yellow-400 text-sm text-center">
                <strong>Merci pour votre confiance !</strong><br />
                Votre montre d'exception sera bientôt entre vos mains.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full btn-luxury text-center"
            >
              Continuer mes Achats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationModal;