import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { menuItemSchema, MenuItemData } from '../../types';
import { useMenuItems, useCreateMenuItem } from '../../hooks/api';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const MenuPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { user } = useAuth();
  const { data: menuItems, isLoading } = useMenuItems(user?.restaurantId || '');
  const createMenuItem = useCreateMenuItem();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<MenuItemData>({
    resolver: zodResolver(menuItemSchema)
  });
  
  const categories = [...new Set(menuItems?.map(item => item.category) || [])];
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems?.filter(item => item.category === selectedCategory);
  
  const onSubmit = async (data: MenuItemData) => {
    try {
      await createMenuItem.mutateAsync({ restaurantId: user?.restaurantId || '', data });
      toast.success('Menu item added successfully!');
      setShowAddForm(false);
      reset();
    } catch (error) {
      toast.error('Failed to add menu item');
    }
  };
  
  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-600">Manage your restaurant's menu items and categories</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Menu Item
        </Button>
      </div>
      
      {/* Category Filter */}
      <div className="flex space-x-2 overflow-x-auto">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Items ({menuItems?.length || 0})
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category} ({menuItems?.filter(item => item.category === category).length || 0})
          </button>
        ))}
      </div>
      
      {/* Add Menu Item Form */}
      {showAddForm && (
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Add New Menu Item</h3>
            <Button variant="ghost" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Item Name"
                {...register('name')}
                error={errors.name?.message}
                placeholder="Margherita Pizza"
              />
              
              <Input
                label="Price"
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                error={errors.price?.message}
                placeholder="14.99"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Category"
                {...register('category')}
                error={errors.category?.message}
                placeholder="Pizza, Salads, Desserts, etc."
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Availability
                </label>
                <div className="flex items-center space-x-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      {...register('available')}
                      value="true"
                      className="mr-2"
                    />
                    Available
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      {...register('available')}
                      value="false"
                      className="mr-2"
                    />
                    Unavailable
                  </label>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                {...register('description')}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Describe the dish, ingredients, and any special preparation..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>
            
            <div className="flex space-x-4">
              <Button type="submit" loading={createMenuItem.isPending}>
                Add Menu Item
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}
      
      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems?.map((item) => (
          <Card key={item.id}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-green-600">
                  ${item.price.toFixed(2)}
                </span>
                {item.available ? (
                  <Badge variant="success">
                    <Eye className="w-3 h-3 mr-1" />
                    Available
                  </Badge>
                ) : (
                  <Badge variant="error">
                    <EyeOff className="w-3 h-3 mr-1" />
                    Unavailable
                  </Badge>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{item.description}</p>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button variant="ghost" size="sm" className="flex-1">
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {(!filteredItems || filteredItems.length === 0) && (
        <Card className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {selectedCategory === 'all' ? 'No menu items yet' : `No items in ${selectedCategory}`}
          </h3>
          <p className="text-gray-600 mb-4">
            {selectedCategory === 'all' 
              ? 'Add your first menu item to get started.'
              : 'Try selecting a different category or add new items.'
            }
          </p>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Menu Item
          </Button>
        </Card>
      )}
    </div>
  );
};