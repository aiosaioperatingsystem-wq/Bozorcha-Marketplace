export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  rating: number;
  salesCount: number;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Used to dynamically map Lucide Icons
  color: string; // Tailwind class background/text color
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Kutilmoqda' | 'Tashilmoqda' | 'Yetkazildi' | 'Bekor qilindi';

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  paymentMethod: string;
  orderDate: string;
  status: OrderStatus;
}

export interface UserProfile {
  name: string;
  phone: string;
  address: string;
  balance: number;
  isDarkMode: boolean;
}
