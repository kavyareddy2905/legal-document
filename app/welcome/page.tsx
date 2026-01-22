"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomeDashboard() {
  const router = useRouter();
  // Sidebar state: false means closed, true means open
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const user = {
    name: "Kavya",
    email: "kavya@legalassist.com",
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: 'white' }}>
      
      {/* --- SIDEBAR TOGGLE ICON (Always visible on white background) --- */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        style={{ 
          position: 'fixed', 
          top: '20px', 
          left: isSidebarOpen ? '290px' : '20px', // Moves with sidebar
          zIndex: 200, 
          padding: '10px', 
          backgroundColor: '#1e293b', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          transition: 'left 0.3s ease'
        }}
      >
        {isSidebarOpen ? '✕' : '☰'}
      </button>

      {/* --- SIDEBAR --- */}
      <aside style={{ 
        width: isSidebarOpen ? '280px' : '0', 
        overflow: 'hidden',
        transition: 'width 0.3s ease',
        backgroundColor: '#1e293b', 
        color: 'white', 
        display: 'flex', 
        flexDirection: 'column',
        zIndex: 100,
        height: '100vh',
        position: 'fixed'
      }}>
        <div style={{ padding: '25px', width: '280px', display: 'flex', flexDirection: 'column', height: '100%' }}>
          
          {/* Profile Section */}
          <div style={{ textAlign: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid #334155' }}>
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', backgroundColor: '#3b82f6', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold' }}>
              {user.name[0]}
            </div>
            <h3 style={{ margin: '5px 0', fontSize: '18px' }}>{user.name}</h3>
            <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>{user.email}</p>
          </div>

          {/* Sidebar Menu */}
          <nav style={{ flexGrow: 1 }}>
            <div style={{ color: '#64748b', fontSize: '11px', textTransform: 'uppercase', marginBottom: '15px', fontWeight: 'bold' }}>Main Menu</div>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li onClick={() => router.push('/welcome')} style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#334155', cursor: 'pointer', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                🏠 Dashboard
              </li>
              <li onClick={() => router.push('/house-sale-deed-info')} style={{ padding: '12px 15px', borderRadius: '8px', cursor: 'pointer', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                📄 Create Document
              </li>
              <li onClick={() => router.push('/property-type')} style={{ padding: '12px 15px', borderRadius: '8px', cursor: 'pointer', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                🏘️ Property Types
              </li>
            </ul>
          </nav>

          {/* Logout Button */}
          <button 
            onClick={() => router.push('/login')}
            style={{ 
              width: '100%', 
              padding: '12px', 
              backgroundColor: '#ef4444', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              marginBottom: '20px'
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT (White Background) --- */}
      <main style={{ 
        flexGrow: 1, 
        marginLeft: isSidebarOpen ? '280px' : '0', 
        transition: 'margin-left 0.3s ease',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: 'white',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', width: '100%', maxWidth: '1000px', padding: '40px' }}>
          <h1 style={{ color: '#1e293b', fontSize: '36px', marginBottom: '50px', fontWeight: 'bold' }}>Welcome to LegalDoc Assist</h1>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            
            <div 
              onClick={() => router.push('/registration-info')} 
              style={{ padding: '50px', border: '1px solid #e2e8f0', borderRadius: '24px', cursor: 'pointer', backgroundColor: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
            >
              <div style={{ fontSize: '50px', marginBottom: '20px' }}>📄</div>
              <h3 style={{ fontSize: '22px', color: '#1e293b', marginBottom: '10px' }}>Documents Required for Registration</h3>
              <p style={{ color: '#64748b', fontSize: '14px' }}>Find all required documents and attachments for property registration.</p>
            </div>

            <div 
              onClick={() => router.push('/explore')} 
              style={{ padding: '50px', border: '1px solid #e2e8f0', borderRadius: '24px', cursor: 'pointer', backgroundColor: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
            >
              <div style={{ fontSize: '50px', marginBottom: '20px' }}>🎁</div>
              <h3 style={{ fontSize: '22px', color: '#1e293b', marginBottom: '10px' }}>Explore Documents</h3>
              <p style={{ color: '#64748b', fontSize: '14px' }}>Browse and create professional legal documents.</p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}