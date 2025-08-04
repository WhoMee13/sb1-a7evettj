import React from 'react';
import { Clock, CheckCircle, ChefHat, Utensils, DollarSign, Eye } from 'lucide-react';
import { toast } from 'react-toastify';
import { useOrders, useVerifyOrder } from '../../hooks/api';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Order } from '../../types';

export const OrdersPage: React.FC = () => {
  const { user } = useAuth();
  const { data: orders, isLoading } = useOrders(user?.restaurantId || '');
  const verifyOrder = useVerifyOrder();
  
  const handleVerifyOrder = async (orderId: string) => {
    try {
      await verifyOrder.mutateAsync({ orderId, userId: user?.id || '' });
      toast.success('Order verified successfully!');
    } catch (error) {
      toast.error('Failed to verify order');
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending-verification': return <Clock className="w-4 h-4" />;
      case 'verified': return <CheckCircle className="w-4 h-4" />;
      case 'preparing': return <ChefHat className="w-4 h-4" />;
      case 'ready': return <Utensils className="w-4 h-4" />;
      case 'served': return <CheckCircle className="w-4 h-4" />;
      case 'paid': return <DollarSign className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending-verification': return 'warning';
      case 'verified': return 'info';
      case 'preparing': return 'info';
      case 'ready': return 'success';
      case 'served': return 'success';
      case 'paid': return 'default';
      default: return 'default';
    }
  };
  
  const getStatusText = (status: string) => {
    return status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };
  
  const filterOrdersByRole = (orders: Order[]) => {
    if (!orders) return [];
    
    switch (user?.role) {
      case 'chef':
        return orders.filter(o => ['verified', 'preparing', 'ready'].includes(o.status));
      case 'waiter':
        return orders.filter(o => ['pending-verification', 'ready', 'served'].includes(o.status));
      case 'accountant':
        return orders.filter(o => ['pending-verification', 'served', 'paid'].includes(o.status));
      default:
        return orders;
    }
  };
  
  const filteredOrders = filterOrdersByRole(orders || []);
  
  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {user?.role === 'chef' ? 'Kitchen Orders' : 
           user?.role === 'waiter' ? 'Table Orders' :
           user?.role === 'accountant' ? 'Order Billing' : 'Order Management'}
        </h1>
        <p className="text-gray-600">
          {user?.role === 'chef' ? 'Manage kitchen preparation and cooking status' :
           user?.role === 'waiter' ? 'Verify customer orders and manage table service' :
           user?.role === 'accountant' ? 'Handle order verification and billing' :
           'Monitor and manage all restaurant orders'}
        </p>
      </div>
      
      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Table {order.tableNumber}
                  </h3>
                  <Badge variant={getStatusColor(order.status)}>
                    {getStatusIcon(order.status)}
                    <span className="ml-1">{getStatusText(order.status)}</span>
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">
                  Ordered at {new Date(order.createdAt).toLocaleTimeString()}
                </p>
                {order.verifiedAt && (
                  <p className="text-sm text-green-600">
                    Verified at {new Date(order.verifiedAt).toLocaleTimeString()}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">
                  ${order.total.toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">
                  {order.items.length} items
                </p>
              </div>
            </div>
            
            {/* Order Items */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-gray-900 mb-2">Order Items:</h4>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <span className="font-medium">{item.quantity}x {item.name}</span>
                      {item.notes && (
                        <p className="text-sm text-gray-600 italic">Note: {item.notes}</p>
                      )}
                    </div>
                    <span className="text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              {order.customerNote && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-700">
                    <strong>Customer Note:</strong> {order.customerNote}
                  </p>
                </div>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-2">
              {order.status === 'pending-verification' && 
               (user?.role === 'waiter' || user?.role === 'accountant' || user?.role === 'restaurant-admin' || user?.role === 'local-admin') && (
                <Button
                  onClick={() => handleVerifyOrder(order.id)}
                  loading={verifyOrder.isPending}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Verify Order
                </Button>
              )}
              
              {order.status === 'verified' && user?.role === 'chef' && (
                <Button>
                  <ChefHat className="w-4 h-4 mr-2" />
                  Start Preparing
                </Button>
              )}
              
              {order.status === 'preparing' && user?.role === 'chef' && (
                <Button variant="secondary">
                  <Utensils className="w-4 h-4 mr-2" />
                  Mark as Ready
                </Button>
              )}
              
              {order.status === 'ready' && user?.role === 'waiter' && (
                <Button variant="secondary">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Served
                </Button>
              )}
              
              {order.status === 'served' && user?.role === 'accountant' && (
                <Button>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Process Payment
                </Button>
              )}
              
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {filteredOrders.length === 0 && (
        <Card className="text-center py-12">
          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders to display</h3>
          <p className="text-gray-600">
            {user?.role === 'chef' ? 'No kitchen orders at the moment.' :
             user?.role === 'waiter' ? 'No orders requiring your attention.' :
             user?.role === 'accountant' ? 'No orders to verify or bill.' :
             'Orders will appear here as customers place them.'}
          </p>
        </Card>
      )}
    </div>
  );
};