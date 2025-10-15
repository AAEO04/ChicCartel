import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@shared/schema';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: 'Please select options',
        description: 'Choose a size and color before adding to cart',
        variant: 'destructive',
      });
      return;
    }

    addItem({
      productId: product.id,
      productName: product.name,
      price: parseFloat(product.price),
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    toast({
      title: 'Added to cart!',
      description: `${product.name} has been added to your cart`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            data-testid="img-product-detail"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary" className="mb-3" data-testid="badge-category">
              {product.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3" data-testid="text-product-name">
              {product.name}
            </h1>
            <p className="text-3xl font-bold mb-4" data-testid="text-product-price">
              ${parseFloat(product.price).toFixed(2)}
            </p>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-product-description">
              {product.description}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Size</label>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? 'default' : 'outline'}
                  className="min-w-[3rem]"
                  onClick={() => setSelectedSize(size)}
                  data-testid={`button-size-${size}`}
                >
                  {size}
                  {selectedSize === size && <Check className="ml-1 h-4 w-4" />}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Color</label>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === color ? 'border-foreground scale-110' : 'border-border'
                  }`}
                  style={{ backgroundColor: color.toLowerCase() }}
                  onClick={() => setSelectedColor(color)}
                  title={color}
                  data-testid={`button-color-${color}`}
                />
              ))}
            </div>
            {selectedColor && (
              <p className="text-sm text-muted-foreground mt-2" data-testid="text-selected-color">
                Selected: {selectedColor}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Quantity</label>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                data-testid="button-decrease-quantity"
              >
                -
              </Button>
              <span className="w-12 text-center font-medium" data-testid="text-quantity">
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                data-testid="button-increase-quantity"
              >
                +
              </Button>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground"
            onClick={handleAddToCart}
            data-testid="button-add-to-cart"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>

          <div className="pt-6 border-t space-y-3 text-sm">
            <p className="flex items-center gap-2" data-testid="text-stock-status">
              <Check className="h-4 w-4 text-green-600" />
              <span>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
            </p>
            <p className="text-muted-foreground">Free shipping on orders over $100</p>
            <p className="text-muted-foreground">Easy returns within 30 days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
