import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import { checkOutAction } from "@/features/user/checkout/actions/check-out.action";
import { CheckoutForm } from "@/features/user/checkout/components/CheckoutForm";
import type {
  ICheckoutResponse,
  IInvoiceBase,
} from "@/features/user/checkout/interfaces/invoice.dto";
import { CardToBase } from "@/features/user/checkout/interfaces/items.dto";
import { useCartStore } from "@/features/shop/store/cartStore";

const STRIPE_KEY_PUBLISHED = import.meta.env.VITE_STRIPE_PUBLIC;
const stripePromise = loadStripe(`${STRIPE_KEY_PUBLISHED}`);

export const PaymentPage = () => {
  const items = useCartStore((s) => s.items);
  const hasStartedRef = useRef(false);

  const checkoutMutation = useMutation<ICheckoutResponse, Error, IInvoiceBase>({
    mutationFn: checkOutAction,
  });

  const startCheckout = () => {
    if (!items.length || checkoutMutation.isPending) return;

    const itemsBase = items.map((item) => CardToBase(item));
    checkoutMutation.mutate({ items: itemsBase });
  };

  useEffect(() => {
    if (hasStartedRef.current || !items.length) return;
    hasStartedRef.current = true;
    startCheckout();
  }, [items.length]);

  const clientSecret = checkoutMutation.data?.client_secret;

  if (clientSecret) {
    return (
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CheckoutForm />
      </Elements>
    );
  }

  if (!items.length) {
    return <p>No hay artículos en el carrito para procesar el pago.</p>;
  }

  if (checkoutMutation.isError) {
    return (
      <div>
        <p>No se pudo iniciar el pago.</p>
        <button type="button" onClick={startCheckout}>
          Reintentar
        </button>
      </div>
    );
  }

  return <p>Preparando formulario de pago...</p>;
};