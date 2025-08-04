import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Home, Users, BookOpen, QrCode, ClipboardList, BarChart3, LogOut, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const getNavItems = () => {
    const baseItems = [
      { name: 'Dashboard', href: '/dashboard', icon: Home }
    ];
    
    if (user?.role === 'super-admin') {
      return [
        { name: 'Restaurants', href: '/admin/restaurants', icon: UtensilsCrossed }
      ];
    }
    
    if (user?.role === 'restaurant-admin' || user?.role === 'local-admin') {
      return [
        ...baseItems,
        { name: 'Workers', href: '/dashboard/workers', icon: Users },
        { name: 'Menu', href: '/dashboard/menu', icon: BookOpen },
        { name: 'Tables', href: '/dashboard/tables', icon: QrCode },
        { name: 'Orders', href: '/dashboard/orders', icon: ClipboardList },
        { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 }
      ];
    }
    
    if (user?.role === 'waiter') {
      return [
        ...baseItems,
        { name: 'Tables', href: '/dashboard/tables', icon: QrCode },
        { name: 'Orders', href: '/dashboard/orders', icon: ClipboardList }
      ];
    }
    
    if (user?.role === 'chef') {
      return [
        ...baseItems,
        { name: 'Kitchen Orders', href: '/dashboard/orders', icon: ClipboardList }
      ];
    }
    
    if (user?.role === 'accountant') {
      return [
        ...baseItems,
        { name: 'Orders', href: '/dashboard/orders', icon: ClipboardList },
        { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 }
      ];
    }
    
    return baseItems;
  };
  
  const navItems = getNavItems();
  
  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <UtensilsCrossed className="h-8 w-8 text-orange-500" />
            <span className="text-xl font-bold text-gray-900">RestaurantOS</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center space-x-2 px-6 py-4 border-b">
            <UtensilsCrossed className="h-8 w-8 text-orange-500" />
            <span className="text-xl font-bold text-gray-900">RestaurantOS</span>
          </div>
          
          {/* User info */}
          <div className="px-6 py-4 border-b">
            <div className="text-sm font-medium text-gray-900">{user?.name}</div>
            <div className="text-xs text-gray-500 capitalize">{user?.role?.replace('-', ' ')}</div>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-6 py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-100 text-orange-900'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          
          {/* Logout */}
          <div className="px-6 py-4 border-t">
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start"
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </div>
      
      {/* Main content padding for mobile */}
      <div className="lg:hidden h-16" />
    </>
  );
};