# Design Guidelines: Modern Clothing E-Commerce Platform

## Design Approach
**Reference-Based Approach** - Drawing inspiration from contemporary e-commerce leaders (Shopify, ASOS, Zara) with emphasis on product-first visual storytelling and conversion-optimized user flows.

**Core Principles:**
- Product imagery dominates the visual hierarchy
- Friction-free checkout experience
- Trust-building through clean, professional design
- Mobile-first responsive approach

---

## Color Palette

### Light Mode
- **Background**: 0 0% 100% (Pure white for product focus)
- **Surface**: 0 0% 98% (Subtle off-white for cards)
- **Primary Brand**: 0 0% 9% (Deep black for text and primary actions)
- **Secondary**: 0 0% 45% (Medium gray for supporting text)
- **Accent**: 24 95% 53% (Warm orange for CTAs, Add to Cart, badges) - Used sparingly for conversion actions only
- **Border**: 0 0% 90% (Light gray for subtle separation)

### Dark Mode
- **Background**: 0 0% 9%
- **Surface**: 0 0% 14%
- **Primary Text**: 0 0% 98%
- **Secondary Text**: 0 0% 65%
- **Accent**: Same warm orange (24 95% 53%)
- **Border**: 0 0% 20%

---

## Typography

**Font Families:**
- **Primary (Headings/UI)**: 'Inter' - Clean, modern sans-serif via Google Fonts
- **Secondary (Body)**: 'Inter' - Maintains consistency

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl font-bold (Product names, main headlines)
- Section Title: text-3xl md:text-4xl font-semibold
- Card Title: text-xl font-semibold
- Body: text-base (16px base)
- Small: text-sm (Prices, metadata)
- Tiny: text-xs (Labels, tags)

**Line Heights:** leading-tight for headings, leading-relaxed for body text

---

## Layout System

**Spacing Primitives:** Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: py-12 md:py-20
- Card gaps: gap-4, gap-6, gap-8
- Grid gaps: gap-6 md:gap-8

**Container Strategy:**
- Max width: max-w-7xl mx-auto for content
- Full-bleed: Product grids extend to edges on large screens
- Content padding: px-4 md:px-6 lg:px-8

**Grid Patterns:**
- Product Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Category Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Checkout Layout: Single column on mobile, lg:grid-cols-3 for cart/summary split

---

## Component Library

### Navigation
- Sticky header: Fixed with blur backdrop (backdrop-blur-md bg-white/90)
- Logo left, Cart icon right (with item count badge)
- Mobile: Hamburger menu with slide-in drawer
- Search bar: Prominent in header with icon

### Product Cards
- Aspect ratio: aspect-square for product images
- Hover effect: Subtle scale transform (hover:scale-105 transition-transform)
- Quick view button on hover (desktop only)
- Price prominent below image
- Color/size indicators as small circles below price

### Product Detail Page
- Hero: Large image gallery with thumbnail navigation below
- Image zoom on hover (desktop)
- Variant selector: Size buttons as outlined pills, color as filled circles
- Sticky "Add to Cart" bar on mobile scroll
- Product info panel: Divided into description, size guide tabs

### Shopping Cart
- Slide-out drawer from right (sheet component)
- Item rows: Product image (small), name, variant, quantity controls, price
- Sticky footer with subtotal and checkout CTA
- Empty state: Icon + "Your cart is empty" message

### Checkout Flow
- Progress indicator: Steps 1) Information 2) Payment 3) Confirmation
- Form sections clearly divided with spacing
- Shipping address: Clean input fields with labels above
- Paystack integration: Card element styled to match design
- Order summary: Sticky on desktop (lg:sticky lg:top-24)

### Buttons & CTAs
- Primary: Solid black background with white text, rounded-lg
- Secondary: Outlined with border-2
- Add to Cart: Accent orange, prominent size (py-4)
- Icon buttons: p-2 with hover:bg-gray-100 state

### Forms
- Input fields: border border-gray-300 rounded-lg px-4 py-3
- Focus state: ring-2 ring-accent
- Labels: text-sm font-medium mb-2
- Error states: border-red-500 with error text below

---

## Animations & Interactions

**Minimal, purposeful animations:**
- Product card hover: transform scale (0.3s ease)
- Button press: subtle scale down (active:scale-95)
- Cart drawer: slide-in from right (300ms)
- Page transitions: Fade in content (opacity animation)
- No scroll-triggered animations or parallax effects

---

## Images

**Hero Section:**
- Full-width hero banner showcasing lifestyle imagery (1920x800px)
- Model wearing featured collection with overlay text
- CTA button over image (with backdrop blur for readability)

**Product Images:**
- High-quality lifestyle shots and detailed product photos
- Square aspect ratio for consistency in grids
- 2-3 images per product minimum (front, back, detail)
- Placeholder: Light gray with subtle pattern if image loading

**Category Banners:**
- Half-height banners (600px) for category headers
- Split layout: Image left, text overlay right

**Placement Strategy:**
- Homepage: Hero banner, featured products grid, category split banners
- Product pages: Multi-image gallery with carousel
- Checkout: Small product thumbnails in cart summary
- Confirmation: Order success icon (checkmark in circle)

---

## Responsive Behavior

**Breakpoints:**
- Mobile-first base (< 768px): Single column, stacked layout
- Tablet (md: 768px+): 2-3 column grids, side navigation appears
- Desktop (lg: 1024px+): Full 4-column grids, sticky sidebars

**Mobile Optimizations:**
- Bottom sticky "Add to Cart" bar on product pages
- Simplified navigation with burger menu
- Touch-friendly button sizes (min 44px height)
- Cart as full-screen overlay instead of drawer

---

## Page-Specific Layouts

**Homepage:**
1. Hero banner with main CTA
2. Featured products grid (8 items)
3. Category showcase (3 cards)
4. Bestsellers section
5. Newsletter signup banner

**Product Listing:**
- Filter sidebar (collapsible on mobile)
- Product grid with infinite scroll
- Sort dropdown (top right)

**Product Detail:**
- Image gallery (60% width) + Product info (40%)
- Mobile: Stacked with image carousel first
- Related products section below

**Checkout:**
- Single column flow on mobile
- Desktop: Form (66%) + Order summary (33%)
- Clear step indicators throughout