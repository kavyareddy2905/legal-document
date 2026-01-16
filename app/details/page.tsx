"use client";
import React, { useState } from 'react';
import { User, MapPin, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function DetailsPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center p-8">
      {/* Progress Bar matching Step 4 of your description */}
      <div className="w-full max-w-3xl mb-12">
        <div className="flex justify-between mb-2">
          {['Party Details', 'Property Details', 'Review'].map((label, i) => (
            <span key={i} className={`text-xs font-black uppercase tracking-widest ${step === i + 1 ? 'text-[#2B6CB0]' : 'text-slate-300'}`}>
              {label}
            </span>
          ))}
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div className={`h-full bg-[#2B6CB0] transition-all duration-500 ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`}></div>
        </div>
      </div>

      {/* Form Card matching Screen 4 */}
      <div className="bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl p-12 border border-slate-100">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
              <User className="text-[#2B6CB0]" /> Party Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Seller Full Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
              <input type="text" placeholder="Buyer Full Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
              <input type="text" placeholder="Seller Father's Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
              <input type="text" placeholder="Buyer Father's Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
              <MapPin className="text-[#2B6CB0]" /> Property Details
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <input type="text" placeholder="Survey Number / Door Number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
              <textarea placeholder="Complete Property Boundaries" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-32 focus:ring-2 focus:ring-[#2B6CB0] outline-none"></textarea>
              <input type="number" placeholder="Total Area (in Sq. Feet/Yards)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none" />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-12 flex justify-between">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : null}
            className={`flex items-center font-bold text-slate-400 hover:text-[#2B6CB0] ${step === 1 ? 'opacity-0' : ''}`}
          >
            <ArrowLeft className="mr-2" size={20} /> PREVIOUS
          </button>
          
          {step < 3 ? (
            <button 
              onClick={() => setStep(step + 1)}
              className="bg-[#2B6CB0] text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#1e4e80] flex items-center"
            >
              NEXT <ArrowRight className="ml-2" size={20} />
            </button>
          ) : (
            <Link href="/draft">
              <button className="bg-green-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-green-700 flex items-center">
                GENERATE DRAFT <CheckCircle className="ml-2" size={20} />
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}