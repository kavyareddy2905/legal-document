"use client";
import React from 'react';
import Link from 'next/link';

export default function HouseDocumentsPage() {
  const documents = [
    { title: "House Sale Deed", desc: "Official document for the transfer of house ownership.", path: "/house-sale-deed-info" },
    { title: "Residential Rental Agreement", desc: "Legal contract between landlord and tenant.", path: "#" },
    { title: "House Construction Contract", desc: "Agreement for building residential property.", path: "#" },
    { title: "Gift Deed for House", desc: "Legal document for gifting house property.", path: "#" },
    { title: "Agreement of Sale Plot", desc: "Long-term residential leasing contract.", path: "#" },
    { title: "Occupancy Certificate", desc: "Official permission to occupy the building.", path: "#" }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '1000px', borderRadius: '12px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', padding: '40px' }}>
        <Link href="/explore" style={{ position: 'absolute', top: '30px', left: '30px' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/271/271228.png" alt="back" style={{ width: '22px', opacity: '0.7' }} />
        </Link>
        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#333', textAlign: 'center', marginBottom: '30px' }}>House Documents</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {documents.map((doc, index) => (
            <Link key={index} href={doc.path} style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', gap: '15px', padding: '20px', border: '2px solid #337ab7', borderRadius: '12px', backgroundColor: '#fff' }}>
                <div style={{ backgroundColor: '#f0f7ff', padding: '10px', borderRadius: '8px' }}>
                  <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="doc" style={{ width: '25px' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', color: '#000', margin: '0' }}>{doc.title}</h3>
                  <p style={{ fontSize: '13px', color: '#666', margin: '5px 0 0 0' }}>{doc.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}