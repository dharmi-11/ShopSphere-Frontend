export type UserRole = "USER" | "ADMIN";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId?: string | null;
  category?: Category | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductListResponse {
  total: number;
  items: Product[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string | null;
  address?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface CartItemSummary {
  id: string;
  quantity: number;
  productId: string;
  lineTotal: number;
  product: Product;
}

export interface CartResponse {
  totalItems: number;
  subtotal: number;
  items: CartItemSummary[];
}

export interface OrderItem {
  id: string;
  productId?: string | null;
  productName: string;
  productImageUrl: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  userId: string;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  subtotal: number;
  total: number;
  shippingAddress: string;
  paymentMethod: string;
  notes?: string | null;
  createdAt: string;
  items: OrderItem[];
}

export interface AdminOverview {
  counts: {
    users: number;
    products: number;
    orders: number;
  };
  totalRevenue: number;
  recentOrders: Order[];
  lowStockProducts: Product[];
}
