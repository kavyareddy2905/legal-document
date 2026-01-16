"use client";
import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center font-sans overflow-hidden">
      {/* 1. THE BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/legal-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>
      </div>

      {/* 2. THE FLOATING WHITE CARD */}
      <div className="relative z-10 bg-white w-[420px] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-gray-200 overflow-hidden">
        <div className="py-6 border-b border-gray-100">
          <h1 className="text-[22px] font-semibold text-[#337ab7] text-center">
            Login to LegalDoc Assist
          </h1>
        </div>

        <div className="p-10 space-y-6">
          <div className="space-y-1 text-left">
            <label className="block text-sm font-bold text-gray-700">Username</label>
            <input 
              type="text" 
              placeholder="Username" 
              className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#337ab7] focus:ring-1 focus:ring-[#337ab7] outline-none text-black"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="block text-sm font-bold text-gray-700">Password</label>
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full px-3 py-2 border border-gray-300 rounded focus:border-[#337ab7] focus:ring-1 focus:ring-[#337ab7] outline-none text-black"
            />
          </div>

          <Link href="/welcome" className="block pt-2">
            <button className="w-full bg-[#337ab7] hover:bg-[#286090] text-white py-2.5 rounded font-bold shadow-md transition-all active:scale-[0.98]">
              Login
            </button>
          </Link>

          <div className="text-center pt-2">
            <button className="text-[#337ab7] text-sm font-medium hover:underline">
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}