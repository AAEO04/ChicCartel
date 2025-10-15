import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { CheckoutForm } from '@/components/CheckoutForm';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { useCartStore } from '@/lib/cart-store';

export default function CheckoutPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [, setLocation] = useLocation();
  const items = useCartStore((state) => state.items);

  // TODO: Replace with actual Paystack integration and API call
  const handleCheckout = async (data: any) => {
    console.log('Processing checkout:', data);
    console.log('Cart items:', items);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // TODO: Integrate Paystack payment
    // TODO: Send order to backend API
    // TODO: Send WhatsApp and email notifications
    
    // Redirect to success page
    setLocation('/order-success/ORD-DEMO-12345');
  };

  if (items.length === 0) {
    setLocation('/');
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <CheckoutForm onSubmit={handleCheckout} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
