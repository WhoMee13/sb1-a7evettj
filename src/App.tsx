import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Layout } from './components/layout/Layout';
import { useAuth } from './hooks/useAuth';

// Pages
import { HomePage } from './pages/HomePage';
import { CreateRestaurantPage } from './pages/CreateRestaurantPage';
import { LoginPage } from './pages/LoginPage';
import { RestaurantsPage } from './pages/admin/RestaurantsPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { WorkersPage } from './pages/dashboard/WorkersPage';
import { MenuPage } from './pages/dashboard/MenuPage';
import { TablesPage } from './pages/dashboard/TablesPage';
import { OrdersPage } from './pages/dashboard/OrdersPage';
import { OrderingPage } from './pages/customer/OrderingPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({ 
  children, 
  allowedRoles 
}) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/create-restaurant" element={<CreateRestaurantPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/order/:tableId" element={<OrderingPage />} />
            
            {/* Protected Routes */}
            <Route path="/" element={<Layout />}>
              {/* Super Admin Routes */}
              <Route
                path="/admin/restaurants"
                element={
                  <ProtectedRoute allowedRoles={['super-admin']}>
                    <RestaurantsPage />
                  </ProtectedRoute>
                }
              />
              
              {/* Dashboard Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/dashboard/workers"
                element={
                  <ProtectedRoute allowedRoles={['restaurant-admin', 'local-admin']}>
                    <WorkersPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/dashboard/menu"
                element={
                  <ProtectedRoute allowedRoles={['restaurant-admin', 'local-admin']}>
                    <MenuPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/dashboard/tables"
                element={
                  <ProtectedRoute allowedRoles={['restaurant-admin', 'local-admin', 'waiter']}>
                    <TablesPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/dashboard/orders"
                element={
                  <ProtectedRoute allowedRoles={['restaurant-admin', 'local-admin', 'waiter', 'chef', 'accountant']}>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/dashboard/reports"
                element={
                  <ProtectedRoute allowedRoles={['restaurant-admin', 'local-admin', 'accountant']}>
                    <div className="p-6">
                      <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                      <p className="text-gray-600">Coming soon...</p>
                    </div>
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
          
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;