'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { Minus, Plus, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const router = useRouter();

  return (
    <div className="max-w-screen-2xl mx-auto p-4 bg-gray-100 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items */}
        <div className="flex-1 bg-white p-6 shadow-sm">
          <div className="flex justify-between items-end border-b pb-2 mb-4">
            <h1 className="text-3xl font-normal">Shopping Cart</h1>
            <span className="text-sm text-gray-500">Price</span>
          </div>
          
          {cart.length === 0 ? (
            <div className="py-8">
              <p className="mb-4 text-xl">Your AmazonClone Cart is empty.</p>
              <Link href="/" className="text-blue-600 hover:underline hover:text-orange-600">Shop today's deals</Link>
              
              <div className="flex gap-2 mt-4">
                 <button onClick={() => router.push('/login')} className="bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded px-4 py-1.5 text-sm shadow-sm font-medium">
                    Sign in to your account
                 </button>
                 <button className="bg-white hover:bg-gray-50 border border-gray-300 rounded px-4 py-1.5 text-sm shadow-sm font-medium">
                    Sign up now
                 </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-4 border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <div className="flex-shrink-0 cursor-pointer" onClick={() => router.push(`/product/${item.id}`)}>
                     <img src={item.image} alt={item.title} className="w-40 h-40 object-contain" />
                  </div>
                  
                  <div className="flex-grow">
                    <Link href={`/product/${item.id}`} className="text-lg font-medium hover:underline hover:text-orange-700 leading-tight block mb-1">
                      {item.title}
                    </Link>
                    <div className="text-green-700 text-xs mb-1">In Stock</div>
                    <div className="text-xs text-gray-500 mb-2 font-medium">Eligible for FREE Shipping</div>
                    <div className="flex items-center gap-1 text-xs text-gray-700 mb-2">
                        <input type="checkbox" /> 
                        <span>This is a gift <span className="text-blue-600 hover:underline cursor-pointer">Learn more</span></span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm mt-2">
                       <div className="flex items-center border border-gray-300 rounded-md shadow-sm bg-gray-50">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-200 border-r border-gray-300 bg-gray-100 rounded-l-md"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 font-medium bg-white">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-200 border-l border-gray-300 bg-gray-100 rounded-r-md"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                       </div>
                       
                       <div className="h-4 w-px bg-gray-300"></div>
                       <button onClick={() => removeFromCart(item.id)} className="text-blue-600 hover:underline text-xs">Delete</button>
                       <div className="h-4 w-px bg-gray-300"></div>
                       <button className="text-blue-600 hover:underline text-xs">Save for later</button>
                       <div className="h-4 w-px bg-gray-300"></div>
                       <button className="text-blue-600 hover:underline text-xs">Share</button>
                    </div>
                  </div>

                  <div className="text-right font-bold text-lg">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {cart.length > 0 && (
             <div className="text-right text-lg mt-4 pt-4">
                Subtotal ({cartCount} items): <span className="font-bold text-xl">${cartTotal.toFixed(2)}</span>
             </div>
          )}
        </div>

        {/* Subtotal Sidebar */}
        {cart.length > 0 && (
            <div className="lg:w-80 h-fit bg-white p-6 shadow-sm sticky top-28">
            <div className="flex items-center gap-2 text-green-700 text-sm mb-4">
                 <CheckCircle className="w-5 h-5" />
                 <span>Your order qualifies for FREE Shipping. Choose this option at checkout.</span>
            </div>
            <div className="text-lg mb-4">
                Subtotal ({cartCount} items): <span className="font-bold text-xl">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2 mb-4 text-sm">
                <input type="checkbox" className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500" />
                <label>This order contains a gift</label>
            </div>
            <button 
                onClick={() => router.push('/checkout')}
                className="w-full bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded-lg py-2 shadow-sm text-sm font-medium"
            >
                Proceed to checkout
            </button>
            </div>
        )}
      </div>
      
      {/* Recommended (Mock) */}
      <div className="mt-8 bg-white p-6 shadow-sm">
         <h2 className="text-xl font-bold mb-4">Your recently viewed items</h2>
         <div className="h-32 bg-gray-50 flex items-center justify-center text-gray-400">
             Scrollable Carousel Placeholder
         </div>
      </div>
    </div>
  );
}