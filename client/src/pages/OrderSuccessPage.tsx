import { useState, useEffect } from 'react';
import { useParams } from 'wouter';
import { Header } from '@/components/Header';
import { OrderSuccess } from '@/components/OrderSuccess';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { useCartStore } from '@/lib/cart-store';

export default function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [cartOpen, setCartOpen] = useState(false);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    // Clear cart after successful order
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <OrderSuccess orderId={orderId || 'UNKNOWN'} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
