import { z } from 'zod';

// User roles
export type UserRole = 'super-admin' | 'restaurant-admin' | 'local-admin' | 'waiter' | 'chef' | 'accountant';

// Restaurant creation schema
export const restaurantCreationSchema = z.object({
  name: z.string().min(2, 'Restaurant name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  cuisine: z.string().min(2, 'Cuisine type is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  ownerName: z.string().min(2, 'Owner name is required'),
  logo: z.string().optional()
});

export type RestaurantCreationData = z.infer<typeof restaurantCreationSchema>;

// Login schema
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export type LoginData = z.infer<typeof loginSchema>;

// Worker creation schema
export const workerCreationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  role: z.enum(['waiter', 'chef', 'accountant', 'local-admin'] as const),
  phone: z.string().min(10, 'Phone number is required')
});

export type WorkerCreationData = z.infer<typeof workerCreationSchema>;

// Menu item schema
export const menuItemSchema = z.object({
  name: z.string().min(2, 'Item name is required'),
  description: z.string().min(5, 'Description is required'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
  available: z.boolean().default(true),
  image: z.string().optional()
});

export type MenuItemData = z.infer<typeof menuItemSchema>;

// Types
export interface Restaurant {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  cuisine: string;
  description: string;
  ownerName: string;
  logo?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  restaurantId?: string;
  phone?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  image?: string;
  restaurantId: string;
}

export interface Table {
  id: string;
  number: number;
  seats: number;
  status: 'available' | 'ordering' | 'pending-verification' | 'in-service' | 'billed';
  qrCode: string;
  restaurantId: string;
  currentOrderId?: string;
}

export interface Order {
  id: string;
  tableId: string;
  tableNumber: number;
  items: OrderItem[];
  status: 'pending-verification' | 'verified' | 'preparing' | 'ready' | 'served' | 'paid';
  total: number;
  createdAt: Date;
  verifiedAt?: Date;
  verifiedBy?: string;
  customerNote?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

export type TableStatus = Table['status'];
export type OrderStatus = Order['status'];