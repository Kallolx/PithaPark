# Agent Project Guidelines - মিষ্টিঘর (Mishthan) E-Commerce Platform

## 1. Project Overview & Business Purpose
This repository powers a complete, production-ready mobile-first Bengali e-commerce platform for an authentic Bangladeshi sweets and snacks brand ("মিষ্টিঘর"). The goal is to provide a warm, premium, easy-to-use storefront for online orders of traditional Bengali sweets, sweet yogurt (মিষ্টি দই), savory snacks (নাস্তা), gift boxes, and event packages across Bangladesh.

---

## 2. Core Functional Directives & Strict Architectural Rules

### Rule 1: Product Data Separation
- **Data Source File**: All product data MUST be stored exclusively in `/src/data/products.ts` and category data in `/src/data/categories.ts`.
- **Zero Hardcoding**: Never define product arrays or inline mock product objects directly inside page files (`App.tsx`, `HomePage.tsx`, `ProductPage.tsx`, etc.).
- **Dataset Scale**: Exactly 5 main categories, with EXACTLY 4 sample products assigned to each category (total 20 realistic products).

### Rule 2: Product Card Requirements (Strict)
- **NO Ratings**: Product cards MUST NOT show review star icons, rating numbers, or review counts.
- **Dual Buttons**: Every product card must include BOTH:
  1. A small secondary cart icon button (quick add default variant to cart with feedback)
  2. A primary "কিনুন" (Buy) button (navigates or opens variant selector / proceeds to purchase)

### Rule 3: Customer Language & Micro-copy
- **Natural Bengali Only**: All user-visible labels, headers, buttons, error messages, toast messages, and placeholders MUST be in authentic, fluent Bengali.
- **No Machine Translation Defects**: Avoid awkward direct English translations. Use standard Bangladeshi e-commerce terms:
  - Add to Cart: `কার্টে যোগ করুন`
  - Buy Now: `এখনই কিনুন` or `কিনুন`
  - Checkout: `চেকআউট করুন` or `অর্ডার নিশ্চিত করুন`
  - Search Placeholder: `আজ কী খুঁজছেন?`
  - In Stock: `স্টকে আছে`
  - Out of Stock: `স্টকে নেই`

### Rule 4: Logo Placeholder Enforcement
- Do NOT introduce an unrequested custom graphic or brand logo image.
- Every logo slot MUST render a standardized box containing: **"লোগো এখানে"**.

### Rule 5: Mobile Navigation
- On mobile viewports, always show a fixed dark charcoal bottom bar with 5 items:
  1. `হোম` (Home)
  2. `ক্যাটাগরি` (Categories)
  3. `কার্ট` (Cart with dynamic count badge)
  4. `অফার` (Offers)
  5. `প্রোফাইল` (Profile)
- Hide bottom navigation strictly on checkout and order confirmation screens to maximize checkout conversion focus.

---

## 3. Required Pages & Features
1. **Home Page (`/`)**: Hero banner ("ঐতিহ্যের স্বাদ, প্রতিটি মুহূর্তে মিষ্টতা"), Trust highlights (খাঁটি উপকরণ, উন্নত মান, ইত্যাদি), Category tiles, Best sellers grid, Featured collection, Popular snacks carousel/grid, Delivery promise banner, Why choose us, Customer testimonials, Promotional coupon banner (`MITHAS10`), and Footer.
2. **Category Pages (`/category/:slug`)**: Banner, category description, assigned 4 products, sorting & filtering drawer.
3. **Product Listing Page (`/products`)**: Filter by category, weight/variant, price range, stock state, discount; Sort by Popular, Newest, Price Low to High, Price High to Low, Discount.
4. **Product Details Page (`/product/:slug`)**: Image gallery, variant selection (২৫০ গ্রাম, ৫০০ গ্রাম, ১ কেজি, ৬ পিস, ১২ পিস), dynamic price updates, quantity stepper, delivery notes, ingredients, shelf life, storage instructions, related products, sticky bottom add-to-cart bar on mobile.
5. **Cart Page (`/cart`)**: Interactive item list, weight/variant breakdown, quantity adjustment, remove item, promo coupon field (`MITHAS10` gives 10% discount), subtotal, dynamic delivery charge selector (ঢাকার ভেতরে ৳৬০ / ঢাকার বাইরে ৳১২০), total, proceed to checkout button.
6. **Checkout Page (`/checkout`)**: Customer name & phone validation, division/district/area/address inputs, delivery speed choice, payment selection (Cash on delivery, bKash, Nagad, Rocket demo), order notes, live summary stickied on desktop, final validation.
7. **Order Success Page (`/order-confirmation/:id`)**: Success icon, unique order tracking ID, itemized invoice breakdown, delivery estimate, order tracking button, continue shopping button.
8. **Order History Page (`/orders`)**: Active, completed, and cancelled tabs with Bangladeshi status steps (অর্ডার গ্রহণ করা হয়েছে, প্রস্তুত করা হচ্ছে, ডেলিভারির জন্য প্রস্তুত, পথে আছে, পৌঁছে দেওয়া হয়েছে).
9. **Profile Page (`/profile`)**: Edit customer info, manage saved addresses, view wishlist, view order history, support contact links.
10. **Auth Modal / Page**: Login with Phone / OTP simulation, register, forgot password, with seamless guest checkout support.
11. **Wishlist Page (`/wishlist`)**: Saved products list with quick move to cart.
12. **Offers Page (`/offers`)**: Special coupon cards, discount banners, festive combo boxes.
13. **Search Overlay / Page**: Live search with suggestions, recent searches, category quick-links, and clear empty results state.

---

## 4. State Persistence & Local Storage
- LocalStorage keys used for smooth client-side persistence:
  - `mishthan_cart`: Array of cart items (product ID, variant ID, weight/size label, price, quantity)
  - `mishthan_wishlist`: Array of product IDs
  - `mishthan_orders`: Array of placed order objects
  - `mishthan_addresses`: Array of saved customer addresses
  - `mishthan_user`: Logged in user profile state

---

## 5. Development & Code Quality Checklist
- Run `lint_applet` / `compile_applet` before completing work.
- Ensure all interactive buttons have working click handlers and toast notifications.
- Maintain responsive fluid design across mobile phones (360px+), tablets (768px+), and desktops (1024px+).
