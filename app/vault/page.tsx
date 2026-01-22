"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function MyVault() {
  const router = useRouter();

  // Mock data for saved documents
  const savedDocs = [
    { id: 1, name: "House Sale Deed - Banjara Hills", date: "2026-01-20", status: "Draft" },
    { id: 2, name: "Plot Gift Deed - Gachibowli", date: "2026-01-15", status: "Completed" }
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* RAW BACKGROUND */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      <nav style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
        <button 
          onClick={() => router.push('/welcome')} 
          style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer' }}
        >
          ← Back
        </button>
        <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#1e293b', fontFamily: "'Playfair Display', serif", margin: 0 }}>
          My Saved Vault
        </h1>
      </nav>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '900px' }}>
        {savedDocs.map(doc => (
          <div key={doc.id} style={vaultCardStyle}>
            <div>
              <h3 style={{ margin: 0, color: '#0f172a', fontSize: '20px' }}>{doc.name}</h3>
              <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#64748b' }}>Modified: {doc.date}</p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
                <span style={{ backgroundColor: doc.status === 'Completed' ? '#dcfce7' : '#fef9c3', color: doc.status === 'Completed' ? '#166534' : '#854d0e', padding: '6px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                {doc.status}
                </span>
                <button style={{ border: '1px solid #e2e8f0', background: 'white', padding: '5px 10px', borderRadius: '8px', cursor: 'pointer' }}>View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const vaultCardStyle = { 
    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
    padding: '25px', 
    borderRadius: '20px', 
    boxShadow: '0 10px 20px rgba(0,0,0,0.05)', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    border: '1px solid #f1f5f9'
};