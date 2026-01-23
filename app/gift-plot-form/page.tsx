"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GiftPlotForm() {
  const router = useRouter();
  
  // State to capture every blank identified in the Gift Deed preview  [cite: 1-16]
  const [formData, setFormData] = useState({
    // Execution Date
    execDay: '', execMonth: '', execYear: '',
    // Donor Details [cite: 1, 2]
    donorName: '', donorRelation: 'S/O', donorFather: '', donorAge: '', donorOcc: '', donorAddress: '', donorAadhar: '',
    // Donee Details [cite: 3, 4]
    doneeName: '', doneeRelation: 'S/O', doneeFather: '', doneeAge: '', doneeOcc: '', doneeAddress: '', doneeAadhar: '',
    // Relationship 
    relationship: '', 
    // Property Schedule [cite: 5]
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    // Link Document 
    docNo: '', docYear: '', sroOffice: '',
    // Boundaries
    north: '', south: '', east: '', west: '',
    // Market Value Statement
    valPerSqYd: '', totalValue: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    // Save data for the final word-for-word draft
    localStorage.setItem('giftPlotData', JSON.stringify(formData));
    router.push('/gift-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        
        {/* BACK BUTTON TO SELECTION */}
        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
          ← Back to Selection
        </button>

        <h1 style={titleStyle}>Gift Deed (Plot) - Details Form</h1>
        <p style={subtitleStyle}>Please fill in every blank required for the Gift Deed.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTION DATE & RELATIONSHIP */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Execution Date & Relation</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Day (e.g. 23rd)" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="relationship" placeholder="Donee is Donor's (e.g. SON, DAUGHTER)" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 2. DONOR DETAILS [cite: 1, 2] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Donor (First Party)</h2>
            <input name="donorName" placeholder="Donor Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="donorRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="donorFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="donorAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="donorOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="donorAddress" placeholder="Full Address (H.No, Street, R/O)" style={inputStyle} onChange={handleChange} />
            <input name="donorAadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. DONEE DETAILS [cite: 3, 4] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Donee (Second Party)</h2>
            <input name="doneeName" placeholder="Donee Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="doneeRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="doneeFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="doneeAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="doneeOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="doneeAddress" placeholder="Full Address (H.No, Street, R/O)" style={inputStyle} onChange={handleChange} />
            <input name="doneeAadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 4. PROPERTY SCHEDULE & BOUNDARIES [cite: 5] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Property Schedule & Boundaries</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input name="areaSqMtrs" placeholder="Area (Sq.Mtrs)" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="situation" placeholder="Situated At (Full Location)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" placeholder="NORTH" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="SOUTH" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="EAST" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

          {/* 5. LINK DOCUMENT & VALUE  */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>5. Link Doc & Market Value</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="docNo" placeholder="Link Doc No." style={inputStyle} onChange={handleChange} />
              <input name="docYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="sroOffice" placeholder="Registered at SRO (Office Name)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="valPerSqYd" placeholder="Value per Sq.Yd" style={inputStyle} onChange={handleChange} />
              <input name="totalValue" placeholder="Total Market Value" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          Generate Final Gift Deed Draft →
        </button>
      </div>
    </div>
  );
}

// STYLES
const formCardStyle = { maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '25px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' };
const titleStyle = { textAlign: 'center' as const, fontWeight: '900', fontSize: '26px', color: '#1e293b', marginBottom: '8px' };
const subtitleStyle = { textAlign: 'center' as const, color: '#64748b', marginBottom: '40px' };
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none' };
const backBtnStyle = { padding: '10px 18px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', marginBottom: '20px', backgroundColor: '#fff', fontWeight: 'bold', color: '#64748b' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px' };