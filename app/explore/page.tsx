"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function ExplorePage() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* --- BACKGROUND LOGIC (MATCHING WELCOME PAGE) --- */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}></div>

      {/* TOP NAV BAR */}
      <nav style={{ padding: '25px 50px', display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
        <button 
          onClick={() => router.push('/welcome')} 
          style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: 'white', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ← Back
        </button>
        <div style={{ fontSize: '24px', fontWeight: '900', color: '#1e293b', marginLeft: '20px', fontFamily: 'serif' }}>
          Select <span style={{color: '#3b82f6'}}>Property Type</span>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '60px' }}>
        <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#1e293b', marginBottom: '10px' }}>What are you registering?</h1>
        <p style={{ fontSize: '18px', color: '#475569', marginBottom: '50px' }}>Choose the category that fits your property.</p>

        {/* 💎 COMPACT FEATURE CARDS WITH DYNAMIC OUTLINE */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '85%', maxWidth: '800px' }}>
          
          {/* House Selection Card */}
          <div onClick={() => router.push('/house-details')} style={mainCardStyle} className="hover-card blue-glow">
            <div style={iconBadgeStyle}>🏠</div>
            <h2 style={cardTextStyle}>House</h2>
            <p style={cardSubTextStyle}>Residential buildings & villas</p>
          </div>

          {/* Plot Selection Card */}
          <div onClick={() => router.push('/plot-details')} style={mainCardStyle} className="hover-card purple-glow">
            <div style={iconBadgeStyle}>📄</div>
            <h2 style={cardTextStyle}>Plot</h2>
            <p style={cardSubTextStyle}>Open land & agricultural plots</p>
          </div>
          
        </div>
      </main>

      {/* DYNAMIC HOVER EFFECTS */}
      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-8px);
          background-color: rgba(255, 255, 255, 0.98);
        }
        .blue-glow:hover {
          border-color: #3b82f6 !important;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), 0 10px 30px rgba(0, 0, 0, 0.08);
        }
        .purple-glow:hover {
          border-color: #8b5cf6 !important;
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3), 0 10px 30px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </div>
  );
}

// 💎 COMPACT SHARED STYLES
const mainCardStyle = { 
  position: 'relative' as const,
  backgroundColor: 'rgba(255, 255, 255, 0.92)', 
  backdropFilter: 'blur(10px)', 
  padding: '40px 30px', 
  borderRadius: '35px', 
  cursor: 'pointer', 
  transition: 'all 0.4s ease', 
  border: '2px solid rgba(255, 255, 255, 0.5)',
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center' as const,
  boxShadow: '0 10px 25px rgba(0,0,0,0.04)'
};

const iconBadgeStyle = { fontSize: '60px', marginBottom: '15px' };
const cardTextStyle = { fontSize: '24px', fontWeight: '800', color: '#0f172a', margin: 0 };
const cardSubTextStyle = { fontSize: '14px', color: '#64748b', marginTop: '10px', fontWeight: '500' };