"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UnifiedAuthPage() {
  const router = useRouter();
  const [isLoginView, setIsLoginView] = useState(false); // Starts with Sign Up view
  const [showSuccess, setShowSuccess] = useState(false);
  
  // ✅ LOGIC: STATE TO CAPTURE THE NAME
  const [fullName, setFullName] = useState("");

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ✅ LOGIC: SAVE THE NAME TO LOCAL STORAGE
    // This key 'userFullName' is retrieved by the Welcome Page useEffect
    localStorage.setItem('userFullName', fullName);
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setIsLoginView(true); // Switches to Login after successful Sign Up
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigates to the dashboard where the name is displayed
    router.push('/welcome');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      
      {showSuccess && (
        <div style={successToast}>
          ✅ Account Created! Please Login.
        </div>
      )}

      {/* ELEVATED BRANDING */}
      <div style={{ textAlign: 'center', marginBottom: '30px', marginTop: '-40px' }}>
        <h1 style={brandHeader}>LegalDoc <span style={{color: '#3b82f6'}}>Assist</span></h1>
        <p style={{ fontSize: '16px', color: '#475569', fontWeight: '500' }}>Professional Document Management</p>
      </div>

      <div style={authContainer}>
        {/* DYNAMIC VIEW SWITCHER */}
        {!isLoginView ? (
          /* SIGN UP VIEW (Initial Screen) */
          <div style={panelStyle}>
            <h2 style={panelHeaderStyle}>Sign Up</h2>
            <form onSubmit={handleSignUp}>
              <div style={inputGroup}>
                <label style={labelStyle}>Full Name</label>
                {/* ✅ LOGIC: LINKED INPUT TO STATE */}
                <input 
                  type="text" 
                  placeholder="Johnathan Doe" 
                  style={inputStyle} 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div style={inputGroup}><label style={labelStyle}>Email Address</label><input type="email" placeholder="john@example.com" style={inputStyle} required /></div>
              <div style={inputGroup}><label style={labelStyle}>Create Password</label><input type="password" placeholder="••••••••" style={inputStyle} required /></div>
              <button type="submit" style={{...primaryBtnStyle, backgroundColor: '#3b82f6'}}>Sign Up & Join</button>
            </form>
            <p style={switchTextStyle}>Already have an account? <span onClick={() => setIsLoginView(true)} style={linkStyle}>Login</span></p>
          </div>
        ) : (
          /* LOGIN VIEW (Shown after Sign Up) */
          <div style={panelStyle}>
            <h2 style={panelHeaderStyle}>Login</h2>
            <form onSubmit={handleLogin}>
              <div style={inputGroup}><label style={labelStyle}>Email / Username</label><input type="text" placeholder="your@email.com" style={inputStyle} required /></div>
              <div style={inputGroup}><label style={labelStyle}>Password</label><input type="password" placeholder="••••••••" style={inputStyle} required /></div>
              
              <div style={{ textAlign: 'right', marginBottom: '15px' }}>
                <span style={linkStyle}>Forgot Password?</span>
              </div>

              <button type="submit" style={primaryBtnStyle}>Login</button>
            </form>
            <p style={switchTextStyle}>Need an account? <span onClick={() => setIsLoginView(false)} style={linkStyle}>Sign Up</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

// STYLES (STRICTLY UNCHANGED)
const authContainer = { width: '100%', maxWidth: '450px', transition: 'all 0.5s ease' };
const brandHeader = { fontSize: '48px', fontWeight: '900', color: '#1e293b', fontFamily: "'Playfair Display', serif", letterSpacing: '-1.5px', marginBottom: '8px' };
const panelStyle = { backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)', display: 'flex', flexDirection: 'column' as const };
const panelHeaderStyle = { fontSize: '28px', fontWeight: '800', color: '#1e293b', marginBottom: '20px', textAlign: 'center' as const };
const inputGroup = { marginBottom: '15px' };
const labelStyle = { fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '5px', display: 'block', textTransform: 'uppercase' as const };
const inputStyle = { width: '100%', padding: '14px 18px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '15px', outline: 'none', backgroundColor: '#f8fafc' };
const primaryBtnStyle = { width: '100%', padding: '16px', backgroundColor: '#1e293b', color: 'white', borderRadius: '12px', border: 'none', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' };
const switchTextStyle = { textAlign: 'center' as const, marginTop: '20px', fontSize: '14px', color: '#64748b' };
const linkStyle = { color: '#3b82f6', cursor: 'pointer', fontWeight: '700' };
const successToast = { position: 'fixed' as const, top: '20px', backgroundColor: '#dcfce7', color: '#166534', padding: '12px 25px', borderRadius: '10px', border: '1px solid #bbf7d0', fontWeight: 'bold', zIndex: 3000 };