import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';
import { toast } from 'react-toastify';
import { loginSchema, LoginData } from '../types';
import { useLogin } from '../hooks/api';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useLogin();
  const { login: setAuthUser } = useAuth();
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
    resolver: zodResolver(loginSchema)
  });
  
  const onSubmit = async (data: LoginData) => {
    try {
      const user = await login.mutateAsync(data);
      setAuthUser(user);
      
      // Redirect based on role
      if (user.role === 'super-admin') {
        navigate('/admin/restaurants');
      } else {
        navigate('/dashboard');
      }
      
      toast.success(`Welcome back, ${user.name}!`);
    } catch (error) {
      toast.error('Invalid credentials');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <UtensilsCrossed className="h-12 w-12 text-orange-500" />
            <span className="text-3xl font-bold text-gray-900">RestaurantOS</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Please sign in to your account</p>
        </div>
        
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Email"
              type="email"
              {...register('email')}
              error={errors.email?.message}
              placeholder="Enter your email"
            />
            
            <Input
              label="Password"
              type="password"
              {...register('password')}
              error={errors.password?.message}
              placeholder="Enter your password"
            />
            
            <Button
              type="submit"
              loading={login.isPending}
              className="w-full"
            >
              Sign In
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have a restaurant?{' '}
              <Link to="/create-restaurant" className="text-orange-500 hover:text-orange-600 font-medium">
                Create one here
              </Link>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              <Link to="/" className="hover:text-gray-700">
                Back to Home
              </Link>
            </p>
          </div>
        </Card>
        
        {/* Demo Credentials */}
        <Card className="mt-6" padding="sm">
          <h3 className="font-semibold text-gray-900 mb-2">Demo Credentials:</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>Super Admin:</strong> admin@system.com / password</p>
            <p><strong>Restaurant Admin:</strong> owner@bellavista.com / password</p>
            <p><strong>Waiter:</strong> john@bellavista.com / password</p>
            <p><strong>Chef:</strong> maria@bellavista.com / password</p>
          </div>
        </Card>
      </div>
    </div>
  );
};