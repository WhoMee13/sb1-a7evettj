import React from 'react';
import { QrCode, Users, Clock, CheckCircle, DollarSign } from 'lucide-react';
import { useTables } from '../../hooks/api';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const TablesPage: React.FC = () => {
  const { user } = useAuth();
  const { data: tables, isLoading } = useTables(user?.restaurantId || '');
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'ordering': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'pending-verification': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'in-service': return <Users className="w-5 h-5 text-purple-500" />;
      case 'billed': return <DollarSign className="w-5 h-5 text-gray-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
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
  
  const getStatusText = (status: string) => {
    return status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };
  
  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Table Management</h1>
          <p className="text-gray-600">Monitor and manage table status in real-time</p>
        </div>
        <div className="flex space-x-4">
          <Button variant="outline">
            Add Table
          </Button>
          <Button>Table Layout</Button>
        </div>
      </div>
      
      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { status: 'available', label: 'Available', color: 'text-green-600' },
          { status: 'ordering', label: 'Ordering', color: 'text-blue-600' },
          { status: 'pending-verification', label: 'Pending', color: 'text-yellow-600' },
          { status: 'in-service', label: 'In Service', color: 'text-purple-600' },
          { status: 'billed', label: 'Billed', color: 'text-gray-600' }
        ].map((item) => (
          <Card key={item.status} padding="sm" className="text-center">
            <div className={`text-2xl font-bold ${item.color}`}>
              {tables?.filter(t => t.status === item.status).length || 0}
            </div>
            <div className="text-sm text-gray-600">{item.label}</div>
          </Card>
        ))}
      </div>
      
      {/* Tables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tables?.map((table) => (
          <Card key={table.id} className="relative">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Table {table.number}</h3>
                <p className="text-sm text-gray-600">{table.seats} seats</p>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(table.status)}
                <Badge variant={getStatusColor(table.status)}>
                  {getStatusText(table.status)}
                </Badge>
              </div>
            </div>
            
            {/* QR Code Section */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4 text-center">
              <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-2" />
              <p className="text-xs text-gray-600">QR Code: {table.qrCode}</p>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-2">
              {table.status === 'available' && (
                <Button variant="outline" size="sm" className="w-full">
                  Generate QR Code
                </Button>
              )}
              
              {table.status === 'pending-verification' && (
                <Button size="sm" className="w-full">
                  View Pending Order
                </Button>
              )}
              
              {table.status === 'in-service' && (
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    View Current Order
                  </Button>
                  <Button size="sm" className="w-full">
                    Mark as Ready to Bill
                  </Button>
                </div>
              )}
              
              {table.status === 'billed' && (
                <Button variant="outline" size="sm" className="w-full">
                  Clear Table
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
      
      {(!tables || tables.length === 0) && (
        <Card className="text-center py-12">
          <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tables configured</h3>
          <p className="text-gray-600 mb-4">Add tables to start managing your restaurant floor.</p>
          <Button>Add Your First Table</Button>
        </Card>
      )}
    </div>
  );
};