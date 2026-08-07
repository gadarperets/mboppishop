export interface Seller {
  id: string;
  name: string;
  handle: string;
  location: string;
  bio: string;
  longBio: string;
  rating: number;
  reviewCount: number;
  joinedYear: number;
  avatarColor: string;
  initials: string;
  verified: boolean;
  specialty: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  price: number;
  oldPrice?: number;
  image: string;
  photos?: string[];
  description: string;
  details: string[];
  sellerId: string;
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  materials: string;
  colors: string[];
  sizes?: string[];
  warranty?: string;
  vendorCommission?: number;
  shippingFees?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  tagline: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// ── Option C: Auth ──
export type UserRole = "customer" | "seller" | "boutique" | "vendor";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  sellerId?: string;
  avatarColor: string;
  initials: string;
  joinedDate: string;
  country: string;
  // Boutique-specific
  boutiqueName?: string;
  ownerContact?: string;
  boutiqueLocation?: string;
  // Vendor-specific
  affiliationCode?: string;
}

// ── Option B: Reviews ──
export interface Review {
  id: string;
  productId: string;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

// ── Option E: Orders & SebPay ──
export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "pending" | "processing" | "succeeded" | "failed";

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  sellerId: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
  trackingNumber?: string;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  postalCode: string;
  city: string;
  email: string;
  phone?: string;
}

export interface SebPayTransaction {
  id: string;
  orderId: string;
  amount: number;
  status: PaymentStatus;
  cardLast4: string;
  cardBrand: string;
  createdAt: string;
}
