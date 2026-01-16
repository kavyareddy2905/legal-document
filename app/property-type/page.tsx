"use client";
import React from 'react';
import Link from 'next/link';

export default function RequiredDocumentsPage() {
  const documents = [
    { name: "Sale Agreement", link: "/details" },
    { name: "Affidavit of Title", link: "/details" },
    { name: "No Objection Certificate (NOC)", link: "/details" }
  ];

  const attachments = [
    "PAN Card Copy",
    "Aadhaar Card Copy",
    "Latest Property Tax Receipt",
    "Passport Size Photographs"
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. THE SHARED BACKGROUND IMAGE */}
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

      {/* 2. THE MAIN CONTAINER CARD */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'white',
        width: '1000px',
        borderRadius: '12px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
        padding: '50px 40px',
        boxSizing: 'border-box'
      }}>
        
        {/* CORRECT BACKWARD ARROW (Facing Left) */}
        <Link href="/welcome" style={{ position: 'absolute', top: '35px', left: '35px', textDecoration: 'none' }}>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png" 
            alt="back-arrow" 
            style={{ width: '24px', cursor: 'pointer', opacity: '0.8' }} 
          />
        </Link>
        
        {/* HEADER WITH ICON AND BLUE OUTLINE */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '40px' }}>
          <div style={{ 
            border: '2px solid #337ab7', 
            borderRadius: '8px', 
            padding: '8px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="icon" style={{ width: '30px' }} />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: '500', color: '#333', margin: 0 }}>
            Required Documents for Registration
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center' }}>
          
          {/* LEFT BOX: Documents to Generate */}
          <div style={{ 
            flex: 1, 
            border: '2px solid #337ab7', 
            borderRadius: '12px', 
            padding: '30px', 
            boxSizing: 'border-box',
            backgroundColor: '#fff' 
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '25px', color: '#000', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              Documents to Generate
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {documents.map((doc, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src="https://cdn-icons-png.flaticon.com/512/2991/2991108.png" alt="doc" style={{ width: '22px' }} />
                    <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{doc.name}</span>
                  </div>
                  <Link href={doc.link} style={{ textDecoration: 'none' }}>
                    <button style={{
                      backgroundColor: 'white',
                      border: '1.5px solid #337ab7',
                      color: '#337ab7',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}>Generate Now</button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT BOX: Required Attachments */}
          <div style={{ 
            flex: 1, 
            border: '2px solid #337ab7', 
            borderRadius: '12px', 
            padding: '30px', 
            boxSizing: 'border-box',
            backgroundColor: '#fff' 
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '25px', color: '#000', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
              Required Attachments (to be uploaded)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {attachments.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src="https://cdn-icons-png.flaticon.com/512/622/622669.png" alt="clip" style={{ width: '18px' }} />
                  <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}