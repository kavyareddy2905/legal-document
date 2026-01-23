"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SPAHouseForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    // Principal Blanks
    pName: '', pRelType: 'S/O', pRelName: '', pAge: '', pOcc: '', pAdd: '', pAadhar: '', pCurrentAdd: '',
    // Attorney Blanks
    aName: '', aRelType: 'S/O', aRelName: '', aAge: '', aOcc: '', aAdd: '', aAadhar: '',
    // Property Schedule Blanks
    hNo: '', consistOf: '', areaSqYds: '', areaSqMtrs: '', roofArea: '', situatedAt: '',
    // Link Doc Blanks
    prevDocNo: '', prevYear: '', sroOffice: '',
    // Third Party (Sale Act) Blanks
    tName: '', tRelType: 'S/O', tRelName: '', tAge: '', tOcc: '', tAdd: '', tAadhar: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleGenerate = () => {
    // CRITICAL: Saving to 'spaHouseFinalData' to match the Draft retrieval
    localStorage.setItem('spaHouseFinalData', JSON.stringify(formData));
    router.push('/spa-house-draft');
  };

  const sectionStyle = { padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '10px', display: 'block', fontSize: '13px' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        
        {/* ADDED BACK BUTTON HERE */}
        <button 
          onClick={() => router.back()} 
          style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontWeight: 'bold', color: '#64748b' }}
        >
          ← Back
        </button>

        <h2 style={{ textAlign: 'center', fontWeight: '800', marginBottom: '30px' }}>SPA House Form - Fill All Preview Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <section style={sectionStyle}>
            <span style={labelStyle}>1. Principal (The Owner)</span>
            <input name="pName" placeholder="Full Name (Mr/Mrs)" onChange={handleChange} style={inputStyle} />
            <input name="pRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="pAdd" placeholder="H.No. & Permanent Address" onChange={handleChange} style={inputStyle} />
            <input name="pCurrentAdd" placeholder="Presently Residing At" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>2. Attorney (The Receiver)</span>
            <input name="aName" placeholder="Full Name (Mr/Mrs)" onChange={handleChange} style={inputStyle} />
            <input name="aRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="aAdd" placeholder="H.No. & Address" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>3. Property Description (Schedule)</span>
            <input name="hNo" placeholder="House Bearing No." onChange={handleChange} style={inputStyle} />
            <input name="consistOf" placeholder="Consisting of (e.g. Ground Floor)" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
            <input name="sroOffice" placeholder="Registered at SRO Office" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>4. Third Party (To Whom Sale is executed)</span>
            <input name="tName" placeholder="Buyer Full Name" onChange={handleChange} style={inputStyle} />
            <input name="tRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="tAdd" placeholder="H.No. & Address" onChange={handleChange} style={inputStyle} />
          </section>
        </div>

        <button onClick={handleGenerate} style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', fontWeight: 'bold', fontSize: '18px', border: 'none', cursor: 'pointer' }}>Generate Final SPA Document →</button>
      </div>
    </div>
  );
}