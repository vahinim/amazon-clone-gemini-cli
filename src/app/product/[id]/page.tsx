'use client';

import React, { use, useState } from 'react';
import { products } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { Star, MapPin, Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = products.find((p) => p.id === resolvedParams.id);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-screen-2xl mx-auto p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-screen-2xl mx-auto p-4 bg-white mt-4 pb-10">
      <Link href="/" className="text-sm text-gray-500 hover:underline mb-4 block">‹ Back to results</Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9 gap-8">
        {/* Image Column */}
        <div className="lg:col-span-4 flex justify-center bg-gray-50 p-8 rounded-lg border border-gray-100">
           <img src={product.image} alt={product.title} className="max-h-[500px] object-contain" />
        </div>

        {/* Details Column */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          <h1 className="text-2xl font-medium text-gray-900 leading-tight">{product.title}</h1>
          <Link href="#" className="text-blue-600 text-sm hover:underline">Visit the {product.category} Store</Link>
          
          <div className="flex items-center gap-2 border-b border-gray-200 pb-4 mb-2">
            <div className="flex text-yellow-500 text-sm">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} 
                  />
                ))}
            </div>
            <span className="text-blue-600 text-sm hover:underline">{product.reviews.toLocaleString()} ratings</span>
          </div>

          <div className="space-y-2 mb-4">
              {product.originalPrice && (
                  <div className="text-sm text-gray-500">
                      List Price: <span className="line-through">${product.originalPrice.toFixed(2)}</span>
                  </div>
              )}
              <div className="flex items-start gap-2">
                 <div className="flex items-baseline gap-1">
                     <span className="text-red-700 text-lg font-light">-{discount}%</span>
                     <span className="text-sm pt-1 align-top">$</span>
                     <span className="text-3xl font-medium text-gray-900">{Math.floor(product.price)}</span>
                     <span className="text-sm pt-1 align-top">{(product.price % 1).toFixed(2).substring(1)}</span>
                 </div>
              </div>
          </div>

           {product.isPrime && (
            <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <span className="text-[#00a8e1] font-bold italic">prime</span>
                <span className="font-bold">One-Day</span>
                <span>&</span>
                <span className="text-[#00a8e1] hover:underline cursor-pointer">FREE Returns</span>
            </div>
           )}

          <p className="text-sm text-gray-700 leading-relaxed font-light">{product.description}</p>
          
          <div className="mt-4 flex gap-4 text-xs text-blue-600">
             <div className="flex items-center gap-1 cursor-pointer hover:text-orange-700">
                 <ShieldCheck className="w-4 h-4" />
                 <span>1 Year Warranty</span>
             </div>
          </div>
        </div>

        {/* Buy Box */}
        <div className="lg:col-span-2">
          <div className="border border-gray-300 rounded-lg p-4 shadow-sm text-sm">
            <div className="text-2xl font-medium text-red-700 mb-2">${product.price.toFixed(2)}</div>
            
            {product.isPrime ? (
                 <div className="text-gray-500 mb-4">
                   FREE delivery <span className="font-bold text-gray-800">Tomorrow, Dec 2</span>. Order within <span className="text-green-600">5 hrs 30 mins</span>
                </div>
            ) : (
                <div className="text-gray-500 mb-4">
                   Delivery <span className="font-bold text-gray-800">Thursday, Dec 5</span>
                </div>
            )}
           
            <div className="flex items-center gap-1 text-gray-600 mb-4">
               <MapPin className="w-4 h-4" />
               <span className="text-xs hover:underline cursor-pointer text-blue-600">Deliver to Demo User - Seattle 98109</span>
            </div>
            
            <div className="text-green-700 font-medium text-lg mb-4">In Stock</div>

            <div className="flex flex-col gap-2">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded-full py-2 shadow-sm text-sm font-medium"
              >
                {added ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button className="w-full bg-orange-400 hover:bg-orange-500 border border-orange-500 rounded-full py-2 shadow-sm text-sm font-medium">
                Buy Now
              </button>
            </div>

            <div className="mt-4 text-xs text-gray-500 space-y-1">
               <div className="flex justify-between">
                  <span>Ships from</span>
                  <span>AmazonClone</span>
               </div>
               <div className="flex justify-between">
                  <span>Sold by</span>
                  <span>AmazonClone Services</span>
               </div>
               <div className="flex justify-between">
                  <span>Returns</span>
                  <span className="text-blue-600 hover:underline cursor-pointer">Eligible for Return, Refund or Replacement within 30 days of receipt</span>
               </div>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-500 mt-4 border-t pt-4">
                <Lock className="w-3 h-3" />
                <span className="text-blue-600 hover:underline cursor-pointer">Secure transaction</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}