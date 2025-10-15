import { ProductDetail } from '../ProductDetail';
import tshirtImage from '@assets/generated_images/Black_crew_neck_t-shirt_4a222c93.png';

export default function ProductDetailExample() {
  const mockProduct = {
    id: '1',
    name: 'Essential Black Tee',
    description: 'A premium cotton t-shirt designed for everyday comfort and style. Features a modern fit with reinforced seams and pre-shrunk fabric. Perfect for layering or wearing on its own.',
    price: '29.99',
    image: tshirtImage,
    category: 'T-Shirts',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'White', 'Gray', 'Navy'],
    stock: 50,
  };

  return <ProductDetail product={mockProduct} />;
}
