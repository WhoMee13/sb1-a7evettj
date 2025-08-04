import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Users, QrCode, ChefHat, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <UtensilsCrossed className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold text-gray-900">RestaurantOS</span>
            </div>
            <div className="space-x-4">
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/create-restaurant">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Streamline Your
            <span className="text-orange-500"> Restaurant</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Complete restaurant management solution with QR ordering, staff management, 
            real-time analytics, and seamless customer experience.
          </p>
          <div className="space-x-4">
            <Link to="/create-restaurant">
              <Button size="lg">Start Your Restaurant</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg">Staff Login</Button>
            </Link>
          </div>
        </div>
        
        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="text-center">
            <QrCode className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">QR Code Ordering</h3>
            <p className="text-gray-600 text-sm">
              Customers scan QR codes to view menus and place orders directly from their table.
            </p>
          </Card>
          
          <Card className="text-center">
            <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Staff Management</h3>
            <p className="text-gray-600 text-sm">
              Manage waiters, chefs, and accountants with role-based access and permissions.
            </p>
          </Card>
          
          <Card className="text-center">
            <ChefHat className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Kitchen Management</h3>
            <p className="text-gray-600 text-sm">
              Real-time order management for kitchen staff with status tracking and updates.
            </p>
          </Card>
          
          <Card className="text-center">
            <Shield className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Admin Control</h3>
            <p className="text-gray-600 text-sm">
              Complete administrative control with analytics, reporting, and business insights.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};