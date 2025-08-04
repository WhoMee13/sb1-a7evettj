import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Mail, Phone, UserCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import { workerCreationSchema, WorkerCreationData } from '../../types';
import { useWorkers, useCreateWorker } from '../../hooks/api';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const WorkersPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const { user } = useAuth();
  const { data: workers, isLoading } = useWorkers(user?.restaurantId || '');
  const createWorker = useCreateWorker();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<WorkerCreationData>({
    resolver: zodResolver(workerCreationSchema)
  });
  
  const onSubmit = async (data: WorkerCreationData) => {
    try {
      await createWorker.mutateAsync({ restaurantId: user?.restaurantId || '', data });
      toast.success('Worker added successfully!');
      setShowAddForm(false);
      reset();
    } catch (error) {
      toast.error('Failed to add worker');
    }
  };
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'waiter': return 'info';
      case 'chef': return 'success';
      case 'accountant': return 'warning';
      case 'local-admin': return 'error';
      default: return 'default';
    }
  };
  
  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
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
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600">Manage your restaurant staff and their roles</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Staff Member
        </Button>
      </div>
      
      {/* Add Worker Form */}
      {showAddForm && (
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Add New Staff Member</h3>
            <Button variant="ghost" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                {...register('name')}
                error={errors.name?.message}
                placeholder="John Doe"
              />
              
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="john@restaurant.com"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                {...register('phone')}
                error={errors.phone?.message}
                placeholder="+1 (555) 123-4567"
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  {...register('role')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="">Select a role</option>
                  <option value="waiter">Waiter</option>
                  <option value="chef">Chef</option>
                  <option value="accountant">Accountant</option>
                  <option value="local-admin">Local Admin</option>
                </select>
                {errors.role && (
                  <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
                )}
              </div>
            </div>
            
            <div className="flex space-x-4">
              <Button type="submit" loading={createWorker.isPending}>
                Add Staff Member
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}
      
      {/* Workers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workers?.map((worker) => (
          <Card key={worker.id}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 rounded-full p-2">
                  <UserCheck className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                  <Badge variant={getRoleColor(worker.role)}>
                    {worker.role.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <span>{worker.email}</span>
              </div>
              {worker.phone && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{worker.phone}</span>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                Edit
              </Button>
              <Button variant="ghost" size="sm" className="flex-1">
                Remove
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {(!workers || workers.length === 0) && (
        <Card className="text-center py-12">
          <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No staff members yet</h3>
          <p className="text-gray-600 mb-4">Add your first staff member to get started.</p>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Staff Member
          </Button>
        </Card>
      )}
    </div>
  );
};