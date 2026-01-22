
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviewsCount: number;
  sellerId: string;
  stock: number;
  videoUrl?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isSeller: boolean;
  contact?: string;
}

export interface UserAccount extends User {
  password?: string;
  loginAttempts?: number;
  isLocked?: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  currency: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  transactionId: string;
}

export type Currency = {
  code: string;
  symbol: string;
  rate: number;
};

export type View = 'home' | 'sell' | 'cart' | 'product-detail' | 'studios' | 'maps' | 'deals' | 'gift-cards' | 'checkout' | 'orders';

export interface AIResult {
  type: 'image' | 'video' | 'text';
  url?: string;
  content?: string;
}
