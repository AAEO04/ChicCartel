import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';

interface OrderSuccessProps {
  orderId: string;
}

export function OrderSuccess({ orderId }: OrderSuccessProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
            <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-500" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold mb-2" data-testid="text-success-title">
          Order Confirmed!
        </h1>
        
        <p className="text-muted-foreground mb-6">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        
        <div className="bg-muted rounded-lg p-4 mb-6">
          <p className="text-sm text-muted-foreground mb-1">Order Number</p>
          <p className="font-mono font-semibold" data-testid="text-order-id">
            {orderId}
          </p>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6">
          We've sent a confirmation email with your order details. The store owner has been notified and will contact you shortly regarding delivery arrangements.
        </p>
        
        <Link href="/">
          <Button className="w-full" data-testid="button-continue-shopping">
            Continue Shopping
          </Button>
        </Link>
      </Card>
    </div>
  );
}
