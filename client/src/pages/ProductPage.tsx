import { useState } from 'react';
import { useParams } from 'wouter';
import { Header } from '@/components/Header';
import { ProductDetail } from '@/components/ProductDetail';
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
const mockProducts: Record<string, Product> = {
  '1': {
    id: '1',
    name: 'Essential Black Tee',
    description: 'A premium cotton t-shirt designed for everyday comfort and style. Features a modern fit with reinforced seams and pre-shrunk fabric. Perfect for layering or wearing on its own. Made from 100% organic cotton for breathability and sustainability.',
    price: '29.99',
    image: tshirtImage,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'White', 'Gray', 'Navy'],
    stock: 50,
  },
  '2': {
    id: '2',
    name: 'Oversized Hoodie',
    description: 'Cozy oversized hoodie crafted from premium fleece fabric. Features a relaxed fit, adjustable drawstring hood, and spacious kangaroo pocket. The perfect layering piece for casual comfort and street style.',
    price: '79.99',
    image: hoodieImage,
    category: 'Hoodies',
    sizes: ['M', 'L', 'XL', '2XL'],
    colors: ['White', 'Black', 'Navy', 'Gray'],
    stock: 30,
  },
  '3': {
    id: '3',
    name: 'Classic Denim',
    description: 'Timeless denim jeans constructed from premium denim with just the right amount of stretch. Features a classic five-pocket design, reinforced stitching, and a comfortable mid-rise fit. Built to last and age beautifully.',
    price: '89.99',
    image: jeansImage,
    category: 'Jeans',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black', 'Gray'],
    stock: 40,
  },
  '4': {
    id: '4',
    name: 'Lightweight Jacket',
    description: 'Versatile lightweight jacket perfect for transitional weather. Features water-resistant fabric, multiple pockets, and an adjustable hem. The minimalist design makes it easy to pair with any outfit.',
    price: '129.99',
    image: jacketImage,
    category: 'Jackets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Navy', 'Olive', 'Black'],
    stock: 25,
  },
  '5': {
    id: '5',
    name: 'Crewneck Sweatshirt',
    description: 'Classic crewneck sweatshirt made from heavyweight cotton blend fabric. Features ribbed cuffs and hem for durability, along with a comfortable relaxed fit. The perfect everyday essential.',
    price: '59.99',
    image: sweatshirtImage,
    category: 'Sweatshirts',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Gray', 'Black', 'Navy', 'White'],
    stock: 35,
  },
  '6': {
    id: '6',
    name: 'Cargo Pants',
    description: 'Modern cargo pants featuring functional pockets and a comfortable tapered fit. Made from durable cotton twill with reinforced stitching. Combines utility with contemporary style.',
    price: '79.99',
    image: cargoPantsImage,
    category: 'Pants',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Olive', 'Black', 'Khaki', 'Navy'],
    stock: 30,
  },
  '7': {
    id: '7',
    name: 'Striped Tee',
    description: 'Classic striped t-shirt with nautical-inspired design. Made from soft cotton jersey with a comfortable regular fit. A timeless piece that works in any wardrobe.',
    price: '34.99',
    image: stripedTeeImage,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Red', 'Green'],
    stock: 45,
  },
  '8': {
    id: '8',
    name: 'Utility Jacket',
    description: 'Functional utility jacket with multiple pockets and water-resistant fabric. Features adjustable cuffs, drawstring waist, and a durable construction. Perfect for outdoor activities.',
    price: '149.99',
    image: jacketImage,
    category: 'Jackets',
    sizes: ['M', 'L', 'XL'],
    colors: ['Beige', 'Olive', 'Black', 'Navy'],
    stock: 20,
  },
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [cartOpen, setCartOpen] = useState(false);

  // TODO: Replace with API call
  const product = id ? mockProducts[id] : null;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header onCartClick={() => setCartOpen(true)} />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-xl text-muted-foreground">Product not found</p>
        </main>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <ProductDetail product={product} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
