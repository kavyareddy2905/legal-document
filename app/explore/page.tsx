"use client";
import React from 'react';
import Link from 'next/link';

export default function SelectPropertyType() {
  const propertyTypes = [
    { 
      name: "House", 
      icon: "https://cdn-icons-png.flaticon.com/512/619/619153.png", 
      link: "/house-details" 
    },
    { 
      name: "Plot", 
      icon: "https://cdn-icons-png.flaticon.com/512/4334/4334054.png", 
      link: "/plot-details" 
    },
    { 
      name: "Land", 
      icon: "https://cdn-icons-png.flaticon.com/512/2513/2513691.png", 
      link: "/land-details" 
    }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. SHARED BACKGROUND IMAGE */}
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
        
        {/* PROFESSIONAL BACKWARD ARROW (Facing Left) */}
        <Link href="/welcome" style={{ position: 'absolute', top: '35px', left: '35px', textDecoration: 'none' }}>
          <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png" 
            alt="back-arrow" 
            style={{ width: '24px', cursor: 'pointer', opacity: '0.8' }} 
          />
        </Link>
        
        <h1 style={{ fontSize: '28px', fontWeight: '500', color: '#000', marginBottom: '50px' }}>
          Select Property Type
        </h1>

        <div style={{ display: 'flex', gap: '25px', justifyContent: 'center' }}>
          
          {propertyTypes.map((type, index) => (
            <Link key={index} href={type.link} style={{ textDecoration: 'none', flex: 1 }}>
              <div style={{
                border: '2.5px solid #337ab7',
                borderRadius: '12px',
                padding: '40px 20px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxSizing: 'border-box',
                backgroundColor: '#fff',
                transition: 'transform 0.2s',
                height: '240px' // Fixed height for alignment
              }}>
                <h2 style={{ fontSize: '22px', color: '#000', margin: '0 0 20px 0', fontWeight: 'bold' }}>{type.name}</h2>
                {/* UPDATED COLORED ICONS */}
                <img src={type.icon} alt={type.name} style={{ width: '110px', height: '110px', objectFit: 'contain' }} />
              </div>
            </Link>
          ))}

        </div>
      </div>
    </div>
  );
}