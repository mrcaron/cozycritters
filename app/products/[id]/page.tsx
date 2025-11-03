'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById } from '@/lib/products';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-dark mb-4">Product Not Found</h1>
        <Link href="/products" className="text-primary hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/products" className="text-primary hover:underline mb-8 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative h-96 md:h-[600px] rounded-2xl overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-sm font-semibold text-primary bg-secondary px-3 py-1 rounded">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-dark">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-primary">
            ${(product.price / 100).toFixed(2)}
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            {product.description}
          </p>

          <div className="border-t border-b border-gray-200 py-6 space-y-4">
            <h3 className="font-semibold text-dark">Product Details</h3>
            <ul className="space-y-2 text-gray-600">
              <li>✓ 100% handmade with love</li>
              <li>✓ Premium cotton yarn</li>
              <li>✓ Hypoallergenic polyester filling</li>
              <li>✓ Safe for all ages</li>
              <li>✓ Approximately 6-8 inches tall</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="font-semibold text-dark">Quantity:</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full btn-primary relative"
            >
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>

            <Link href="/cart" className="block w-full btn-secondary text-center">
              View Cart
            </Link>
          </div>

          <div className="bg-accent p-6 rounded-lg">
            <h3 className="font-semibold text-dark mb-2">💝 Care Instructions</h3>
            <p className="text-gray-600 text-sm">
              Spot clean only with mild soap and water. Air dry. Each critter is unique 
              and may vary slightly from photos due to the handmade nature.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
