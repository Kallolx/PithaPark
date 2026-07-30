import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  Variant,
  CartItem,
  Order,
  UserProfile,
  SavedAddress,
  Coupon,
  ActivePage,
} from '../types';
import { products, availableCoupons } from '../data/products';
import { categories } from '../data/categories';

interface ShopContextType {
  // Navigation
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedCategory: string;
  setSelectedCategory: (slug: string) => void;
  selectedProductSlug: string | null;
  setSelectedProductSlug: (slug: string | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  navigateToCategory: (slug: string) => void;
  navigateToProduct: (slug: string) => void;
  navigateToOrderDetails: (id: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, variant?: Variant, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  deliveryLocation: 'dhaka_inside' | 'dhaka_outside';
  setDeliveryLocation: (location: 'dhaka_inside' | 'dhaka_outside') => void;
  deliveryFee: number;
  
  // Coupons
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  couponDiscountAmount: number;
  cartTotal: number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders
  orders: Order[];
  placeOrder: (
    deliveryAddress: SavedAddress,
    paymentMethod: 'cash_on_delivery' | 'bkash' | 'nagad' | 'rocket',
    deliveryOption: 'standard' | 'express',
    orderNotes?: string
  ) => Order;

  // Auth / User Profile
  user: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  savedAddresses: SavedAddress[];
  addSavedAddress: (address: Omit<SavedAddress, 'id'>) => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Page Navigation State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Search
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Cart State with LocalStorage
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mishthan_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mishthan_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  // Delivery Location (Dhaka inside 60 Tk vs Outside 120 Tk)
  const [deliveryLocation, setDeliveryLocation] = useState<'dhaka_inside' | 'dhaka_outside'>('dhaka_inside');
  const deliveryFee = deliveryLocation === 'dhaka_inside' ? 60 : 120;

  // Coupon State
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Wishlist with LocalStorage
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mishthan_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mishthan_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist', e);
    }
  }, [wishlist]);

  // Orders with LocalStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('mishthan_orders');
      if (saved) return JSON.parse(saved);
    } catch {}
    // Seed initial dummy sample order for demonstration if empty
    return [
      {
        id: 'BG-89214',
        createdAt: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
        items: [
          {
            productId: 'prod-roshogolla',
            productName: 'রসগোল্লা',
            variantName: '৫০০ গ্রাম',
            unitPrice: 320,
            quantity: 1,
            totalPrice: 320,
            thumbnail: 'https://images.unsplash.com/photo-1599785209707-a456fc1337cc?auto=format&fit=crop&q=80&w=600',
          },
          {
            productId: 'prod-misti-doi',
            productName: 'বগুড়ার ঐতিহ্যবাহী মিষ্টি দই',
            variantName: '১ কেজি মাটির সরা',
            unitPrice: 280,
            quantity: 1,
            totalPrice: 280,
            thumbnail: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600',
          },
        ],
        subtotal: 600,
        deliveryFee: 60,
        discountAmount: 60,
        totalAmount: 600,
        paymentMethod: 'bkash',
        paymentStatus: 'paid',
        deliveryAddress: {
          id: 'addr-1',
          name: 'তানজিলা রহমান',
          phone: '01712345678',
          division: 'ঢাকা',
          district: 'ঢাকা',
          area: 'ধানমন্ডি',
          address: 'রোড নম্বর ২৭, বাসা #৪৫/এ',
          isDefault: true,
        },
        deliveryOption: 'standard',
        status: 'প্রস্তুত করা হচ্ছে',
        estimatedDelivery: 'আজ বিকেল ৫:০০ টা',
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('mishthan_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders', e);
    }
  }, [orders]);

  // Auth User Profile
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('mishthan_user');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      name: 'অতিথি গ্রাহক',
      phone: '01700000000',
      email: 'customer@mishthan.bd',
      isLoggedIn: true,
    };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Saved Addresses
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>(() => {
    try {
      const saved = localStorage.getItem('mishthan_addresses');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'addr-default',
        name: 'তানজিলা রহমান',
        phone: '01712345678',
        division: 'ঢাকা',
        district: 'ঢাকা',
        area: 'ধানমন্ডি',
        address: 'রোড নম্বর ২৭, বাসা #৪৫/এ',
        landmark: 'রাপা প্লাজার সংলগ্ন',
        isDefault: true,
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('mishthan_addresses', JSON.stringify(savedAddresses));
    } catch (e) {
      console.error('Failed to save addresses', e);
    }
  }, [savedAddresses]);

  // Helpers Navigation
  const navigateToCategory = (slug: string) => {
    setSelectedCategory(slug);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProduct = (slug: string) => {
    setSelectedProductSlug(slug);
    setActivePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToOrderDetails = (id: string) => {
    setSelectedOrderId(id);
    setActivePage('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add to Cart
  const addToCart = (product: Product, variant?: Variant, quantity = 1, openDrawer = true) => {
    const chosenVariant = variant || product.variants[0];
    const cartItemId = `${product.id}-${chosenVariant.id}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            id: cartItemId,
            productId: product.id,
            product,
            variant: chosenVariant,
            quantity,
          },
        ];
      }
    });

    showToast(`"${product.name} (${chosenVariant.weightOrQuantity})" কার্টে যোগ করা হয়েছে!`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('পণ্যটি কার্ট থেকে সরানো হয়েছে');
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);

  const applyCoupon = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const found = availableCoupons.find((c) => c.code === normalized);

    if (!found) {
      return { success: false, message: 'অকার্যকর বা মেয়াদোত্তীর্ণ কুপন কোড' };
    }

    if (found.minOrderAmount && cartSubtotal < found.minOrderAmount) {
      return {
        success: false,
        message: `কুপনটি ব্যবহারের জন্য সর্বনিম্ন ৳${found.minOrderAmount} টাকার অর্ডার প্রয়োজন`,
      };
    }

    setAppliedCoupon(found);
    showToast(`"${found.code}" কুপন সফলভাবে যুক্ত হয়েছে!`);
    return { success: true, message: 'কুপন সফলভাবে যুক্ত হয়েছে!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('কুপন সরানো হয়েছে');
  };

  let couponDiscountAmount = 0;
  if (appliedCoupon) {
    const calculated = (cartSubtotal * appliedCoupon.discountPercentage) / 100;
    couponDiscountAmount = appliedCoupon.maxDiscount
      ? Math.min(calculated, appliedCoupon.maxDiscount)
      : calculated;
  }

  const cartTotal = Math.max(0, cartSubtotal - couponDiscountAmount + deliveryFee);

  // Wishlist
  const toggleWishlist = (productId: string) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (wishlist.includes(productId)) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`"${targetProduct?.name || 'পণ্য'}" উইশলিস্ট থেকে সরানো হয়েছে`);
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`"${targetProduct?.name || 'পণ্য'}" উইশলিস্টে সেভ করা হয়েছে!`);
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Order Placement
  const placeOrder = (
    deliveryAddress: SavedAddress,
    paymentMethod: 'cash_on_delivery' | 'bkash' | 'nagad' | 'rocket',
    deliveryOption: 'standard' | 'express',
    orderNotes?: string
  ): Order => {
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      id: `BG-${orderNum}`,
      createdAt: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: cart.map((ci) => ({
        productId: ci.productId,
        productName: ci.product.name,
        variantName: ci.variant.name,
        unitPrice: ci.variant.price,
        quantity: ci.quantity,
        totalPrice: ci.variant.price * ci.quantity,
        thumbnail: ci.product.thumbnail,
      })),
      subtotal: cartSubtotal,
      deliveryFee,
      discountAmount: couponDiscountAmount,
      totalAmount: cartTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash_on_delivery' ? 'pending' : 'paid',
      deliveryAddress,
      deliveryOption,
      orderNotes,
      status: 'অর্ডার গ্রহণ করা হয়েছে',
      estimatedDelivery: deliveryOption === 'express' ? 'আজ ২-৩ ঘণ্টার মধ্যে' : 'আগামীকাল বিকেল ৫:০০ টা',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    clearCart();
    setActivePage('order-confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`অর্ডার #${newOrder.id} সফলভাবে সম্পন্ন হয়েছে!`);
    return newOrder;
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUser((prev) => {
      const updated = { ...prev, ...profile };
      localStorage.setItem('mishthan_user', JSON.stringify(updated));
      return updated;
    });
    showToast('প্রোফাইল তথ্য আপডেট করা হয়েছে');
  };

  const addSavedAddress = (addressData: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = {
      ...addressData,
      id: `addr-${Date.now()}`,
    };
    setSavedAddresses((prev) => [...prev, newAddr]);
    showToast('নতুন ঠিকানা সেভ করা হয়েছে');
  };

  return (
    <ShopContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedCategory,
        setSelectedCategory,
        selectedProductSlug,
        setSelectedProductSlug,
        selectedOrderId,
        setSelectedOrderId,
        navigateToCategory,
        navigateToProduct,
        navigateToOrderDetails,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        deliveryLocation,
        setDeliveryLocation,
        deliveryFee,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        couponDiscountAmount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        placeOrder,
        user,
        updateUserProfile,
        isAuthModalOpen,
        setIsAuthModalOpen,
        savedAddresses,
        addSavedAddress,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
