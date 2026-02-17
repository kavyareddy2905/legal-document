"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null); // State for dynamic hover
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* 🖼️ BACKGROUND LOGIC (STRICTLY UNCHANGED) */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}></div>

      {/* 1. SIDEBAR DASHBOARD */}
      <div style={{ 
        position: 'fixed', top: 0, left: isSidebarOpen ? '0' : '-350px', 
        width: '320px', height: '100vh', backgroundColor: '#0f172a', 
        zIndex: 2000, transition: '0.5s cubic-bezier(0.4, 0, 0.2, 1)', 
        padding: '40px 30px', color: 'white', boxShadow: '10px 0 30px rgba(0,0,0,0.3)'
      }}>
        <div style={{ marginBottom: '40px', borderBottom: '1px solid #1e293b', paddingBottom: '25px' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8', letterSpacing: '1px' }}>VERIFIED COUNSEL</p>
          <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>ID: COUNSEL-9921</p>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div onClick={() => router.push('/welcome')} style={sideLinkStyle}>🏠 Home Dashboard</div>
          <div onClick={() => router.push('/explore')} style={sideLinkStyle}>📄 Create a Document</div>
          <div onClick={() => router.push('/vault')} style={sideLinkStyle}>🔐 View Saved Documents</div>
          <div onClick={() => router.push('/')} style={{...sideLinkStyle, color: '#ef4444', marginTop: '20px'}}>Logout</div>
        </nav>
      </div>

      {/* 2. TOP NAV */}
      <nav style={{ display: 'flex', alignItems: 'center', padding: '20px 50px', position: 'relative', zIndex: 100 }}>
        <button onClick={() => setIsSidebarOpen(true)} style={menuBtnStyle}>
          <div style={lineStyle}></div>
          <div style={{...lineStyle, width: '15px'}}></div>
          <div style={lineStyle}></div>
        </button>
        <div style={{ fontSize: '26px', fontWeight: '900', color: '#1e293b', fontFamily: 'serif', marginLeft: '20px' }}>
          LegalDoc <span style={{color: '#3b82f6'}}>Assist</span>
        </div>
      </nav>

      {/* 3. MAIN CONTENT */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '40px' }}>
        <h1 style={elevatedHeadingStyle}>Welcome to LegalDoc Assist</h1>
        <p style={{ fontSize: '18px', color: '#475569', marginBottom: '50px' }}>Efficient, professional, and simplified legal documentation.</p>

        {/* 💎 FIXED DYNAMIC GLOWING CARDS (SEARCH BAR REMOVED FROM ABOVE) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', width: '85%', maxWidth: '900px' }}>
          
          {/* Card 1: Registration Guides */}
          <div 
            onClick={() => router.push('/guides')} 
            onMouseEnter={() => setHoveredCard('guides')}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              ...mainCardStyle,
              transform: hoveredCard === 'guides' ? 'translateY(-8px)' : 'translateY(0)',
              borderColor: hoveredCard === 'guides' ? '#3b82f6' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: hoveredCard === 'guides' ? '0 0 20px rgba(59, 130, 246, 0.3), 0 10px 30px rgba(0, 0, 0, 0.08)' : '0 10px 25px rgba(0,0,0,0.04)'
            }}
          >
            <div style={iconBadgeStyle}>📑</div>
            <h2 style={cardTextStyle}>Required Documents <br/> for Registration</h2>
            <p style={cardSubTextStyle}>Checklist for all legal property filings</p>
          </div>

          {/* Card 2: Template Vault */}
          <div 
            onClick={() => router.push('/explore')} 
            onMouseEnter={() => setHoveredCard('explore')}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              ...mainCardStyle,
              transform: hoveredCard === 'explore' ? 'translateY(-8px)' : 'translateY(0)',
              borderColor: hoveredCard === 'explore' ? '#8b5cf6' : 'rgba(255, 255, 255, 0.5)',
              boxShadow: hoveredCard === 'explore' ? '0 0 20px rgba(139, 92, 246, 0.3), 0 10px 30px rgba(0, 0, 0, 0.08)' : '0 10px 25px rgba(0,0,0,0.04)'
            }}
          >
            <div style={iconBadgeStyle}>📂</div>
            <h2 style={cardTextStyle}>Explore <br/> Template Vault</h2>
            <p style={cardSubTextStyle}>Professional Deeds, SPAs, and Agreements</p>
          </div>
          
        </div>
      </main>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} style={overlayStyle}></div>}
    </div>
  );
}

// 💎 REFINED STYLES
const sideLinkStyle = { cursor: 'pointer', padding: '15px 20px', borderRadius: '12px', transition: '0.3s', fontSize: '16px', fontWeight: '600', backgroundColor: 'rgba(255,255,255,0.05)' };
const menuBtnStyle = { background: '#1e293b', border: 'none', padding: '12px', borderRadius: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column' as const, gap: '4px' };
const lineStyle = { width: '22px', height: '2px', backgroundColor: 'white' };
const overlayStyle = { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1500 };
const elevatedHeadingStyle = { fontSize: '56px', fontWeight: '800', color: '#1e293b', marginBottom: '5px', letterSpacing: '-1.5px', fontFamily: "'Playfair Display', serif" };

const mainCardStyle = { 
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
  justifyContent: 'center'
};

const iconBadgeStyle = { fontSize: '55px', marginBottom: '15px' };
const cardTextStyle = { fontSize: '22px', fontWeight: '800', color: '#0f172a', lineHeight: '1.2', margin: 0 };
const cardSubTextStyle = { fontSize: '14px', color: '#64748b', marginTop: '10px', fontWeight: '500' };