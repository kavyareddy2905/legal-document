"use client";
import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. BACKGROUND IMAGE - Ensuring full screen coverage */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          backgroundImage: "url('/legal-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Light overlay to match Picture 1 */}
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. THE FLOATING WHITE CARD - Replica of Picture 1 */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'white',
        width: '420px',
        borderRadius: '8px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        
        {/* Blue Header matching Picture 1 */}
        <div style={{ padding: '24px 0', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '600', color: '#337ab7', margin: 0 }}>
            Login to LegalDoc Assist
          </h1>
        </div>

        {/* Input Form Fields */}
        <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>Username</label>
            <input 
              type="text" 
              placeholder="Username" 
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '4px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
            <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>Password</label>
            <input 
              type="password" 
              placeholder="Password" 
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '4px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {/* Login Button matching the specific blue */}
          <Link href="/welcome" style={{ textDecoration: 'none', marginTop: '8px' }}>
            <button style={{
              width: '100%',
              backgroundColor: '#337ab7',
              color: 'white',
              padding: '12px',
              borderRadius: '4px',
              border: 'none',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              Login
            </button>
          </Link>

          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            <button style={{ color: '#337ab7', fontSize: '14px', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}