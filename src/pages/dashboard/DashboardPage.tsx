import React from 'react';
import { Users, UtensilsCrossed, ClipboardList, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useOrders, useTables, useWorkers } from '../../hooks/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { data: orders } = useOrders(user?.restaurantId || '');
  const { data: tables } = useTables(user?.restaurantId || '');
  const { data: workers } = useWorkers(user?.restaurantId || '');
  
  const stats = [
    {
      name: 'Active Orders',
      value: orders?.filter(o => ['pending-verification', 'verified', 'preparing'].includes(o.status)).length || 0,
      icon: ClipboardList,
      color: 'bg-blue-500'
    },
    {
      name: 'Available Tables',
      value: tables?.filter(t => t.status === 'available').length || 0,
      icon: UtensilsCrossed,
      color: 'bg-green-500'
    },
    {
      name: 'Staff Members',
      value: workers?.length || 0,
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      name: 'Revenue Today',
      value: '$1,247',
      icon: DollarSign,
      color: 'bg-orange-500'
    }
  ];
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'ordering': return 'info';
      case 'pending-verification': return 'warning';
      case 'in-service': return 'info';
      case 'billed': return 'default';
      default: return 'default';
    }
  };
  
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {getGreeting()}, {user?.name}!
        </h1>
        <p className="text-gray-600">Here's what's happening at your restaurant today.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.color} mr-4`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-600 text-sm">{stat.name}</p>
            </div>
          </Card>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <Badge variant="info">{orders?.length || 0} total</Badge>
          </div>
          
          <div className="space-y-3">
            {orders?.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Table {order.tableNumber}</p>
                  <p className="text-sm text-gray-600">
                    {order.items.length} items • ${order.total.toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant={getStatusColor(order.status)}>
                    {order.status.replace('-', ' ')}
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {(!orders || orders.length === 0) && (
              <p className="text-gray-500 text-center py-4">No recent orders</p>
            )}
          </div>
        </Card>
        
        {/* Table Status */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Table Status</h3>
            <Badge variant="info">{tables?.length || 0} tables</Badge>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {tables?.map((table) => (
              <div
                key={table.id}
                className="p-3 border-2 border-gray-200 rounded-lg text-center"
              >
                <p className="font-medium text-gray-900">Table {table.number}</p>
                <p className="text-xs text-gray-500 mb-2">{table.seats} seats</p>
                <Badge variant={getStatusColor(table.status)} className="text-xs">
                  {table.status.replace('-', ' ')}
                </Badge>
              </div>
            ))}
          </div>
          
          {(!tables || tables.length === 0) && (
            <p className="text-gray-500 text-center py-4">No tables configured</p>
          )}
        </Card>
      </div>
      
      {/* Quick Actions */}
      {(user?.role === 'restaurant-admin' || user?.role === 'local-admin') && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center">
              <Users className="h-8 w-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Add Staff</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center">
              <UtensilsCrossed className="h-8 w-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Add Menu Item</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center">
              <ClipboardList className="h-8 w-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">View Orders</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center">
              <TrendingUp className="h-8 w-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">View Reports</p>
            </button>
          </div>
        </Card>
      )}
    </div>
  );
};