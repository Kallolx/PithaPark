export interface Variant {
  id: string;
  name: string; // e.g., '২৫০ গ্রাম', '৫০০ গ্রাম', '১ কেজি', '৬ পিস', '১২ পিস'
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  weightOrQuantity: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  iconName: string;
  productCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  fullDescription: string;
  basePrice: number;
  compareAtPrice?: number;
  images: string[];
  thumbnail: string;
  variants: Variant[];
  stock: number;
  availability: 'in_stock' | 'low_stock' | 'out_of_stock';
  ingredients: string[];
  storageInstructions: string;
  shelfLife: string;
  deliveryNotes: string;
  tags: string[];
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  discount?: string; // e.g. "১০% ছাড়"
  relatedProductIds?: string[];
}

export interface CartItem {
  id: string; // unique cart item id (product.id + variant.id)
  productId: string;
  product: Product;
  variant: Variant;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  name: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  address: string;
  landmark?: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  thumbnail: string;
}

export type OrderStatus =
  | 'অর্ডার গ্রহণ করা হয়েছে'
  | 'প্রস্তুত করা হচ্ছে'
  | 'ডেলিভারির জন্য প্রস্তুত'
  | 'পথে আছে'
  | 'পৌঁছে দেওয়া হয়েছে'
  | 'বাতিল হয়েছে';

export interface Order {
  id: string; // e.g. "BG-89214"
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discountAmount: number;
  totalAmount: number;
  paymentMethod: 'cash_on_delivery' | 'bkash' | 'nagad' | 'rocket';
  paymentStatus: 'pending' | 'paid';
  deliveryAddress: SavedAddress;
  deliveryOption: 'standard' | 'express';
  orderNotes?: string;
  status: OrderStatus;
  estimatedDelivery: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email?: string;
  isLoggedIn: boolean;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  maxDiscount?: number;
  minOrderAmount?: number;
  description: string;
}

export type ActivePage =
  | 'home'
  | 'products'
  | 'category'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'orders'
  | 'profile'
  | 'wishlist'
  | 'offers';
