'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-8">
      <div className="bg-gray-800 hover:bg-gray-700 py-4 text-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-sm font-medium">Back to top</span>
      </div>
      
      <div className="max-w-6xl mx-auto py-10 px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-base mb-2">Get to Know Us</h3>
          <Link href="#" className="hover:underline text-gray-300">Careers</Link>
          <Link href="#" className="hover:underline text-gray-300">Blog</Link>
          <Link href="#" className="hover:underline text-gray-300">About AmazonClone</Link>
          <Link href="#" className="hover:underline text-gray-300">Investor Relations</Link>
        </div>
        
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-base mb-2">Make Money with Us</h3>
          <Link href="#" className="hover:underline text-gray-300">Sell products on AmazonClone</Link>
          <Link href="#" className="hover:underline text-gray-300">Sell on Amazon Business</Link>
          <Link href="#" className="hover:underline text-gray-300">Sell apps on Amazon</Link>
          <Link href="#" className="hover:underline text-gray-300">Become an Affiliate</Link>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-base mb-2">Amazon Payment Products</h3>
          <Link href="#" className="hover:underline text-gray-300">Amazon Business Card</Link>
          <Link href="#" className="hover:underline text-gray-300">Shop with Points</Link>
          <Link href="#" className="hover:underline text-gray-300">Reload Your Balance</Link>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-base mb-2">Let Us Help You</h3>
          <Link href="#" className="hover:underline text-gray-300">Your Account</Link>
          <Link href="#" className="hover:underline text-gray-300">Your Orders</Link>
          <Link href="#" className="hover:underline text-gray-300">Shipping Rates & Policies</Link>
          <Link href="#" className="hover:underline text-gray-300">Returns & Replacements</Link>
        </div>
      </div>

      <div className="border-t border-gray-700 py-8 text-center text-xs text-gray-400">
        <div className="mb-4">
          <span className="text-2xl font-bold tracking-tighter text-white">AmazonClone</span>
        </div>
        <div className="flex justify-center gap-4 mb-2">
          <Link href="/terms" className="hover:underline">Conditions of Use</Link>
          <Link href="#" className="hover:underline">Privacy Notice</Link>
          <Link href="#" className="hover:underline">Consumer Health Data Privacy Disclosure</Link>
          <Link href="#" className="hover:underline">Your Ads Privacy Choices</Link>
        </div>
        <p>© 1996-2025, AmazonClone.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}
