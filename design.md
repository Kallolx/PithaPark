# Visual Design System - মিষ্টিঘর (Mishthan)

## 1. Brand Personality & Core Atmosphere
- **Aesthetic Tone**: Warm, Festive, Premium Heritage, App-like, Trustworthy, and High-Conversion.
- **Core Visual Vibe**: Evoking authentic Bangladeshi sweets ("ঐতিহ্যবাহী নিখাদ মিষ্টি ও খাস নাস্তা") wrapped in modern, accessible mobile-first e-commerce craftsmanship.
- **Target Audience**: Bangladeshi consumers looking for traditional sweets, yogurt (দই), gift boxes, and evening snacks for family celebrations, corporate events, and daily treats.

---

## 2. Color Palette & Surface Tokens
- **Primary Sweet Orange**: `#DC5200` (Hover: `#B84300`, Container Background: `#FFF2EB`)
- **Secondary Warm Gold/Ochre**: `#D97706` (Accent tag background: `#FEF3C7`)
- **Dark Charcoal Surface**: `#1E1E24` (Mobile bottom navbar background, primary dark headers, high-contrast key elements)
- **Soft Cream Canvas**: `#FAF5EF` (Global page background)
- **Card Surface**: `#FFFFFF` (Clean elevated card backgrounds with subtle borders)
- **Warm Beige Accent**: `#F4ECE1` (Input fields, section dividers, soft badge backgrounds)
- **Subtle Warm Border**: `#E8DCCB` (1px thin clean borders)
- **Success Green**: `#15803D` (In-stock badge, verified checkmarks, order confirmation)
- **Error Red**: `#DC2626` (Out of stock warning, form validation errors)

---

## 3. Typography & Bengali Font System
- **Primary Bengali Font**: `Hind Siliguri`, fallback `Noto Sans Bengali`, `sans-serif`
- **Font Inclusion**: Imported directly via Google Fonts in `index.html`.
- **Text Styles**:
  - `Display / Hero Title`: 28px–36px / Bold (700) / Line height 1.25
  - `Section Heading`: 20px–24px / SemiBold (600) / Line height 1.3
  - `Card Title`: 16px–18px / Medium (500) or Bold (700) / Line height 1.35
  - `Body Text`: 14px–16px / Regular (400) / Line height 1.6
  - `Caption & Micro-copy`: 12px–13px / Regular (400) or Medium (500)
- **Language Mandate**: 100% natural, idiomatic Bengali micro-copy. No awkward machine-translated phrases.

---

## 4. Logo Placeholder Standard
- **Rule**: No invented graphic or complex illustrative logo.
- **Format**: Fixed rectangular component (`w-28` to `w-36` x `h-10`) with a clean warm border (`border border-[#DC5200]/30 bg-[#FFF8F3]`), containing centered Bengali text:
  **"লোগো এখানে"**
- **Flexibility**: Cleanly modular so brand owners can swap in an `<img>` tag effortlessly.

---

## 5. Spacing, Borders & Shadows
- **Base Rhythm**: 4px grid (4, 8, 12, 16, 20, 24, 32, 48px)
- **Border Radius**:
  - Standard Cards: `16px` (`rounded-2xl`)
  - Buttons & Inputs: `12px` (`rounded-xl`)
  - Badges & Pills: `9999px` (`rounded-full`)
  - Inner Elements: Mathematically calculated `Outer Radius - Padding`
- **Shadow Tokens**:
  - `Shadow Soft`: `0 2px 10px rgba(0, 0, 0, 0.04)`
  - `Shadow Medium`: `0 4px 20px rgba(220, 82, 0, 0.08)`
  - `Shadow Elevated`: `0 12px 30px rgba(30, 30, 36, 0.12)`

---

## 6. Component Specs

### Product Cards (Anti-Slop & Strict Constraints)
- **No Ratings Rule**: STRICTLY NO review stars, rating scores, or review counts on product cards.
- **Dual CTA Standard**:
  1. Small secondary cart icon button (`p-2.5 bg-[#FFF2EB] text-[#DC5200] rounded-xl hover:bg-[#DC5200] hover:text-white transition`)
  2. Prominent primary "কিনুন" (Buy) button (`flex-1 py-2 bg-[#DC5200] text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-1 hover:bg-[#B84300]`)
- **Card Content**:
  - Image aspect ratio: 4:3 or 1:1 with object-cover and subtle zoom on hover
  - Category / Badge overlay (e.g. "বেস্ট সেলার", "১০% ছাড়")
  - Product Name (Bengali)
  - Weight/Size indicator (e.g., "২৫০ গ্রাম থেকে শুরু", "১ কেজি")
  - Price: Current price in Taka (৳ ৩২০) + optional struck-through original price (৳ ৩৬০)

### Mobile Bottom Navigation
- **Position**: Fixed at screen bottom (`fixed bottom-0 left-0 right-0 z-50`)
- **Background**: Dark Charcoal (`#1E1E24`) with subtle top border
- **Tabs (5 total)**:
  1. `হোম` (Home icon)
  2. `ক্যাটাগরি` (Grid/Category icon)
  3. `কার্ট` (Shopping Bag icon + active item count badge)
  4. `অফার` (Tag/Offer icon)
  5. `প্রোফাইল` (User icon)
- **Safe Area Padding**: Bottom page containers include `pb-24` so bottom nav never obscures content.

### Desktop Navigation Header
- **Layout**: Sticky top banner with logo placeholder, main navigation links (হোম, সকল মিষ্টি, ক্যাটাগরি, অফার, ট্রাক অর্ডার, আমাদের কথা), large search bar with Bengali placeholder "আজ কী খুঁজছেন?", contact phone indicator, wishlist icon with badge, cart button with price & count.

### Forms & Input Fields
- Soft cream/beige background (`bg-[#FAF5EF]`), thin warm border, clear focus ring (`focus:ring-2 focus:ring-[#DC5200]`), clear Bengali validation helper text.

---

## 7. Motion & Animations
- Powered by `motion` (`framer-motion`)
- Page transitions: Subtle 150ms opacity fade and 8px y-axis slide
- Mobile filter drawer / bottom sheet: Smooth slide-up from bottom with dim backdrop
- Cart add animation: Toast feedback with micro-scale pulse on bottom cart badge
- Accordions & Tab switching: Fluid spring physics without visual flickering

---

## 8. Accessibility & Responsive Rules
- WCAG AA contrast ratio (>4.5:1 for normal text)
- Minimum touch target: 44px x 44px on mobile
- Mobile viewports: Optimized for 360px–430px wide Android & iPhone screens
- Tablet viewports: 3-column product grid
- Desktop viewports: 4-column product grid, 2-column checkout page layout with sticky order summary
