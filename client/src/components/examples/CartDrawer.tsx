import { CartDrawer } from '../CartDrawer';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CartDrawerExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
