import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import type { Product } from '@shared/schema';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300" data-testid={`card-product-${product.id}`}>
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${product.id}`}
          />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-base line-clamp-1" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <Badge variant="secondary" className="shrink-0" data-testid={`badge-category-${product.id}`}>
              {product.category}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3" data-testid={`text-description-${product.id}`}>
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold" data-testid={`text-price-${product.id}`}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
            <div className="flex gap-1">
              {product.colors.slice(0, 3).map((color) => (
                <div
                  key={color}
                  className="w-4 h-4 rounded-full border border-border"
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                  data-testid={`color-indicator-${color}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
