import { CheckoutForm } from '../CheckoutForm';

export default function CheckoutFormExample() {
  return (
    <CheckoutForm
      onSubmit={(data) => console.log('Checkout submitted:', data)}
      isProcessing={false}
    />
  );
}
