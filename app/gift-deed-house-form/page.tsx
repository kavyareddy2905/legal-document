"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GiftDeedHouseForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    // Donor
    dName: '', dRelType: 'S/O', dRelName: '', dAge: '', dOcc: '', dAdd: '', dAadhar: '',
    // Donee
    dnName: '', dnRelType: 'S/O', dnRelName: '', dnAge: '', dnOcc: '', dnAdd: '', dnAadhar: '',
    // Legal & Annexure Blanks
    relationship: '', hNo: '', consistOf: '', sqYards: '', roofArea: '', situatedAt: '',
    marketValue: '', prevDoc: '', prevYear: '', sroOffice: '',
    // Boundaries
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '25px', border: '1px solid #e2e8f0', borderRadius: '18px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' };
  const selectStyle = { padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', marginBottom: '10px', fontWeight: 'bold' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '15px', display: 'block' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 25px rgba(0,0,0,0.1)' }}>
        <button onClick={() => router.back()} style={{ marginBottom: '25px', padding: '10px 20px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>← Back</button>
        <h2 style={{ textAlign: 'center', marginBottom: '35px', fontWeight: '800' }}>Gift Deed (House) All Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={sectionStyle}>
            <span style={labelStyle}>1. Donor (Giver) Details</span>
            <input name="dName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="dRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="dRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="dAge" placeholder="Age" onChange={handleChange} style={inputStyle} />
            <input name="dAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>2. Donee (Receiver) Details</span>
            <input name="dnName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="dnRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="dnRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="dnAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
            <input name="relationship" placeholder="Donor-Donee Relationship" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>3. Annexure 1-A & Property</span>
            <input name="hNo" placeholder="House Bearing No." onChange={handleChange} style={inputStyle} />
            <input name="roofArea" placeholder="R.C.C. Roof Area (Sft)" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
            <input name="marketValue" placeholder="Market Value (Rs.)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>4. Boundaries</span>
            <input name="north" placeholder="North" onChange={handleChange} style={inputStyle} />
            <input name="south" placeholder="South" onChange={handleChange} style={inputStyle} />
            <input name="east" placeholder="East" onChange={handleChange} style={inputStyle} />
            <input name="west" placeholder="West" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('giftDeedData', JSON.stringify(formData));
          router.push('/gift-deed-house-draft');
        }} style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', marginTop: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px' }}>
          Generate Final Gift Deed
        </button>
      </div>
    </div>
  );
}