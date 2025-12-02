'use client';

import React, { use } from 'react';
import { products } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { useSearchParams } from 'next/navigation';

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = use(searchParams);
  const q = typeof resolvedSearchParams.q === 'string' ? resolvedSearchParams.q : '';
  
  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(q.toLowerCase()) || 
    p.description.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="max-w-screen-2xl mx-auto p-4">
      <div className="bg-white p-4 mb-4 shadow-sm border border-gray-200">
        <span className="font-bold">{filteredProducts.length} results</span> for <span className="text-orange-700 font-bold">"{q}"</span>
      </div>

      <div className="flex gap-4">
        {/* Sidebar Filters (Mock) */}
        <div className="hidden md:block w-60 flex-shrink-0">
          <h3 className="font-bold mb-2">Department</h3>
          <ul className="text-sm space-y-1 pl-2">
            <li className="hover:text-orange-600 cursor-pointer">Electronics</li>
            <li className="hover:text-orange-600 cursor-pointer">Computers</li>
            <li className="hover:text-orange-600 cursor-pointer">Smart Home</li>
            <li className="hover:text-orange-600 cursor-pointer">Arts & Crafts</li>
          </ul>
          
          <h3 className="font-bold mt-4 mb-2">Avg. Customer Review</h3>
          <div className="space-y-1 pl-2">
             <div className="flex gap-1 items-center cursor-pointer hover:text-orange-600 text-sm">
                <span className="text-yellow-500">★★★★☆</span> & Up
             </div>
             <div className="flex gap-1 items-center cursor-pointer hover:text-orange-600 text-sm">
                <span className="text-yellow-500">★★★☆☆</span> & Up
             </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-8 text-center">
              <h2 className="text-xl font-bold mb-2">No results found.</h2>
              <p>Try checking your spelling or use more general terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
