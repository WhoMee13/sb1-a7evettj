import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Restaurant, User, MenuItem, Table, Order, RestaurantCreationData, LoginData, WorkerCreationData, MenuItemData } from '../types';

// Mock data
const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Bella Vista Restaurant',
    email: 'owner@bellavista.com',
    phone: '+1234567890',
    address: '123 Main Street, Downtown',
    cuisine: 'Italian',
    description: 'Authentic Italian cuisine with a modern twist',
    ownerName: 'Marco Rossi',
    status: 'pending',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Sakura Sushi',
    email: 'info@sakurasushi.com',
    phone: '+1234567891',
    address: '456 Oak Avenue, Midtown',
    cuisine: 'Japanese',
    description: 'Fresh sushi and traditional Japanese dishes',
    ownerName: 'Hiroshi Tanaka',
    status: 'approved',
    createdAt: new Date('2024-01-10')
  }
];

const mockUsers: User[] = [
  { id: '1', name: 'Super Admin', email: 'admin@system.com', role: 'super-admin' },
  { id: '2', name: 'Marco Rossi', email: 'owner@bellavista.com', role: 'restaurant-admin', restaurantId: '2' },
  { id: '3', name: 'John Waiter', email: 'john@bellavista.com', role: 'waiter', restaurantId: '2', phone: '+1234567892' },
  { id: '4', name: 'Chef Maria', email: 'maria@bellavista.com', role: 'chef', restaurantId: '2', phone: '+1234567893' }
];

const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
    price: 14.99,
    category: 'Pizza',
    available: true,
    restaurantId: '2'
  },
  {
    id: '2',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with caesar dressing and parmesan',
    price: 9.99,
    category: 'Salads',
    available: true,
    restaurantId: '2'
  },
  {
    id: '3',
    name: 'Tiramisu',
    description: 'Traditional Italian dessert with coffee and mascarpone',
    price: 7.99,
    category: 'Desserts',
    available: false,
    restaurantId: '2'
  }
];

const mockTables: Table[] = [
  { id: '1', number: 1, seats: 2, status: 'available', qrCode: 'QR1', restaurantId: '2' },
  { id: '2', number: 2, seats: 4, status: 'ordering', qrCode: 'QR2', restaurantId: '2' },
  { id: '3', number: 3, seats: 6, status: 'pending-verification', qrCode: 'QR3', restaurantId: '2', currentOrderId: '1' },
  { id: '4', number: 4, seats: 4, status: 'in-service', qrCode: 'QR4', restaurantId: '2' },
  { id: '5', number: 5, seats: 2, status: 'billed', qrCode: 'QR5', restaurantId: '2' }
];

const mockOrders: Order[] = [
  {
    id: '1',
    tableId: '3',
    tableNumber: 3,
    items: [
      { id: '1', menuItemId: '1', name: 'Margherita Pizza', price: 14.99, quantity: 2 },
      { id: '2', menuItemId: '2', name: 'Caesar Salad', price: 9.99, quantity: 1 }
    ],
    status: 'pending-verification',
    total: 39.97,
    createdAt: new Date(),
    customerNote: 'Please make pizza extra crispy'
  }
];

// Mock API functions
const mockDelay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export const useRestaurants = () => {
  return useQuery({
    queryKey: ['restaurants'],
    queryFn: async () => {
      await mockDelay();
      return mockRestaurants;
    }
  });
};

export const useCreateRestaurant = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: RestaurantCreationData) => {
      await mockDelay();
      const newRestaurant: Restaurant = {
        id: Date.now().toString(),
        ...data,
        status: 'pending',
        createdAt: new Date()
      };
      mockRestaurants.push(newRestaurant);
      return newRestaurant;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurants'] });
    }
  });
};

export const useApproveRestaurant = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: 'approved' | 'rejected' }) => {
      await mockDelay();
      const restaurant = mockRestaurants.find(r => r.id === id);
      if (restaurant) {
        restaurant.status = status;
      }
      return restaurant;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurants'] });
    }
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginData) => {
      await mockDelay();
      const user = mockUsers.find(u => u.email === data.email);
      if (!user) throw new Error('User not found');
      return user;
    }
  });
};

export const useMenuItems = (restaurantId: string) => {
  return useQuery({
    queryKey: ['menu-items', restaurantId],
    queryFn: async () => {
      await mockDelay();
      return mockMenuItems.filter(item => item.restaurantId === restaurantId);
    }
  });
};

export const useCreateMenuItem = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ restaurantId, data }: { restaurantId: string; data: MenuItemData }) => {
      await mockDelay();
      const newItem: MenuItem = {
        id: Date.now().toString(),
        ...data,
        restaurantId
      };
      mockMenuItems.push(newItem);
      return newItem;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['menu-items', variables.restaurantId] });
    }
  });
};

export const useTables = (restaurantId: string) => {
  return useQuery({
    queryKey: ['tables', restaurantId],
    queryFn: async () => {
      await mockDelay();
      return mockTables.filter(table => table.restaurantId === restaurantId);
    }
  });
};

export const useOrders = (restaurantId: string) => {
  return useQuery({
    queryKey: ['orders', restaurantId],
    queryFn: async () => {
      await mockDelay();
      return mockOrders;
    }
  });
};

export const useVerifyOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ orderId, userId }: { orderId: string; userId: string }) => {
      await mockDelay();
      const order = mockOrders.find(o => o.id === orderId);
      if (order) {
        order.status = 'verified';
        order.verifiedAt = new Date();
        order.verifiedBy = userId;
      }
      return order;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['tables'] });
    }
  });
};

export const useWorkers = (restaurantId: string) => {
  return useQuery({
    queryKey: ['workers', restaurantId],
    queryFn: async () => {
      await mockDelay();
      return mockUsers.filter(user => user.restaurantId === restaurantId && user.role !== 'restaurant-admin');
    }
  });
};

export const useCreateWorker = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ restaurantId, data }: { restaurantId: string; data: WorkerCreationData }) => {
      await mockDelay();
      const newWorker: User = {
        id: Date.now().toString(),
        ...data,
        restaurantId
      };
      mockUsers.push(newWorker);
      return newWorker;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['workers', variables.restaurantId] });
    }
  });
};