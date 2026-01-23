"use client";
import React, { useState, useEffect } from 'react'; // Added useEffect for name retrieval
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null); 
  // 👤 DYNAMIC USERNAME STATE
  const [userName, setUserName] = useState("Counsel"); 
  const router = useRouter();

  // 🔄 RETRIEVE SAVED NAME ON LOAD
  useEffect(() => {
    const storedName = localStorage.getItem('userFullName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  // 🚀 FIXED SEARCH LOGIC (UNCHANGED STRUCTURE)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Normalize query: trim whitespace and convert to lowercase
    const query = searchQuery.toLowerCase().trim();

    // Mapping keywords to routes
    if (query.includes("house") && query.includes("sale")) {
      router.push("/house-sale-deed-preview");
    } else if (query.includes("plot") && query.includes("sale")) {
      router.push("/sale-plot-preview");
    } else if (query.includes("house")) {
      router.push("/house-details");
    } else if (query.includes("plot")) {
      router.push("/plot-details");
    } else if (query.includes("guide") || query.includes("checklist") || query.includes("registration")) {
      router.push("/guides");
    } else if (query.includes("template") || query.includes("vault") || query.includes("explore")) {
      router.push("/explore");
    } else {
      alert("No matching document found. Try searching for 'House Sale Deed' or 'Plot Sale'.");
    }
  };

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
          {/* ✅ DYNAMIC USERNAME DISPLAY */}
          <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>ID: {userName}</p>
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
        <div style={{ fontSize: '26px', fontWeight: '900', color: '#1e293b', marginLeft: '20px', fontFamily: 'serif' }}>
          LegalDoc <span style={{color: '#3b82f6'}}>Assist</span>
        </div>
      </nav>

      {/* 3. MAIN CONTENT */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '10px' }}>
        <h1 style={elevatedHeadingStyle}>Welcome to LegalDoc Assist</h1>
        <p style={{ fontSize: '18px', color: '#475569', marginBottom: '30px' }}>Efficient, professional, and simplified legal documentation.</p>

        {/* SEARCH BAR (FORM WRAPPER ENSURES SUBMIT WORKS) */}
        <form onSubmit={handleSearch} style={{ position: 'relative', width: '90%', maxWidth: '700px', marginBottom: '45px' }}>
          <input 
            type="text" 
            placeholder="Search for documents (e.g., 'House Sale')..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={searchInputStyle} 
          />
          <button type="submit" style={searchBtnStyle}>Search</button>
        </form>

        {/* 💎 FIXED DYNAMIC GLOWING CARDS */}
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

// 💎 REFINED STYLES (REMAIN UNCHANGED)
const sideLinkStyle = { cursor: 'pointer', padding: '15px 20px', borderRadius: '12px', transition: '0.3s', fontSize: '16px', fontWeight: '600', backgroundColor: 'rgba(255,255,255,0.05)' };
const menuBtnStyle = { background: '#1e293b', border: 'none', padding: '12px', borderRadius: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column' as const, gap: '4px' };
const lineStyle = { width: '22px', height: '2px', backgroundColor: 'white' };
const overlayStyle = { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 1500 };
const elevatedHeadingStyle = { fontSize: '56px', fontWeight: '800', color: '#1e293b', marginBottom: '5px', letterSpacing: '-1.5px', fontFamily: "'Playfair Display', serif" };
const searchInputStyle: React.CSSProperties = { width: '100%', padding: '20px 30px', borderRadius: '100px', border: '1px solid #e2e8f0', boxShadow: '0 15px 30px rgba(0,0,0,0.05)', fontSize: '16px', outline: 'none', backgroundColor: 'rgba(255, 255, 255, 0.98)' };
const searchBtnStyle: React.CSSProperties = { position: 'absolute', right: '10px', top: '8px', padding: '12px 30px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '100px', fontWeight: 'bold', cursor: 'pointer' };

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