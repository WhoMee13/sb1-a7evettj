import React from 'react';
import { Check, X, Clock, Eye } from 'lucide-react';
import { toast } from 'react-toastify';
import { useRestaurants, useApproveRestaurant } from '../../hooks/api';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Restaurant } from '../../types';

export const RestaurantsPage: React.FC = () => {
  const { data: restaurants, isLoading } = useRestaurants();
  const approveRestaurant = useApproveRestaurant();
  
  const handleApproval = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await approveRestaurant.mutateAsync({ id, status });
      toast.success(`Restaurant ${status} successfully!`);
    } catch (error) {
      toast.error('Failed to update restaurant status');
    }
  };
  
  const getStatusBadge = (status: Restaurant['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'approved':
        return <Badge variant="success"><Check className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge variant="error"><X className="w-3 h-3 mr-1" />Rejected</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };
  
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
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Restaurant Applications</h1>
        <p className="text-gray-600">Review and approve restaurant creation requests</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {restaurants?.map((restaurant) => (
          <Card key={restaurant.id}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
                <p className="text-gray-600">{restaurant.cuisine} Cuisine</p>
              </div>
              {getStatusBadge(restaurant.status)}
            </div>
            
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm font-medium text-gray-700">Owner</p>
                <p className="text-gray-600">{restaurant.ownerName}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700">Contact</p>
                <p className="text-gray-600">{restaurant.email}</p>
                <p className="text-gray-600">{restaurant.phone}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700">Address</p>
                <p className="text-gray-600">{restaurant.address}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700">Description</p>
                <p className="text-gray-600 text-sm">{restaurant.description}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-700">Applied</p>
                <p className="text-gray-600 text-sm">
                  {new Date(restaurant.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {restaurant.status === 'pending' && (
              <div className="flex space-x-3">
                <Button
                  variant="primary"
                  onClick={() => handleApproval(restaurant.id, 'approved')}
                  loading={approveRestaurant.isPending}
                  className="flex-1"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleApproval(restaurant.id, 'rejected')}
                  loading={approveRestaurant.isPending}
                  className="flex-1"
                >
                  <X className="w-4 h-4 mr-2" />
                  Reject
                </Button>
              </div>
            )}
            
            {restaurant.status !== 'pending' && (
              <Button variant="outline" className="w-full">
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            )}
          </Card>
        ))}
      </div>
      
      {restaurants?.length === 0 && (
        <Card className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No restaurant applications</h3>
          <p className="text-gray-600">New restaurant creation requests will appear here.</p>
        </Card>
      )}
    </div>
  );
};