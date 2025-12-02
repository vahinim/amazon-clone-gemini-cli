import React from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto p-8 mt-8 bg-white shadow-md border rounded text-center">
      <div className="flex flex-col items-center gap-4">
        <CheckCircle className="w-16 h-16 text-green-500" />
        <h1 className="text-3xl font-bold text-green-700">Order Placed, thanks!</h1>
        
        <p className="text-gray-700">
          Confirmation will be sent to your email.
        </p>
        
        <p className="text-sm text-gray-500">
            Shipping to Demo User, 123 Amazon Clone Way...
        </p>

        <div className="mt-6">
            <Link href="/" className="bg-yellow-400 hover:bg-yellow-500 border border-yellow-600 rounded px-6 py-2 shadow-sm font-medium">
                Continue Shopping
            </Link>
        </div>
      </div>
    </div>
  );
}
