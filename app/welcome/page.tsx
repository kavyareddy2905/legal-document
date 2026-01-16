"use client";
import React from 'react';
import Link from 'next/link'; // THIS LINE FIXES THE ERROR

export default function WelcomeSelectionPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. BACKGROUND IMAGE */}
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
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. MAIN CONTAINER CARD */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'white',
        width: '900px',
        borderRadius: '12px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
        padding: '60px 40px',
        textAlign: 'center',
        boxSizing: 'border-box'
      }}>
        
        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#333', marginBottom: '50px' }}>
          Welcome to LegalDoc Assist
        </h1>

        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center' }}>
          
          {/* Card 1: Documents for Registration */}
          <Link href="/property-type" style={{ textDecoration: 'none', flex: 1 }}>
            <div style={{
              border: '3px solid #337ab7',
              borderRadius: '15px',
              padding: '40px 20px',
              cursor: 'pointer',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxSizing: 'border-box',
              backgroundColor: '#fff'
            }}>
              <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="icon" style={{ width: '60px', marginBottom: '20px' }} />
              <h2 style={{ fontSize: '20px', color: '#000', margin: '0 0 10px 0' }}>Documents for Registration</h2>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>Find all required documents and attachments for property registration.</p>
            </div>
          </Link>

          {/* Card 2: Explore Documents - NOW LINKED CORRECTLY */}
          <Link href="/explore" style={{ textDecoration: 'none', flex: 1 }}>
            <div style={{
              border: '3px solid #337ab7',
              borderRadius: '15px',
              padding: '40px 20px',
              cursor: 'pointer',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxSizing: 'border-box',
              backgroundColor: '#fff'
            }}>
              <img src="https://cdn-icons-png.flaticon.com/512/2331/2331940.png" alt="icon" style={{ width: '60px', marginBottom: '20px' }} />
              <h2 style={{ fontSize: '20px', color: '#000', margin: '0 0 10px 0' }}>Explore Documents</h2>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>Browse and create legal documents.</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}