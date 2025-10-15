import { ProductCard } from '../ProductCard';

export default function ProductCardExample() {
  const mockProduct = {
    id: '1',
    name: 'Classic Black Tee',
    description: 'Premium cotton t-shirt with modern fit',
    price: '29.99',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Gray'],
    stock: 50,
  };

  return <ProductCard product={mockProduct} />;
}
