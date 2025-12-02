'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { Star, Check } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-white p-4 flex flex-col h-full z-30 relative md:hover:shadow-lg transition-shadow duration-200 border border-gray-100">
      {product.isBestSeller && (
        <div className="absolute top-0 left-0 bg-[#e67a00] text-white text-xs font-bold px-2 py-1 z-10 skew-x-[-10deg] ml-[-4px] mt-2 rounded-sm shadow-sm">
          <span className="skew-x-[10deg] block">Best Seller</span>
        </div>
      )}
      
      <div className="flex-grow mb-2 flex justify-center items-center h-48 bg-gray-50 rounded p-2 relative overflow-hidden group">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      <div className="flex flex-col gap-1">
        <Link href={`/product/${product.id}`} className="hover:text-orange-600 hover:underline cursor-pointer">
          <h2 className="text-base font-medium line-clamp-2 leading-snug text-gray-900 min-h-[2.5em]">{product.title}</h2>
        </Link>
        
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <span className="text-blue-600 text-sm hover:underline cursor-pointer">{product.reviews.toLocaleString()}</span>
        </div>

        <div className="flex items-baseline gap-2">
            <div className="flex items-baseline">
                <span className="text-xs align-top mt-1">$</span>
                <span className="text-2xl font-bold">{Math.floor(product.price)}</span>
                <span className="text-xs align-top mt-1">{(product.price % 1).toFixed(2).substring(1)}</span>
            </div>
            {product.originalPrice && (
                 <span className="text-xs text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
        </div>
        
        {product.isPrime && (
            <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
                <span className="text-[#00a8e1] font-bold italic">prime</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">FREE delivery</span>
            </div>
        )}

        <div className="text-xs text-gray-500 mt-1">
          Delivery <span className="font-bold text-gray-700">Tomorrow, Dec 2</span>
        </div>
      </div>
    </div>
  );
}