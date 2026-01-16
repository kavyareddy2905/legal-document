"use client";
import React, { useState } from 'react';
import { Send, Download, Languages, Volume2, MessageSquare, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DraftPage() {
  const [userMessage, setUserMessage] = useState("");

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col">
      {/* Top Navbar matching Step 9: Download Options */}
      <div className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm">
        <Link href="/details" className="flex items-center text-slate-500 font-bold hover:text-[#2B6CB0]">
          <ArrowLeft size={20} className="mr-2" /> BACK TO EDIT
        </Link>
        
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-bold">
            <Volume2 size={18} /> LISTEN (TTS)
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2B6CB0] text-white rounded-xl font-bold hover:bg-[#1e4e80] shadow-lg">
            <Download size={18} /> DOWNLOAD PDF
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT SIDE: The Legal Document (The Paper) */}
        <div className="flex-1 overflow-y-auto p-12 flex justify-center bg-slate-200/50">
          <div className="bg-white w-full max-w-[800px] shadow-2xl p-16 min-h-[1000px] relative border-t-[20px] border-[#2B6CB0]">
             {/* Document Title matching Step 5 */}
            <h1 className="text-center text-2xl font-black underline mb-12">SALE DEED</h1>
            
            <div className="text-slate-800 leading-[2] text-justify space-y-6">
              <p>This <span className="font-bold">DEED OF SALE</span> is executed at Hyderabad on this day by:</p>
              <p>SRI <span className="bg-yellow-100 px-2 font-bold">[Seller Name from Akshay's DB]</span>, S/o [Father's Name], aged about [Age] years, residing at [Address], hereinafter called the <span className="font-bold uppercase underline">VENDOR</span>.</p>
              <p>IN FAVOUR OF:</p>
              <p>SRI <span className="bg-yellow-100 px-2 font-bold">[Buyer Name from Akshay's DB]</span>, S/o [Father's Name], hereinafter called the <span className="font-bold uppercase underline">VENDEE</span>.</p>
              <p>WHEREAS the Vendor is the absolute owner of the property bearing No. <span className="font-bold">[Property Details]</span>...</p>
              <p className="border-t pt-10 mt-20 text-center opacity-50 italic">--- End of Draft ---</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: AI Assistant Sidebar matching Screen 6 */}
        <div className="w-[400px] bg-white border-l flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.05)]">
          <div className="p-6 border-b flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <MessageSquare className="text-[#2B6CB0]" size={24} />
            </div>
            <div>
              <h3 className="font-black text-slate-800">AI Legal Assistant</h3>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Online & Ready</p>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none text-sm text-slate-600 border border-slate-200">
              Hello Rena! I have analyzed the draft. Would you like to add a "Late Payment Penalty" clause or translate this to <span className="text-[#2B6CB0] font-bold">Telugu</span>?
            </div>
          </div>

          {/* AI Input Area */}
          <div className="p-6 border-t bg-slate-50">
            <div className="relative">
              <input 
                type="text" 
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Ask AI to modify clauses..." 
                className="w-full pl-4 pr-12 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#2B6CB0] outline-none shadow-sm"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2B6CB0] hover:scale-110 transition-transform">
                <Send size={24} />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-4 font-medium uppercase tracking-tighter">AI may modify legal structure. Review carefully.</p>
          </div>
        </div>

      </div>
    </div>
  );
}