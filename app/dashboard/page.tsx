"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function PremiumDashboard() {
  const router = useRouter();

  const features = [
    { title: "Property Selection", icon: "🏛️", desc: "Select House or Plot documents", link: "/explore" },
    { title: "Drafting Vault", icon: "📂", desc: "Access your saved legal drafts", link: "/vault" },
    { title: "Step-by-Step Guide", icon: "📖", desc: "Registration process walkthrough", link: "/guides" }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
      
      {/* 1. BLENDED BACKGROUND - FIXED FOR YOUR JPG */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)' }}></div>
      </div>

      {/* 2. GLASS NAV BAR */}
      <nav style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '20px 60px', backgroundColor: 'rgba(255, 255, 255, 0.7)', 
        borderBottom: '1px solid #e2e8f0', backdropFilter: 'blur(15px)', position: 'sticky', top: 0, zIndex: 10 
      }}>
        <div style={{ fontSize: '26px', fontWeight: '900', color: '#1e293b', letterSpacing: '-1.5px' }}>
          LegalDoc<span style={{color: '#3b82f6'}}>Assist</span>
        </div>
        <button onClick={() => router.push('/')} style={{ padding: '10px 25px', backgroundColor: '#fef2f2', color: '#ef4444', borderRadius: '12px', border: '1px solid #fee2e2', fontWeight: 'bold', cursor: 'pointer' }}>
          Logout
        </button>
      </nav>

      {/* 3. MAIN DASHBOARD CONTENT */}
      <main style={{ padding: '80px 60px', maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ marginBottom: '60px' }}>
            <h1 style={{ fontSize: '52px', fontWeight: '900', color: '#0f172a', marginBottom: '15px' }}>Welcome, Counsel.</h1>
            <p style={{ fontSize: '20px', color: '#64748b' }}>Precision-driven legal document generation.</p>
        </div>

        {/* FEATURE GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
          {features.map((item, index) => (
            <div 
              key={index}
              onClick={() => router.push(item.link)}
              style={cardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-15px)';
                e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.borderColor = '#3b82f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <div style={{ fontSize: '50px', marginBottom: '25px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#1e293b', marginBottom: '12px' }}>{item.title}</h3>
              <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.7' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: 'white', padding: '50px 40px', borderRadius: '30px', 
  border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.4s ease'
};