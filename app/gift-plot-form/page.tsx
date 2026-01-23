"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GiftPlotForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '',
    dName: '', dRelType: 'S/O', dRelName: '', dAge: '', dOcc: '', dAdd: '', dAadhar: '',
    dnName: '', dnRelType: 'S/O', dnRelName: '', dnAge: '', dnOcc: '', dnAdd: '', dnAadhar: '',
    plotNo: '', syNo: '', sqYards: '', sqMeters: '', situatedAt: '', relationship: '',
    prevDocNo: '', prevDocYear: '', sroOffice: '',
    north: '', south: '', east: '', west: '',
    valPerYard: '', totalVal: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #cbd5e1' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        
        <button onClick={() => router.back()} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer' }}>← Back</button>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '800' }}>Gift Deed (Plot) - Fill All Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          {/* Execution Date  */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>1. Execution Date</span>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="execDay" placeholder="Day (e.g. 23)" onChange={handleChange} style={inputStyle} />
              <input name="execMonth" placeholder="Month (e.g. Oct)" onChange={handleChange} style={inputStyle} />
              <input name="execYear" placeholder="Year (e.g. 2025)" onChange={handleChange} style={inputStyle} />
            </div>
          </div>

          {/* Donor [cite: 1, 2] */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>2. Donor (Giver) Details</span>
            <input name="dName" placeholder="Donor Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '5px' }}>
              <select name="dRelType" onChange={handleChange} style={{padding: '10px', marginBottom: '8px', borderRadius: '8px'}}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="dRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="dAge" placeholder="Age" onChange={handleChange} style={inputStyle} />
            <input name="dOcc" placeholder="Occupation" onChange={handleChange} style={inputStyle} />
            <input name="dAdd" placeholder="Address (H.No, Village, etc.)" onChange={handleChange} style={inputStyle} />
            <input name="dAadhar" placeholder="Aadhar No." onChange={handleChange} style={inputStyle} />
          </div>

          {/* Donee [cite: 3, 4, 7] */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>3. Donee (Receiver) & Relation</span>
            <input name="dnName" placeholder="Donee Full Name" onChange={handleChange} style={inputStyle} />
            <input name="relationship" placeholder="Relation (e.g. SON, DAUGHTER)" onChange={handleChange} style={inputStyle} />
            <input name="dnAge" placeholder="Age" onChange={handleChange} style={inputStyle} />
            <input name="dnAdd" placeholder="Address" onChange={handleChange} style={inputStyle} />
            <input name="dnAadhar" placeholder="Aadhar No." onChange={handleChange} style={inputStyle} />
          </div>

          {/* Property [cite: 4, 15] */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>4. Plot Specifications</span>
            <input name="plotNo" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
            <input name="syNo" placeholder="Sy. No." onChange={handleChange} style={inputStyle} />
            <input name="sqYards" placeholder="Area (Sq.Yards)" onChange={handleChange} style={inputStyle} />
            <input name="sqMeters" placeholder="Equivalent Sq. Meters" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
          </div>

          {/* Registration Info  */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>5. Previous Link Document</span>
            <input name="prevDocNo" placeholder="Doc No. (e.g. 1234)" onChange={handleChange} style={inputStyle} />
            <input name="prevDocYear" placeholder="Year (e.g. 2020)" onChange={handleChange} style={inputStyle} />
            <input name="sroOffice" placeholder="Registered at S.R.O." onChange={handleChange} style={inputStyle} />
          </div>

          {/* Market Value  */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>6. Market Value Statement</span>
            <input name="valPerYard" placeholder="Value per Sq. Yard (Rs.)" onChange={handleChange} style={inputStyle} />
            <input name="totalVal" placeholder="Total Market Value (Rs.)" onChange={handleChange} style={inputStyle} />
          </div>

          {/* Boundaries [cite: 16] */}
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>7. Boundaries</span>
            <input name="north" placeholder="North" onChange={handleChange} style={inputStyle} />
            <input name="south" placeholder="South" onChange={handleChange} style={inputStyle} />
            <input name="east" placeholder="East" onChange={handleChange} style={inputStyle} />
            <input name="west" placeholder="West" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('giftPlotData', JSON.stringify(formData));
          router.push('/gift-plot-draft');
        }} style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
          Generate Gift Deed
        </button>
      </div>
    </div>
  );
}