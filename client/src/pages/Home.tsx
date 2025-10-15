import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductGrid } from '@/components/ProductGrid';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import type { Product } from '@shared/schema';

// TODO: Remove mock data - replace with API data
import tshirtImage from '@assets/generated_images/Black_crew_neck_t-shirt_4a222c93.png';
import hoodieImage from '@assets/generated_images/White_oversized_hoodie_15c28319.png';
import jeansImage from '@assets/generated_images/Blue_denim_jeans_2b314fa0.png';
import jacketImage from '@assets/generated_images/Beige_lightweight_jacket_d62cd633.png';
import sweatshirtImage from '@assets/generated_images/Gray_crewneck_sweatshirt_9ec2ddd4.png';
import cargoPantsImage from '@assets/generated_images/Olive_cargo_pants_13665965.png';
import stripedTeeImage from '@assets/generated_images/Striped_navy_t-shirt_c13c46ce.png';

// TODO: Remove mock data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Essential Black Tee',
    description: 'Premium cotton t-shirt with modern fit and comfortable wear',
    price: '29.99',
    image: tshirtImage,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'White', 'Gray'],
    stock: 50,
  },
  {
    id: '2',
    name: 'Oversized Hoodie',
    description: 'Cozy oversized hoodie perfect for everyday comfort',
    price: '79.99',
    image: hoodieImage,
    category: 'Hoodies',
    sizes: ['M', 'L', 'XL', '2XL'],
    colors: ['White', 'Black', 'Navy'],
    stock: 30,
  },
  {
    id: '3',
    name: 'Classic Denim',
    description: 'Timeless denim jeans with perfect fit and durability',
    price: '89.99',
    image: jeansImage,
    category: 'Jeans',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black'],
    stock: 40,
  },
  {
    id: '4',
    name: 'Lightweight Jacket',
    description: 'Versatile jacket for transitional weather and style',
    price: '129.99',
    image: jacketImage,
    category: 'Jackets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Navy', 'Olive'],
    stock: 25,
  },
  {
    id: '5',
    name: 'Crewneck Sweatshirt',
    description: 'Classic crewneck sweatshirt in premium heavyweight fabric',
    price: '59.99',
    image: sweatshirtImage,
    category: 'Sweatshirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gray', 'Black', 'Navy'],
    stock: 35,
  },
  {
    id: '6',
    name: 'Cargo Pants',
    description: 'Modern cargo pants with functional pockets and comfortable fit',
    price: '79.99',
    image: cargoPantsImage,
    category: 'Pants',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Olive', 'Black', 'Khaki'],
    stock: 30,
  },
  {
    id: '7',
    name: 'Striped Tee',
    description: 'Classic striped t-shirt with nautical inspired design',
    price: '34.99',
    image: stripedTeeImage,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Red'],
    stock: 45,
  },
  {
    id: '8',
    name: 'Utility Jacket',
    description: 'Functional utility jacket with multiple pockets and water-resistant fabric',
    price: '149.99',
    image: jacketImage,
    category: 'Jackets',
    sizes: ['M', 'L', 'XL'],
    colors: ['Beige', 'Olive', 'Black'],
    stock: 20,
  },
];

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <HeroSection />
        <ProductGrid products={mockProducts} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
