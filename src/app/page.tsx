import React from 'react';
import { products, categories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  return (
    <div className="max-w-none mx-auto relative bg-gray-200 min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute w-full h-48 bg-gradient-to-t from-gray-200 to-transparent bottom-0 z-20" />
        <img 
          src="https://picsum.photos/seed/banner/1500/600" 
          alt="Hero Banner" 
          className="w-full object-cover z-0"
          style={{ height: '600px', objectPosition: 'center' }}
        />
      </div>

      {/* Content Grid */}
      <div className="max-w-screen-2xl mx-auto px-4 z-30 relative -mt-80">
        {/* Category Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {categories.slice(0, 4).map((cat, idx) => (
            <div key={cat} className="bg-white p-4 z-30 flex flex-col h-[400px] shadow-sm cursor-pointer">
              <h2 className="text-xl font-bold mb-4">{cat}</h2>
              <div className="flex-grow mb-4 flex items-center justify-center overflow-hidden">
                 <img src={`https://picsum.photos/seed/cat${idx}/300/300`} className="h-full object-cover w-full" alt={cat} />
              </div>
              <span className="text-blue-600 text-sm hover:underline cursor-pointer font-medium">See more</span>
            </div>
          ))}
        </div>

        {/* Product Row 1 */}
        <div className="bg-white p-6 mb-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Best Sellers in Electronics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                 {products.filter(p => p.category === 'Electronics').slice(0, 5).map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
                 {/* Fill with others if not enough electronics */}
                 {products.filter(p => p.category !== 'Electronics').slice(0, 5 - products.filter(p => p.category === 'Electronics').length).map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
            </div>
        </div>
        
        {/* Banner Ad Mock */}
        <div className="mb-6 mx-auto w-full h-32 bg-white flex items-center justify-center border border-gray-300 shadow-sm text-gray-400">
             Advertisement / Banner
        </div>

        {/* Product Row 2 */}
         <div className="bg-white p-6 mb-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Recommended for you</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                 {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
            </div>
        </div>
      </div>
    </div>
  );
}
