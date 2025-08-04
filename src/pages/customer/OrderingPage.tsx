import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import { useMenuItems } from '../../hooks/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MenuItem, OrderItem } from '../../types';

export const OrderingPage: React.FC = () => {
  const { tableId } = useParams();
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  
  // Mock restaurant ID - in real app this would come from the table/QR code
  const { data: menuItems, isLoading } = useMenuItems('2');
  
  const categories = [...new Set(menuItems?.filter(item => item.available).map(item => item.category) || [])];
  const filteredItems = selectedCategory === 'all' 
    ? menuItems?.filter(item => item.available)
    : menuItems?.filter(item => item.available && item.category === selectedCategory);
  
  const addToCart = (menuItem: MenuItem) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.menuItemId === menuItem.id);
      if (existingItem) {
        return prev.map(item =>
          item.menuItemId === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        id: Date.now().toString(),
        menuItemId: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: 1
      }];
    });
  };
  
  const removeFromCart = (menuItemId: string) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.menuItemId === menuItemId);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map(item =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter(item => item.menuItemId !== menuItemId);
    });
  };
  
  const getItemQuantity = (menuItemId: string) => {
    return cart.find(item => item.menuItemId === menuItemId)?.quantity || 0;
  };
  
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      toast.error('Please add items to your cart');
      return;
    }
    
    // Mock order submission
    setOrderSubmitted(true);
    toast.success('Order submitted! Please wait for staff verification.');
  };
  
  if (orderSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto text-center">
          <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Order Submitted!</h2>
          <p className="text-gray-600 mb-4">
            Your order has been sent to the restaurant staff for verification. 
            You'll be notified once it's confirmed.
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Order Summary:</p>
            <div className="space-y-1">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.quantity}x {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-2 pt-2">
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Bella Vista Restaurant</h1>
              <p className="text-sm text-gray-600">Table {tableId || '1'}</p>
            </div>
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5 text-gray-600" />
              <span className="font-medium">{cart.length}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto mb-6">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            All Items
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Menu Items */}
        <div className="space-y-4 mb-20">
          {filteredItems?.map((item) => (
            <Card key={item.id}>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <span className="text-lg font-bold text-green-600 ml-4">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                  <Badge variant="info" className="text-xs">{item.category}</Badge>
                </div>
              </div>
              
              {/* Add to Cart Controls */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromCart(item.id)}
                    disabled={getItemQuantity(item.id) === 0}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-medium w-8 text-center">
                    {getItemQuantity(item.id)}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => addToCart(item)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                {getItemQuantity(item.id) > 0 && (
                  <span className="text-sm text-green-600 font-medium">
                    ${(getItemQuantity(item.id) * item.price).toFixed(2)}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Cart Footer */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-3">
              <span className="font-semibold text-gray-900">
                Total: ${getTotalPrice().toFixed(2)}
              </span>
              <span className="text-sm text-gray-600">
                {cart.reduce((total, item) => total + item.quantity, 0)} items
              </span>
            </div>
            <Button 
              onClick={handleSubmitOrder}
              className="w-full"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Submit Order
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};