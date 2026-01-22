"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState({ name: "User", email: "loading..." });

  useEffect(() => {
    // Dynamically pulls the email of whoever logged into this machine
    const loggedInEmail = localStorage.getItem('userEmail');
    if (loggedInEmail) {
      const nameFromEmail = loggedInEmail.split('@')[0];
      setUser({
        name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
        email: loggedInEmail
      });
    }
  }, []);

  // SEARCH LOGIC: Handles direct routing to house templates
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.toLowerCase();
    
    // Check for "house" and "sale deed" keywords for direct redirection
    if (query.includes("house") && (query.includes("sale") || query.includes("deed"))) {
      router.push('/house-sale-deed-info'); 
    } 
    else if (query.includes("explore") || query.includes("property")) {
      router.push('/explore');
    } 
    else if (query.includes("registration") || query.includes("required")) {
      router.push('/registration-info');
    }
    else {
      alert("No direct match found. Try searching for 'sale deed for house'.");
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif", position: 'relative', overflow: 'hidden' }}>
      
      {/* PROFESSIONAL BACKGROUND */}
      <div style={{ 
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', 
        zIndex: -1 
      }} />

      {/* SIDEBAR TOGGLE */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        style={{ 
          position: 'fixed', top: '25px', left: isSidebarOpen ? '300px' : '25px', 
          zIndex: 200, padding: '12px', backgroundColor: '#1e293b', color: 'white', 
          border: 'none', borderRadius: '8px', cursor: 'pointer', transition: '0.3s ease',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        {isSidebarOpen ? '✕' : '☰'}
      </button>

      {/* SIDEBAR */}
      <aside style={{ 
        width: isSidebarOpen ? '280px' : '0', overflow: 'hidden', transition: 'width 0.3s ease',
        backgroundColor: '#1e293b', color: 'white', display: 'flex', flexDirection: 'column',
        zIndex: 100, height: '100vh', position: 'fixed', boxShadow: '10px 0 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ padding: '30px', width: '280px', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#3b82f6', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' }}>
              {user.name[0]}
            </div>
            <h3 style={{ margin: '5px 0', fontSize: '20px', fontWeight: '600' }}>{user.name}</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>{user.email}</p>
          </div>
          <nav style={{ flexGrow: 1 }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li onClick={() => router.push('/welcome')} style={{ padding: '14px 20px', borderRadius: '12px', backgroundColor: '#334155', cursor: 'pointer', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>🏠 Dashboard</li>
              <li onClick={() => router.push('/explore')} style={{ padding: '14px 20px', borderRadius: '12px', cursor: 'pointer', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>📄 Create Document</li>
              <li onClick={() => router.push('/property-type')} style={{ padding: '14px 20px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>🏘️ Property Types</li>
            </ul>
          </nav>
          <button onClick={() => { localStorage.removeItem('userEmail'); router.push('/login'); }} style={{ width: '100%', padding: '14px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Logout</button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ 
        flexGrow: 1, marginLeft: isSidebarOpen ? '280px' : '0', transition: 'margin-left 0.3s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'
      }}>
        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.98)', 
          padding: '80px 60px', 
          borderRadius: '32px', 
          textAlign: 'center', 
          maxWidth: '1100px', 
          width: '92%', 
          boxShadow: '0 20px 70px rgba(0,0,0,0.15)',
          backdropFilter: 'blur(10px)'
        }}>
          <h1 style={{ color: '#0f172a', fontSize: '42px', marginBottom: '12px', fontWeight: '800' }}>Welcome to LegalDoc Assist</h1>
          <p style={{ color: '#64748b', fontSize: '18px', marginBottom: '50px' }}>Efficient, professional, and simplified legal documentation.</p>

          {/* DYNAMIC SEARCH BAR */}
          <div style={{ maxWidth: '750px', margin: '0 auto 60px', position: 'relative' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '25px', fontSize: '20px', color: '#94a3b8' }}>🔍</div>
              <input 
                type="text" 
                placeholder="Search for documents (e.g., 'sale deed for house')..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '22px 140px 22px 65px', 
                  borderRadius: '100px', 
                  border: '1px solid #e2e8f0', 
                  fontSize: '18px', 
                  outline: 'none', 
                  backgroundColor: '#f8fafc'
                }}
              />
              <button 
                type="submit" 
                style={{ 
                  position: 'absolute', right: '10px', padding: '12px 30px', 
                  backgroundColor: '#3b82f6', color: 'white', border: 'none', 
                  borderRadius: '100px', cursor: 'pointer', fontWeight: '700'
                }}
              >
                Search
              </button>
            </form>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '35px' }}>
            <div onClick={() => router.push('/registration-info')} style={{ padding: '50px 30px', border: '1px solid #f1f5f9', borderRadius: '28px', cursor: 'pointer', backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '55px', marginBottom: '20px' }}>📑</div>
              <h3 style={{ fontSize: '24px', color: '#1e293b', fontWeight: '700' }}>Registration Documents</h3>
            </div>

            <div onClick={() => router.push('/explore')} style={{ padding: '50px 30px', border: '1px solid #f1f5f9', borderRadius: '28px', cursor: 'pointer', backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '55px', marginBottom: '20px' }}>🎁</div>
              <h3 style={{ fontSize: '24px', color: '#1e293b', fontWeight: '700' }}>Explore Documents</h3>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}