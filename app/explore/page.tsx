"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function ExploreProperty() {
  const router = useRouter();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* 1. ACTUAL RAW BACKGROUND (NO BLENDING/NO BLUR) */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}></div>

      {/* STYLISH BACK BUTTON - UPDATED TO REDIRECT TO /welcome */}
      <button 
        onClick={() => router.push('/welcome')} 
        style={stylishBackBtn}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,1)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.7)'}
      >
        <span style={{ marginRight: '8px' }}>←</span> Back to Dashboard
      </button>

      {/* 2. SELECTION CARD */}
      <div style={{ 
        position: 'relative', 
        zIndex: 1, 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        padding: '60px', 
        borderRadius: '40px', 
        boxShadow: '0 30px 60px rgba(0,0,0,0.15)', 
        width: '90%', 
        maxWidth: '850px', 
        textAlign: 'center',
        border: '1px solid rgba(255,255,255,0.3)'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: '900', color: '#1e293b', marginBottom: '10px', letterSpacing: '-1px', fontFamily: "'Playfair Display', serif" }}>
          Select Property Type
        </h1>
        <p style={{ color: '#64748b', marginBottom: '50px', fontSize: '18px' }}>
          Streamlined legal drafting for your assets.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* HOUSE CARD */}
          <div onClick={() => router.push('/house-details')} style={cardStyle}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>🏠</div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e293b' }}>House</h2>
          </div>

          {/* PLOT CARD */}
          <div onClick={() => router.push('/plot-details')} style={cardStyle}>
            <div style={{ marginBottom: '20px' }}>
              <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="Plot" style={{ width: '75px' }} />
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e293b' }}>Plot</h2>
          </div>

        </div>
      </div>
    </div>
  );
}

// STYLES MAINTAINED AS PER YOUR REQUEST
const stylishBackBtn: React.CSSProperties = {
  position: 'fixed', top: '40px', left: '40px', padding: '12px 24px',
  backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)',
  border: '1px solid #e2e8f0', borderRadius: '15px', cursor: 'pointer',
  fontWeight: 'bold', color: '#1e293b', transition: '0.3s', zIndex: 100,
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
};

const cardStyle = {
  padding: '50px 20px', borderRadius: '30px', border: '2px solid #f1f5f9',
  cursor: 'pointer', transition: '0.3s', backgroundColor: '#fff',
  boxShadow: '0 10px 20px rgba(0,0,0,0.02)'
};