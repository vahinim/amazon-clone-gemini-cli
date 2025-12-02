'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: 'Demo User',
    address: '123 Amazon Clone Way',
    city: 'Seattle',
    state: 'WA',
    zip: '98109',
    cardName: 'Demo User',
    cardNumber: '4242 4242 4242 4242',
    exp: '12/28',
    cvv: '123'
  });

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    router.push('/success');
  };

  if (cart.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center min-h-screen">
              <p>Your cart is empty.</p>
              <Link href="/" className="text-blue-600 hover:underline">Go Shopping</Link>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Checkout Header */}
      <div className="border-b border-gray-200 bg-gray-100 p-4 flex items-center justify-between max-w-5xl mx-auto">
         <Link href="/">
            <span className="text-2xl font-bold tracking-tighter">AmazonClone</span>
            <span className="text-xs ml-1 pt-1 text-black">.com</span>
         </Link>
         <h1 className="text-2xl font-normal text-gray-700">Checkout</h1>
         <Lock className="w-5 h-5 text-gray-500" />
      </div>

      <div className="max-w-5xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
         <div className="lg:col-span-2 space-y-6">
            
            {/* Address */}
            <div className="flex gap-4 border-b pb-4">
                <h3 className="font-bold text-lg w-10">1</h3>
                <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 text-orange-700">Shipping address</h3>
                    <div className="text-sm space-y-1">
                        <p>{formData.name}</p>
                        <p>{formData.address}</p>
                        <p>{formData.city}, {formData.state} {formData.zip}</p>
                        <button className="text-blue-600 hover:underline hover:text-orange-700 text-xs mt-1">Change</button>
                    </div>
                </div>
            </div>

             {/* Payment */}
             <div className="flex gap-4 border-b pb-4">
                <h3 className="font-bold text-lg w-10">2</h3>
                <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 text-orange-700">Payment method</h3>
                    <div className="text-sm space-y-1">
                        <p><span className="font-bold">Visa</span> ending in 4242</p>
                        <p className="text-blue-600 hover:underline text-xs">Billing address: Same as shipping address</p>
                    </div>
                    
                    {/* Mock Input Form for realism */}
                     <div className="mt-4 bg-gray-50 p-4 border rounded">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Card number" className="p-2 border rounded" defaultValue={formData.cardNumber} disabled />
                            <input type="text" placeholder="Name on card" className="p-2 border rounded" defaultValue={formData.cardName} disabled />
                        </div>
                     </div>
                </div>
            </div>

            {/* Review */}
            <div className="flex gap-4">
                <h3 className="font-bold text-lg w-10">3</h3>
                <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 text-orange-700">Review items and shipping</h3>
                    <div className="border rounded p-4">
                         {cart.map(item => (
                             <div key={item.id} className="flex gap-4 mb-4 last:mb-0">
                                 <img src={item.image} className="w-16 h-16 object-contain" />
                                 <div>
                                     <h4 className="font-bold text-sm">{item.title}</h4>
                                     <p className="text-sm text-red-700 font-bold">${item.price}</p>
                                     <p className="text-xs">Qty: {item.quantity}</p>
                                 </div>
                             </div>
                         ))}
                    </div>
                </div>
            </div>
         </div>

         {/* Sidebar */}
         <div className="lg:col-span-1">
            <div className="border border-gray-300 rounded p-4 bg-gray-50 sticky top-4">
                <button 
                  onClick={handlePlaceOrder}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 border border-yellow-500 rounded py-2 shadow-sm text-sm font-medium mb-4"
                >
                    Place your order
                </button>
                <p className="text-xs text-center text-gray-500 mb-4 border-b pb-4">
                    By placing your order, you agree to AmazonClone's <Link href="/terms" className="text-blue-600 hover:underline">privacy notice</Link> and <Link href="/terms" className="text-blue-600 hover:underline">conditions of use</Link>.
                </p>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>Items ({cart.reduce((a,c) => a+c.quantity, 0)}):</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping & handling:</span>
                        <span>$0.00</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-2 text-red-700">
                        <span>Order total:</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
