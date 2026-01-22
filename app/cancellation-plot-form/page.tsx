"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationPlotForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '',
    // First Party [cite: 52-53]
    fName: '', fRelType: 'S/O', fRelName: '', fAge: '', fOcc: '', fAdd: '', fAadhar: '',
    // Second Party [cite: 54-55]
    sName: '', sRelType: 'S/O', sRelName: '', sAge: '', sOcc: '', sAdd: '', sAadhar: '',
    // Principal Deed Details [cite: 56-57]
    pSaleDay: '', pSaleMonth: '', pSaleYear: '', pDocNo: '', pRegYear: '', sroOffice: 'Bhongir',
    // Property Schedule [cite: 65]
    plotNo: '', syNo: '', sqYards: '', sqMeters: '', situatedAt: '',
    // Boundaries 
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #cbd5e1' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px' }}>
        <button onClick={() => router.back()} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer' }}>← Back</button>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '800' }}>Cancellation Deed (Plot) - Fill All Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>1. Execution Date & Parties</span>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="execDay" placeholder="Day" onChange={handleChange} style={inputStyle} />
              <input name="execMonth" placeholder="Month" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="fName" placeholder="First Party Name" onChange={handleChange} style={inputStyle} />
            <input name="fAadhar" placeholder="First Party Aadhar" onChange={handleChange} style={inputStyle} />
            <hr style={{margin: '10px 0'}} />
            <input name="sName" placeholder="Second Party Name" onChange={handleChange} style={inputStyle} />
            <input name="sAadhar" placeholder="Second Party Aadhar" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>2. Principal Deed to Revoke</span>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="pSaleDay" placeholder="Orig Sale Day" onChange={handleChange} style={inputStyle} />
              <input name="pSaleMonth" placeholder="Orig Sale Month" onChange={handleChange} style={inputStyle} />
              <input name="pSaleYear" placeholder="Orig Sale Year" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="pDocNo" placeholder="Principal Doc No." onChange={handleChange} style={inputStyle} />
              <input name="pRegYear" placeholder="Principal Reg. Year" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="sroOffice" placeholder="Registered at S.R.O." onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>3. Property Schedule & Boundaries</span>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="plotNo" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
              <input name="syNo" placeholder="Survey No." onChange={handleChange} style={inputStyle} />
            </div>
            <input name="sqYards" placeholder="Area in Sq.Yards" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
              <input name="north" placeholder="North" onChange={handleChange} style={inputStyle} />
              <input name="south" placeholder="South" onChange={handleChange} style={inputStyle} />
              <input name="east" placeholder="East" onChange={handleChange} style={inputStyle} />
              <input name="west" placeholder="West" onChange={handleChange} style={inputStyle} />
            </div>
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('cancellationPlotData', JSON.stringify(formData));
          router.push('/cancellation-plot-draft');
        }} style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '12px', fontWeight: 'bold' }}>
          Generate Final Cancellation Deed
        </button>
      </div>
    </div>
  );
}