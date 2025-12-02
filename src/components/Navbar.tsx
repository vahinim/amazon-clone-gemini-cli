'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingCart, Menu, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { cartCount } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50">
      {/* Top Bar */}
      <div className="flex items-center p-2 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer">
          <span className="text-2xl font-bold tracking-tighter">AmazonClone</span>
          <span className="text-xs ml-1 pt-1 text-gray-400">.com</span>
        </Link>

        {/* Deliver To (Hidden on small screens) */}
        <div className="hidden md:flex flex-col text-xs px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer leading-tight">
          <span className="text-gray-300">Deliver to</span>
          <span className="font-bold text-sm">Everywhere</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 flex items-center h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
          <select className="h-full bg-gray-100 text-gray-700 text-xs px-2 border-r border-gray-300 outline-none cursor-pointer hidden sm:block">
            <option>All</option>
            <option>Electronics</option>
            <option>Books</option>
          </select>
          <input
            type="text"
            className="flex-1 h-full px-3 text-black outline-none"
            placeholder="Search Amazon Clone"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="h-full bg-orange-400 hover:bg-orange-500 px-4 text-gray-900">
            <Search className="w-5 h-5" />
          </button>
        </form>

        {/* Right Side Links */}
        <div className="flex items-center gap-2">
          {/* Sign In */}
          <Link href="/login" className="hidden sm:flex flex-col text-xs px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer leading-tight">
            <span className="text-gray-300">Hello, Sign in</span>
            <span className="font-bold text-sm">Account & Lists</span>
          </Link>

          {/* Orders */}
          <Link href="/login" className="hidden sm:flex flex-col text-xs px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer leading-tight">
            <span className="text-gray-300">Returns</span>
            <span className="font-bold text-sm">& Orders</span>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="flex items-end px-2 py-1 border border-transparent hover:border-white rounded cursor-pointer relative">
            <ShoppingCart className="w-8 h-8" />
            <span className="absolute top-0 left-[50%] transform -translate-x-1/2 -mt-0 text-orange-500 font-bold text-sm">
              {cartCount}
            </span>
            <span className="font-bold text-sm hidden md:inline mb-1">Cart</span>
          </Link>
        </div>
      </div>

      {/* Bottom Bar (Categories) */}
      <div className="bg-gray-800 text-sm flex items-center gap-4 px-4 py-1.5 overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-1 font-bold cursor-pointer hover:text-white text-gray-200">
          <Menu className="w-5 h-5" />
          All
        </div>
        {['Today\'s Deals', 'Customer Service', 'Registry', 'Gift Cards', 'Sell'].map((item) => (
          <span key={item} className="cursor-pointer hover:text-white hover:underline text-gray-200 px-1">
            {item}
          </span>
        ))}
      </div>
    </nav>
  );
}
