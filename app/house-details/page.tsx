"use client";
import React from 'react';
import Link from 'next/link';

export default function HouseDocumentsPage() {
  const documents = [
    { title: "House Sale Deed", desc: "Official document for the transfer of house ownership." },
    { title: "Residential Rental Agreement", desc: "Legal contract between landlord and tenant." },
    { title: "House Construction Contract", desc: "Agreement for building or renovating a residential property." },
    { title: "Gift Deed for House", desc: "Legal document for gifting house property to a relative." },
    { title: "House Lease Agreement", desc: "Long-term residential leasing contract details." },
    { title: "Occupancy Certificate", desc: "Official permission to occupy the residential building." }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. SHARED BACKGROUND */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. MAIN CONTAINER */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '1000px', borderRadius: '12px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', padding: '40px', boxSizing: 'border-box' }}>
        
        {/* BACK BUTTON */}
        <Link href="/explore" style={{ position: 'absolute', top: '30px', left: '30px', textDecoration: 'none' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/271/271228.png" alt="back" style={{ width: '22px', opacity: '0.7' }} />
        </Link>

        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#333', textAlign: 'center', marginBottom: '30px' }}>House Documents</h1>

        {/* SEARCH BAR */}
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '8px', padding: '10px 20px', marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px auto' }}>
          <input 
            type="text" 
            placeholder="Search House Documents (e.g., House Sale Deed, Residential Lease)..." 
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '15px' }}
          />
          <img src="https://cdn-icons-png.flaticon.com/512/622/622669.png" alt="search" style={{ width: '20px', opacity: 0.5 }} />
        </div>

        {/* DOCUMENT GRID */}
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