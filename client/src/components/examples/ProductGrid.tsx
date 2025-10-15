import { ProductGrid } from '../ProductGrid';
import tshirtImage from '@assets/generated_images/Black_crew_neck_t-shirt_4a222c93.png';
import hoodieImage from '@assets/generated_images/White_oversized_hoodie_15c28319.png';
import jeansImage from '@assets/generated_images/Blue_denim_jeans_2b314fa0.png';
import jacketImage from '@assets/generated_images/Beige_lightweight_jacket_d62cd633.png';

export default function ProductGridExample() {
  const mockProducts = [
    {
      id: '1',
      name: 'Essential Black Tee',
      description: 'Premium cotton t-shirt with modern fit and comfortable wear',
      price: '29.99',
      image: tshirtImage,
      category: 'T-Shirts',
      sizes: ['S', 'M', 'L', 'XL'],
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
      sizes: ['M', 'L', 'XL'],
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
  ];

  return <ProductGrid products={mockProducts} />;
}
