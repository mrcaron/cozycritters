'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { useCartStore } from '@/lib/store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Link href={`/products/${product.id}`} className="card overflow-hidden group">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <div className="p-5">
        <div className="mb-2">
          <span className="text-xs font-semibold text-primary bg-secondary px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-semibold text-dark mb-2">{product.name}</h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ${(product.price / 100).toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-pink-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
