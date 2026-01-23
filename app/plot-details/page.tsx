"use client";
import React from 'react';
import Link from 'next/link';

export default function PlotDocumentsPage() {
  const documents = [
    { title: "Plot Sale Deed", desc: "Primary legal document for transferring ownership of a plot from seller to buyer." },
    { title: "Plot Booking Form", desc: "Document used to initiate the purchase and reservation of a specific plot." },
    { title: "Plot Allotment Letter", desc: "Official letter issued by an authority or developer confirming plot allotment." },
    { title: "Gift Deed for Plot", desc: "Legal instrument for gifting a plot of land to a family member or trust." },
    { title: "Agreement of Sale Plot", desc: "Contract for long-term or short-term leasing of a residential or commercial plot." },
    { title: "Plot Possession Letter", desc: "Document signed when the physical possession of the plot is handed over." }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. SHARED BACKGROUND */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. MAIN CONTAINER CARD */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '1000px', borderRadius: '12px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', padding: '40px', boxSizing: 'border-box' }}>
        
        {/* PROFESSIONAL BACKWARD ARROW */}
        <Link href="/explore" style={{ position: 'absolute', top: '35px', left: '35px', textDecoration: 'none' }}>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png" 
            alt="back-arrow" 
            style={{ width: '24px', cursor: 'pointer', opacity: '0.8' }} 
          />
        </Link>

        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#333', textAlign: 'center', marginBottom: '30px' }}>
            Plot Documents
        </h1>

        {/* SEARCH BAR */}
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '8px', padding: '10px 20px', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px auto' }}>
          <input 
            type="text" 
            placeholder="Search Plot Documents (e.g., Plot Sale Deed, Allotment Letter)..." 
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '15px' }}
          />
          <img src="https://cdn-icons-png.flaticon.com/512/622/622669.png" alt="search" style={{ width: '20px', opacity: 0.5 }} />
        </div>

        {/* DOCUMENT GRID (2 Columns) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {documents.map((doc, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '15px', padding: '20px', border: '2px solid #337ab7', borderRadius: '12px', backgroundColor: '#fff', cursor: 'pointer' }}>
              <div style={{ backgroundColor: '#f0f7ff', padding: '10px', borderRadius: '8px' }}>
                <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="doc" style={{ width: '25px' }} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', color: '#000', margin: '0 0 5px 0' }}>{doc.title}</h3>
                <p style={{ fontSize: '13px', color: '#666', margin: 0, lineHeight: '1.4' }}>{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}