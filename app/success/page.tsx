'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useCartStore } from '@/lib/store';

export default function SuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="bg-green-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-12 h-12 text-green-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
      </div>

      <h1 className="text-4xl font-bold text-dark mb-4">Order Confirmed!</h1>
      
      <p className="text-xl text-gray-600 mb-8">
        Thank you for your purchase! Your cozy critters will be handmade with love 
        and shipped to you within 2-3 business days.
      </p>

      <div className="bg-accent rounded-lg p-6 mb-8">
        <p className="text-gray-700">
          You'll receive an email confirmation with your order details and tracking 
          information once your package ships.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/products" className="btn-primary">
          Continue Shopping
        </Link>
        <Link href="/" className="btn-secondary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
