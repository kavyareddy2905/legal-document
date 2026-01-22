"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function RegistrationInfo() {
  const router = useRouter();

  // Button style for "Generate Now"
  const btnStyle = {
    padding: '6px 12px',
    borderRadius: '4px',
    border: '1px solid #3b82f6',
    color: '#3b82f6',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: '600'
  };

  // Border box style
  const boxStyle = {
    flex: 1,
    border: '2px solid #3b82f6',
    borderRadius: '12px',
    padding: '25px',
    backgroundColor: 'white',
    minHeight: '300px'
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundImage: "url('/legal-bg.jpg')", 
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        padding: '50px', 
        borderRadius: '20px', 
        width: '90%', 
        maxWidth: '1000px', 
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)' 
      }}>
        {/* Navigation Back Link */}
        <button 
          onClick={() => router.push('/welcome')} 
          style={{ marginBottom: '20px', border: 'none', background: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '14px' }}
        >
          ← Back to Dashboard
        </button>
        
        <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#1e293b', fontSize: '28px' }}>
          Required Documents for Registration
        </h1>

        <div style={{ display: 'flex', gap: '30px' }}>
          
          {/* BOX 1: Documents to Generate */}
          <div style={boxStyle}>
            <h3 style={{ marginBottom: '25px', color: '#1e293b', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
              Documents to Generate
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '15px' }}>📄 Sale Agreement</span>
              <button style={btnStyle} onClick={() => router.push('/house-sale-deed-form')}>Generate Now</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '15px' }}>📄 Affidavit of Title</span>
              <button style={btnStyle}>Generate Now</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '15px' }}>📄 No Objection Certificate (NOC)</span>
              <button style={btnStyle}>Generate Now</button>
            </div>
          </div>

          {/* BOX 2: Required Attachments */}
          <div style={boxStyle}>
            <h3 style={{ marginBottom: '25px', color: '#1e293b', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
              Required Attachments (to be uploaded)
            </h3>
            
            <div style={{ marginBottom: '20px', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🔍 PAN Card Copy
            </div>
            
            <div style={{ marginBottom: '20px', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🔍 Aadhaar Card Copy
            </div>
            
            <div style={{ marginBottom: '20px', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🔍 Latest Property Tax Receipt
            </div>
            
            <div style={{ marginBottom: '20px', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🔍 Passport Size Photographs
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}