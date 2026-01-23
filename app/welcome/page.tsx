"use client";
import React, { useState, useEffect } from 'react'; // Added useEffect
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  // New state to hold the dynamic user name
  const [userName, setUserName] = useState("COUNSEL-9921"); 
  const router = useRouter();

  // Logic to fetch the user's name from storage after signing up
  useEffect(() => {
    const storedName = localStorage.getItem('userFullName') || localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName.toUpperCase());
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase();

    if (query.includes("house") && query.includes("sale")) {
      router.push("/house-sale-deed-preview");
    } else if (query.includes("plot") && query.includes("sale")) {
      router.push("/sale-plot-preview");
    } else if (query.includes("house")) {
      router.push("/house-details");
    } else if (query.includes("plot")) {
      router.push("/plot-details");
    } else {
      alert("No matching document found. Try 'House Sale' or 'Plot Sale'.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* BACKGROUND REMAINS UNCHANGED */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}></div>

      {/* 1. SLIDING SIDEBAR DASHBOARD */}
      <div style={{ 
        position: 'fixed', top: 0, left: isSidebarOpen ? '0' : '-350px', 
        width: '320px', height: '100vh', backgroundColor: '#0f172a', 
        zIndex: 2000, transition: '0.5s cubic-bezier(0.4, 0, 0.2, 1)', 
        padding: '40px 30px', color: 'white', boxShadow: '10px 0 30px rgba(0,0,0,0.3)'
      }}>
        <div style={{ marginBottom: '40px', borderBottom: '1px solid #1e293b', paddingBottom: '25px' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8', letterSpacing: '1px' }}>VERIFIED COUNSEL</p>
          {/* Dynamic Name applied here */}
          <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>ID: {userName}</p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div onClick={() => router.push('/welcome')} style={sideLinkStyle}>🏠 Home Dashboard</div>
          <div onClick={() => router.push('/explore')} style={sideLinkStyle}>📄 Create a Document</div>
          <div onClick={() => router.push('/vault')} style={sideLinkStyle}>🔐 View Saved Documents</div>
          <div onClick={() => router.push('/')} style={{...sideLinkStyle, color: '#ef4444', marginTop: '20px'}}>Logout</div>
        </nav>
      </div>

      {/* 2. TOP BRANDING BAR */}
      <nav style={{ display: 'flex', alignItems: 'center', padding: '20px 50px', position: 'relative', zIndex: 100 }}>
        <button onClick={() => setIsSidebarOpen(true)} style={menuBtnStyle}>
          <div style={lineStyle}></div>
          <div style={{...lineStyle, width: '15px'}}></div>
          <div style={lineStyle}></div>
        </button>
        <div style={{ fontSize: '26px', fontWeight: '900', color: '#1e293b', marginLeft: '20px', fontFamily: 'serif' }}>
          LegalDoc <span style={{color: '#3b82f6'}}>Assist</span>
        </div>
      </nav>

      {/* 3. MAIN CONTENT */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '10px' }}>
        <h1 style={elevatedHeadingStyle}>Welcome to LegalDoc Assist</h1>
        <p style={{ fontSize: '18px', color: '#475569', marginBottom: '30px' }}>Efficient, professional, and simplified legal documentation.</p>

        <form onSubmit={handleSearch} style={{ position: 'relative', width: '90%', maxWidth: '700px', marginBottom: '45px' }}>
          <input 
            type="text" 
            placeholder="Search for documents..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={searchInputStyle} 
          />
          <button type="submit" style={searchBtnStyle}>Search</button>
        </form>

        {/* FEATURE CARDS WITH IMPROVED OUTLINES */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '90%', maxWidth: '1050px' }}>
          <div onClick={() => router.push('/guides')} style={mainCardStyle}>
            <div style={{fontSize: '50px', marginBottom: '15px'}}>📑</div>
            <h2 style={{fontSize: '22px', fontWeight: '800', color: '#0f172a'}}>Required Documents for Registration</h2>
            <p style={{fontSize: '14px', color: '#64748b'}}>A comprehensive checklist for all legal property filings.</p>
          </div>
          <div onClick={() => router.push('/explore')} style={mainCardStyle}>
            <div style={{fontSize: '50px', marginBottom: '15px'}}>📂</div>
            <h2 style={{fontSize: '22px', fontWeight: '800', color: '#0f172a'}}>Explore Templates</h2>
            <p style={{fontSize: '14px', color: '#64748b'}}>Browse through professional Deeds, SPAs, and Agreements.</p>
          </div>
        </div>
      </main>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} style={overlayStyle}></div>}
    </div>
  );
}

// 💎 IMPROVISED PROFESSIONAL STYLES
const sideLinkStyle = { cursor: 'pointer', padding: '15px 20px', borderRadius: '12px', transition: '0.3s', fontSize: '16px', fontWeight: '600', backgroundColor: 'rgba(255,255,255,0.05)' };
const menuBtnStyle = { background: '#1e293b', border: 'none', padding: '12px', borderRadius: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column' as const, gap: '4px' };
const lineStyle = { width: '22px', height: '2px', backgroundColor: 'white' };
const overlayStyle = { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1500 };

const elevatedHeadingStyle = { 
  fontSize: '64px', 
  fontWeight: '900', 
  color: '#0f172a', 
  marginBottom: '5px', 
  letterSpacing: '-2px', 
  fontFamily: "'Playfair Display', serif",
  textShadow: '0 2px 10px rgba(0,0,0,0.05)'
};

const searchInputStyle: React.CSSProperties = { 
  width: '100%', 
  padding: '24px 35px', 
  borderRadius: '100px', 
  border: '1px solid rgba(15, 23, 42, 0.1)', 
  boxShadow: '0 20px 40px rgba(0,0,0,0.08)', 
  fontSize: '17px', 
  outline: 'none', 
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(5px)' 
};

const searchBtnStyle: React.CSSProperties = { 
  position: 'absolute', 
  right: '12px', 
  top: '10px', 
  padding: '14px 35px', 
  backgroundColor: '#3b82f6', 
  color: 'white', 
  border: 'none', 
  borderRadius: '100px', 
  fontWeight: 'bold', 
  cursor: 'pointer',
  transition: '0.3s'
};

const mainCardStyle = { 
  backgroundColor: 'rgba(255, 255, 255, 0.9)', 
  backdropFilter: 'blur(10px)',
  padding: '50px 40px', 
  borderRadius: '32px', 
  cursor: 'pointer', 
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease', 
  boxShadow: '0 10px 30px rgba(0,0,0,0.04)', 
  border: '1px solid rgba(255, 255, 255, 0.8)',
  outline: '1px solid rgba(15, 23, 42, 0.05)',
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center'
};