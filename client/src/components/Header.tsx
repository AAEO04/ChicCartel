import { ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCartStore } from '@/lib/cart-store';
import { Link } from 'wouter';
import { useState } from 'react';

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const itemCount = useCartStore((state) => state.getItemCount());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/90 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">MODERN</h1>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" data-testid="link-shop">
              <span className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors">
                Shop
              </span>
            </Link>
            <Link href="/" data-testid="link-new-arrivals">
              <span className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors">
                New Arrivals
              </span>
            </Link>
            <Link href="/" data-testid="link-collections">
              <span className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors">
                Collections
              </span>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={onCartClick}
              className="relative"
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground text-xs"
                  data-testid="badge-cart-count"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button size="icon" variant="ghost" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" data-testid="link-mobile-shop">
                    <span className="text-lg font-medium hover-elevate active-elevate-2 px-4 py-3 rounded-md block" onClick={() => setMobileMenuOpen(false)}>
                      Shop
                    </span>
                  </Link>
                  <Link href="/" data-testid="link-mobile-new-arrivals">
                    <span className="text-lg font-medium hover-elevate active-elevate-2 px-4 py-3 rounded-md block" onClick={() => setMobileMenuOpen(false)}>
                      New Arrivals
                    </span>
                  </Link>
                  <Link href="/" data-testid="link-mobile-collections">
                    <span className="text-lg font-medium hover-elevate active-elevate-2 px-4 py-3 rounded-md block" onClick={() => setMobileMenuOpen(false)}>
                      Collections
                    </span>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
