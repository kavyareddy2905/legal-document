"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function PropertyTypePage() {
  const router = useRouter();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* BACKGROUND LAYER - FIXED TO MATCH YOUR .JPG FILE */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}>
        {/* LIGHT BLEND OVERLAY */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          backgroundColor: 'rgba(255, 255, 255, 0.88)', 
          backdropFilter: 'blur(3px)' 
        }}></div>
      </div>

      {/* SELECTION CARD */}
      <div style={{ 
        position: 'relative', zIndex: 1, backgroundColor: 'white', 
        padding: '50px', borderRadius: '32px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
        width: '90%', maxWidth: '800px', textAlign: 'center' 
      }}>
        
        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Select Property Type</h1>
        <p style={{ color: '#64748b', marginBottom: '40px' }}>Choose the category for your legal documentation</p>

        {/* 2-COLUMN GRID (LAND BLOCK REMOVED) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          {/* HOUSE BLOCK */}
          <div onClick={() => router.push('/house-details')} style={cardStyle}>
            <div style={{ fontSize: '60px', marginBottom: '15px' }}>🏠</div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1e293b' }}>House</h2>
          </div>

          {/* PLOT BLOCK - COLORED ICON */}
          <div onClick={() => router.push('/plot-details')} style={cardStyle}>
            <div style={{ marginBottom: '15px' }}>
              <img 
                src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" 
                alt="Plot Icon" 
                style={{ width: '70px', height: '70px' }} 
              />
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1e293b' }}>Plot</h2>
          </div>

        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: '40px 20px', borderRadius: '24px', border: '2px solid #e2e8f0',
  cursor: 'pointer', transition: '0.3s', backgroundColor: '#fff',
  display: 'flex', flexDirection: 'column', alignItems: 'center'
};