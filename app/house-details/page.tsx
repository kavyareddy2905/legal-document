"use client";
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HouseDocumentsPage() {
  const router = useRouter();

  const documents = [
    { title: "House Sale Deed", desc: "Primary legal instrument for the absolute transfer of house ownership.", path: "/house-sale-deed-info" },
    { title: "Agreement of Sale", desc: "The foundational contract outlining terms before the final registration.", path: "/agreement-of-sale-house-preview" },
    { title: "Gift Sale Deed", desc: "Legal document for the transfer of house property as a gift to family or others.", path: "/gift-deed-house-preview" },
    { title: "Special Power of Attorney", desc: "Authorizes a specific person to act on your behalf for house-related legalities.", path: "/spa-house-preview" },
    { title: "Cancellation House Deed", desc: "A legal document used to nullify or cancel a previously registered house deed.", path: "/cancellation-house-preview" },
    { title: "Release Deposit of Title Deed", desc: "Document issued to release the title deeds after the clearance of a mortgage or loan.", path: "/release-deposit-house-preview" },
    { title: "Partition Proof", desc: "Legal document for the partition of house property among joint owners.", path: "/partition-house-preview" },
    { title: "Death Sale Deed", desc: "Document for house sale transfer specifically in cases involving deceased owners.", path: "/death-sale-deed-house-preview" }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      
      {/* 1. ACTUAL RAW BACKGROUND IMAGE */}
      <div style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 0, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        {/* Removed white overlay and blur to match your actual background requirement */}
      </div>

      {/* 2. MAIN INTERFACE CARD */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'rgba(255, 255, 255, 0.95)', width: '90%', maxWidth: '1050px', borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', padding: '50px' }}>
        
        {/* MODIFIED BACK BUTTON: Now points to /explore (Property Type Page) */}
        <Link href="/explore" style={{ position: 'absolute', top: '40px', left: '40px' }}>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png" 
            alt="back" 
            style={{ width: '22px', opacity: '0.7', cursor: 'pointer' }} 
          />
        </Link>

        {/* HEADER & SUB-HEADING */}
        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#1e293b', textAlign: 'center', marginBottom: '10px' }}>House Documents</h1>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '35px', fontSize: '16px' }}>Select the legal document you wish to generate or review.</p>

        {/* SEARCH BAR */}
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '12px 25px', marginBottom: '45px', maxWidth: '750px', margin: '0 auto 45px auto' }}>
          <input 
            type="text" 
            placeholder="Search House Documents (e.g., Sale Deed, Agreement of Sale)..." 
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: '15px' }}
          />
          <img src="https://cdn-icons-png.flaticon.com/512/622/622669.png" alt="search" style={{ width: '18px', opacity: 0.4 }} />
        </div>

        {/* 8-CARD GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          {documents.map((doc, index) => (
            <div 
              key={index} 
              onClick={() => router.push(doc.path)}
              style={{
                display: 'flex', gap: '20px', padding: '25px', borderRadius: '18px', backgroundColor: '#fff',
                border: '2px solid #3b82f6', cursor: 'pointer', transition: 'transform 0.2s ease',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.05)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'fit-content' }}>
                <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="doc" style={{ width: '24px' }} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b', margin: '0 0 5px 0' }}>{doc.title}</h3>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{doc.desc}</p>
                <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold', display: 'block', marginTop: '10px' }}>Preview Now →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}