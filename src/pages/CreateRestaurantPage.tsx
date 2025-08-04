import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { UtensilsCrossed, Upload } from 'lucide-react';
import { toast } from 'react-toastify';
import { restaurantCreationSchema, RestaurantCreationData } from '../types';
import { useCreateRestaurant } from '../hooks/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const CreateRestaurantPage: React.FC = () => {
  const navigate = useNavigate();
  const createRestaurant = useCreateRestaurant();
  
  const { register, handleSubmit, formState: { errors } } = useForm<RestaurantCreationData>({
    resolver: zodResolver(restaurantCreationSchema)
  });
  
  const onSubmit = async (data: RestaurantCreationData) => {
    try {
      await createRestaurant.mutateAsync(data);
      toast.success('Restaurant creation request submitted! Please wait for admin approval.');
      navigate('/');
    } catch (error) {
      toast.error('Failed to submit restaurant creation request');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold text-gray-900">RestaurantOS</span>
            </Link>
            <Link to="/login">
              <Button variant="ghost">Back to Login</Button>
            </Link>
          </div>
        </div>
      </nav>
      
      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Restaurant</h1>
          <p className="text-gray-600">Fill out the form below to submit your restaurant for approval</p>
        </div>
        
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Restaurant Name"
                {...register('name')}
                error={errors.name?.message}
                placeholder="Bella Vista Restaurant"
              />
              
              <Input
                label="Cuisine Type"
                {...register('cuisine')}
                error={errors.cuisine?.message}
                placeholder="Italian, Japanese, etc."
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="owner@restaurant.com"
              />
              
              <Input
                label="Phone Number"
                {...register('phone')}
                error={errors.phone?.message}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <Input
              label="Address"
              {...register('address')}
              error={errors.address?.message}
              placeholder="123 Main Street, City, State"
            />
            
            <Input
              label="Owner Name"
              {...register('ownerName')}
              error={errors.ownerName?.message}
              placeholder="John Doe"
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                {...register('description')}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Describe your restaurant, cuisine, atmosphere, and what makes it special..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Restaurant Logo (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Upload your restaurant logo</p>
                <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 2MB</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                type="submit"
                loading={createRestaurant.isPending}
                className="flex-1"
              >
                Submit for Approval
              </Button>
              <Link to="/" className="flex-1">
                <Button variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};