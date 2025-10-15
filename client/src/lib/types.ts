export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CheckoutData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  state: string;
  zipCode: string;
}
