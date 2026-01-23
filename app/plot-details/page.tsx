"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PlotDetailsPage() {
  const router = useRouter();

  // STYLES DEFINED INSIDE FUNCTION TO PREVENT ERRORS
  const plotDocuments = [
    { title: "Special Power of Attorney", desc: "Authorize a representative to manage plot legalities.", path: "/spa-plot-preview" },
    { title: "Cancellation Deed for Plot", desc: "Revoke a previously registered plot sale agreement.", path: "/cancellation-plot-preview" },
    { title: "Partition Deed for Plot", desc: "Legal division of plot property among joint owners.", path: "/partition-plot-preview" },
    { title: "Gift Deed for Plot", desc: "Transfer plot ownership as a gift to family members.", path: "/gift-plot-preview" },
    { title: "Agreement of Sale (Plot)", desc: "Foundational contract for plot purchase terms.", path: "/agreement-plot-preview" },
    // PATH UPDATED TO MATCH THE PREVIEW PAGE CODE PROVIDED
    { title: "Death Sale Deed (Plot)", desc: "Plot transfer specifically involving deceased owners.", path: "/death-sale-deed-preview" }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        zIndex: 0, 
        backgroundImage: "url('/legal-bg.jpg')", // Use the same background as your house page
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        {/* BLUR OVERLAY TO MAKE TEXT READABLE */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.4)', backdropFilter: 'blur(4px)' }}></div>
      </div>

      {/* 2. MAIN INTERFACE CARD */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        backgroundColor: 'white', 
        width: '90%', 
        maxWidth: '1050px', 
        borderRadius: '24px', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.2)', 
        padding: '50px' 
      }}>
        
        {/* BACK BUTTON */}
        <Link href="/explore" style={{ position: 'absolute', top: '40px', left: '40px' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/271/271228.png" alt="back" style={{ width: '22px', opacity: '0.7', cursor: 'pointer' }} />
        </Link>

        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#1e293b', textAlign: 'center', marginBottom: '10px' }}>
          Plot Documents
        </h1>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '40px' }}>
          Select the legal document you wish to generate for your plot property.
        </p>

        {/* 6-CARD GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          {plotDocuments.map((doc, index) => (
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