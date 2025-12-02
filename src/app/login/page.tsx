'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (email && password) {
      router.push('/');
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-white pt-8">
      <Link href="/" className="mb-6">
        <span className="text-4xl font-bold tracking-tighter">AmazonClone</span>
        <span className="text-sm ml-1 text-black">.com</span>
      </Link>

      <div className="w-full max-w-sm border border-gray-300 rounded p-6">
        <h1 className="text-3xl font-normal mb-4">Sign in</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold">Email or mobile phone number</label>
            <input 
              type="email" 
              className="border border-gray-400 p-2 rounded focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <label className="text-sm font-bold">Password</label>
              <Link href="#" className="text-xs text-blue-600 hover:underline">Forgot your password?</Link>
            </div>
            <input 
              type="password" 
              className="border border-gray-400 p-2 rounded focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 border border-yellow-600 rounded py-1.5 shadow-sm text-sm font-normal">
            Sign in
          </button>
        </form>

        <p className="text-xs mt-4 leading-normal">
          By continuing, you agree to AmazonClone's <Link href="/terms" className="text-blue-600 hover:underline">Conditions of Use</Link> and <Link href="#" className="text-blue-600 hover:underline">Privacy Notice</Link>.
        </p>

        <div className="mt-6 flex items-center gap-2">
            <div className="h-px bg-gray-300 flex-1"></div>
            <span className="text-xs text-gray-500">New to AmazonClone?</span>
            <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        <button className="w-full mt-4 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded py-1.5 shadow-sm text-sm">
          Create your AmazonClone account
        </button>
      </div>

      <div className="mt-8 border-t border-gray-200 w-full flex flex-col items-center pt-8 bg-gray-50 flex-grow">
         <div className="flex gap-8 text-xs text-blue-600 mb-2">
            <Link href="/terms" className="hover:underline">Conditions of Use</Link>
            <Link href="#" className="hover:underline">Privacy Notice</Link>
            <Link href="#" className="hover:underline">Help</Link>
         </div>
         <p className="text-xs text-gray-500">© 1996-2025, AmazonClone.com, Inc. or its affiliates</p>
      </div>
    </div>
  );
}
