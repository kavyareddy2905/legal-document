"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationHouseForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '',
    // First Party [cite: 12]
    fName: '', fRelType: 'S/O', fRelName: '', fAge: '', fOcc: '', fAdd: '', fAadhar: '',
    // Second Party [cite: 14]
    sName: '', sRelType: 'S/O', sRelName: '', sAge: '', sOcc: '', sAdd: '', sAadhar: '',
    // Principal Deed Details 
    pDeedDay: '', pDeedMonth: '', pDeedYear: '', 
    pDocNo: '', pDocYear: '', sroOffice: 'Bhongir',
    // Property [cite: 25]
    hNo: '', consistOf: '', sqYards: '', sqMtrs: '', roofArea: '', situatedAt: '',
    // Boundaries [cite: 26]
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '25px', border: '1px solid #e2e8f0', borderRadius: '18px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' };
  const selectStyle = { padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', marginBottom: '10px', fontWeight: 'bold' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '10px', display: 'block' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 25px rgba(0,0,0,0.1)' }}>
        
        <button onClick={() => router.back()} style={{ marginBottom: '25px', padding: '10px 20px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>← Back</button>

        <h2 style={{ textAlign: 'center', marginBottom: '35px', fontWeight: '800' }}>Revocation Deed: All Legal Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          <div style={sectionStyle}>
            <span style={labelStyle}>1. First Party Details [cite: 12]</span>
            <input name="fName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="fRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="fRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="fAge" placeholder="Age" onChange={handleChange} style={inputStyle} />
            <input name="fAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>2. Second Party Details [cite: 14]</span>
            <input name="sName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="sRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="sRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="sAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
            <input name="sAadhar" placeholder="Aadhar No." onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>3. Principal Deed Info </span>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="pDeedDay" placeholder="Day" onChange={handleChange} style={inputStyle} />
              <input name="pDeedMonth" placeholder="Month" onChange={handleChange} style={inputStyle} />
              <input name="pDeedYear" placeholder="Year" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="pDocNo" placeholder="Doct. No." onChange={handleChange} style={inputStyle} />
              <input name="pDocYear" placeholder="Reg Year" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="sroOffice" placeholder="S.R.O. Office (e.g. Bhongir)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>4. Property Specs [cite: 25]</span>
            <input name="hNo" placeholder="House Bearing No." onChange={handleChange} style={inputStyle} />
            <input name="roofArea" placeholder="R.C.C. Roof Area (Sft)" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="north" placeholder="North" onChange={handleChange} style={inputStyle} />
              <input name="west" placeholder="West" onChange={handleChange} style={inputStyle} />
            </div>
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('cancellationData', JSON.stringify(formData));
          router.push('/cancellation-house-draft');
        }} style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', marginTop: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px' }}>
          Generate Final Revocation Deed
        </button>
      </div>
    </div>
  );
}