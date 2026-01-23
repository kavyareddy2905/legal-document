"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  // THE SEARCH REDIRECT LOGIC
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
      
      {/* 1. SLIDING SIDEBAR DASHBOARD */}
      <div style={{ 
        position: 'fixed', top: 0, left: isSidebarOpen ? '0' : '-350px', 
        width: '320px', height: '100vh', backgroundColor: '#0f172a', 
        zIndex: 2000, transition: '0.5s cubic-bezier(0.4, 0, 0.2, 1)', 
        padding: '40px 30px', color: 'white', boxShadow: '10px 0 30px rgba(0,0,0,0.3)'
      }}>
        {/* USER ID DISPLAY */}
        <div style={{ marginBottom: '40px', borderBottom: '1px solid #1e293b', paddingBottom: '25px' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8', letterSpacing: '1px' }}>VERIFIED COUNSEL</p>
          <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>ID: COUNSEL-9921</p>
        </div>

        {/* ENHANCED SIDEBAR FEATURES */}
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

      {/* 3. MAIN CONTENT (HIGH ELEVATION) */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '10px' }}>
        <h1 style={elevatedHeadingStyle}>Welcome to LegalDoc Assist</h1>
        <p style={{ fontSize: '18px', color: '#475569', marginBottom: '30px' }}>Efficient, professional, and simplified legal documentation.</p>

        {/* SEARCH BAR */}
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

        {/* FEATURE CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '90%', maxWidth: '1050px' }}>
          <div onClick={() => router.push('/guides')} style={mainCardStyle}>
            <div style={{fontSize: '50px', marginBottom: '15px'}}>📑</div>
            <h2 style={{fontSize: '22px', fontWeight: '800'}}>Required Documents for Registration</h2>
          </div>
          <div onClick={() => router.push('/explore')} style={mainCardStyle}>
            <div style={{fontSize: '50px', marginBottom: '15px'}}>📂</div>
            <h2 style={{fontSize: '22px', fontWeight: '800'}}>Explore Templates</h2>
          </div>
        </div>
      </main>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} style={overlayStyle}></div>}
    </div>
  );
}

// STYLES
const sideLinkStyle = { cursor: 'pointer', padding: '15px 20px', borderRadius: '12px', transition: '0.3s', fontSize: '16px', fontWeight: '600', backgroundColor: 'rgba(255,255,255,0.05)' };
const menuBtnStyle = { background: '#1e293b', border: 'none', padding: '12px', borderRadius: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column' as const, gap: '4px' };
const lineStyle = { width: '22px', height: '2px', backgroundColor: 'white' };
const overlayStyle = { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1500 };
const elevatedHeadingStyle = { fontSize: '64px', fontWeight: '800', color: '#1e293b', marginBottom: '5px', letterSpacing: '-1.5px', fontFamily: "'Playfair Display', serif" };
const searchInputStyle: React.CSSProperties = { width: '100%', padding: '20px 30px', borderRadius: '100px', border: '1px solid #e2e8f0', boxShadow: '0 15px 30px rgba(0,0,0,0.05)', fontSize: '16px', outline: 'none', backgroundColor: 'rgba(255, 255, 255, 0.98)' };
const searchBtnStyle: React.CSSProperties = { position: 'absolute', right: '10px', top: '8px', padding: '12px 30px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '100px', fontWeight: 'bold', cursor: 'pointer' };
const mainCardStyle = { backgroundColor: 'rgba(255, 255, 255, 0.95)', padding: '40px 30px', borderRadius: '35px', cursor: 'pointer', transition: '0.3s', boxShadow: '0 15px 30px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' };