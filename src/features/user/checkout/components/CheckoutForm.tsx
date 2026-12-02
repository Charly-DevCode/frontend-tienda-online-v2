import { useState, type SyntheticEvent } from 'react';
import { 
  PaymentElement, 
  useElements, 
  useStripe 
} from '@stripe/react-stripe-js';

import { useNavigate } from 'react-router';
import { useCartStore } from '@/features/shop/store/cartStore';

export const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const removeAll = useCartStore((state) => state.removeAll);

  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!stripe || !elements || submitting) return;

    setSubmitting(true);
    setMessage(null);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
        },
        redirect: 'if_required',
      });

      if (error) {
        setMessage(error.message ?? 'Error al confirmar el pago.');
        return;
      }

      if (paymentIntent?.status === 'succeeded') {
        removeAll();
        navigate('/checkout/success', { replace: true });
      } else if (paymentIntent?.status === 'processing') {
        setMessage('El pago se está procesando. Te avisaremos al confirmarse.');
      }
    } catch {
      setMessage('Ocurrió un error inesperado al procesar el pago.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button type='submit' disabled={!stripe || !elements || submitting}>
        {submitting ? 'Procesando...' : 'Pagar'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
};