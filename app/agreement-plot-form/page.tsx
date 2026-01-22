"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AgreementPlotForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '',
    vName: '', vRelType: 'S/O', vRelName: '', vAge: '', vOcc: '', vAdd: '', vAadhar: '',
    vnName: '', vnRelType: 'S/O', vnRelName: '', vnAge: '', vnOcc: '', vnAdd: '', vnAadhar: '',
    plotNo: '', syNo: '', sqYards: '', sqMeters: '', situatedAt: '',
    prevDocNo: '', prevDocYear: '', prevSro: '',
    advanceAmount: '', advanceWords: '', paidDate: '', balanceAmount: '', balanceTime: '',
    north: '', south: '', east: '', west: '',
    receiptDay: '', receiptMonth: '', receiptYear: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #cbd5e1' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px' }}>
        <button onClick={() => router.back()} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer' }}>← Back</button>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '800' }}>Agreement of Sale (Plot) - Comprehensive 4-Page Form</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>1. Vendor & Vendee Details [cite: 108-111]</span>
            <input name="vName" placeholder="Vendor Full Name" onChange={handleChange} style={inputStyle} />
            <input name="vAadhar" placeholder="Vendor Aadhar" onChange={handleChange} style={inputStyle} />
            <input name="vnName" placeholder="Vendee Full Name" onChange={handleChange} style={inputStyle} />
            <input name="vnAadhar" placeholder="Vendee Aadhar" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>2. Payment & Balances [cite: 115-117]</span>
            <input name="advanceAmount" placeholder="Advance Amount (Rs.)" onChange={handleChange} style={inputStyle} />
            <input name="paidDate" placeholder="Date of Payment" onChange={handleChange} style={inputStyle} />
            <input name="balanceAmount" placeholder="Balance Amount" onChange={handleChange} style={inputStyle} />
            <input name="balanceTime" placeholder="Time Limit (e.g., 3 months)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>3. Property & Boundaries [cite: 125-126]</span>
            <input name="plotNo" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
            <input name="syNo" placeholder="Sy No." onChange={handleChange} style={inputStyle} />
            <input name="sqYards" placeholder="Area (Sq.Yards)" onChange={handleChange} style={inputStyle} />
            <input name="sqMeters" placeholder="Equivalent Sq.Meters" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
              <input name="north" placeholder="North Boundary" onChange={handleChange} style={inputStyle} /><input name="south" placeholder="South" onChange={handleChange} style={inputStyle} />
              <input name="east" placeholder="East" onChange={handleChange} style={inputStyle} /><input name="west" placeholder="West" onChange={handleChange} style={inputStyle} />
            </div>
          </div>

          <div style={sectionStyle}>
            <span style={{color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '10px'}}>4. Receipt Information </span>
            <input name="advanceWords" placeholder="Advance Amount in Words" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '5px' }}>
              <input name="receiptDay" placeholder="Receipt Day" onChange={handleChange} style={inputStyle} />
              <input name="receiptMonth" placeholder="Month" onChange={handleChange} style={inputStyle} />
              <input name="receiptYear" placeholder="Year" onChange={handleChange} style={inputStyle} />
            </div>
          </div>
        </div>

        <button onClick={() => { localStorage.setItem('agreementPlotData', JSON.stringify(formData)); router.push('/agreement-plot-draft'); }} style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '12px', fontWeight: 'bold' }}>
          Generate Final Agreement
        </button>
      </div>
    </div>
  );
}