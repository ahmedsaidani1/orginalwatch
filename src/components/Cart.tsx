import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OrderForm from './OrderForm';
import toast from 'react-hot-toast';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { items, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const [isOrderFormOpen, setIsOrderFormOpen] = React.useState(false);

  const handleOrderComplete = () => {
    clearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-sm sm:max-w-md bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
              <h2 className="text-lg sm:text-xl font-bold text-white">Panier</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto luxury-scroll p-4 sm:p-6">
            {items.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <ShoppingBag className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-base sm:text-lg">Votre panier est vide</p>
                <p className="text-gray-500 text-sm mt-2">Découvrez notre collection exclusive</p>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start sm:items-center space-x-3 sm:space-x-4 bg-gray-800/50 p-3 sm:p-4 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-white text-xs sm:text-sm leading-tight">{item.name}</h3>
                      <p className="text-yellow-500 font-semibold text-sm sm:text-base">{item.price.toLocaleString()} TND</p>
                      
                      <div className="flex items-center space-x-2 sm:space-x-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors duration-200"
                        >
                          <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        </button>
                        <span className="text-white font-medium w-6 sm:w-8 text-center text-sm sm:text-base">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600 transition-colors duration-200"
                        >
                          <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-400 transition-colors duration-200 flex-shrink-0"
                    >
                      <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-800 p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-base sm:text-lg font-semibold text-white">Total</span>
                <span className="text-xl sm:text-2xl font-bold text-yellow-500">{total.toLocaleString()} TND</span>
              </div>
              
              <div className="space-y-3">
                <button 
                  onClick={() => setIsOrderFormOpen(true)}
                  className="w-full btn-luxury text-center text-sm sm:text-base"
                >
                  Commander maintenant
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-sm"
                >
                  Vider le panier
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <OrderForm
        isOpen={isOrderFormOpen}
        onClose={() => setIsOrderFormOpen(false)}
        total={total}
        onOrderComplete={handleOrderComplete}
      />
    </div>
  );
};

export default Cart;