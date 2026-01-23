"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AgreementOfSaleHouseForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '2026',
    vName: '', vRel: 'S/O', vRelName: '', vAge: '', vOcc: '', vAdd: '',
    pName: '', pRel: 'S/O', pRelName: '', pAge: '', pOcc: '', pAdd: '',
    hNo: '', consistOf: '', sqYards: '', sqMtrs: '', roofArea: '', situatedAt: '',
    prevDoc: '', prevYear: '', sroOffice: '',
    totalPrice: '', priceWords: '', advanceAmt: '', advanceWords: '', paidDate: '',
    balanceAmt: '', balanceWords: '', timeLimit: '',
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '25px', border: '1px solid #e2e8f0', borderRadius: '18px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' };
  const selectStyle = { padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', marginBottom: '12px', backgroundColor: '#f8fafc', fontWeight: 'bold' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '15px', display: 'block' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 25px rgba(0,0,0,0.1)' }}>
        
        <button onClick={() => router.back()} style={{ marginBottom: '25px', padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #cbd5e1' }}>← Back</button>

        <h2 style={{ textAlign: 'center', marginBottom: '35px', fontWeight: '800' }}>Fill All Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          <div style={sectionStyle}>
            <span style={labelStyle}>1. Vendor Details (Seller)</span>
            <input name="vName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="vRel" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="vRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="vAge" placeholder="Age" onChange={handleChange} style={inputStyle} /><input name="vOcc" placeholder="Occupation" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="vAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>2. Vendee Details (Buyer)</span>
            <input name="pName" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="pRel" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="pRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="pAge" placeholder="Age" onChange={handleChange} style={inputStyle} /><input name="pOcc" placeholder="Occupation" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="pAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>3. Property Specs</span>
            <input name="hNo" placeholder="House No." onChange={handleChange} style={inputStyle} />
            <input name="roofArea" placeholder="R.C.C. Roof Area (Sft)" onChange={handleChange} style={inputStyle} />
            <input name="totalPrice" placeholder="Total Sale Price" onChange={handleChange} style={inputStyle} />
            <input name="advanceAmt" placeholder="Advance Paid" onChange={handleChange} style={inputStyle} />
          </div>

          <div style={sectionStyle}>
            <span style={labelStyle}>4. Boundaries</span>
            <input name="north" placeholder="North Boundary" onChange={handleChange} style={inputStyle} />
            <input name="south" placeholder="South Boundary" onChange={handleChange} style={inputStyle} />
            <input name="east" placeholder="East Boundary" onChange={handleChange} style={inputStyle} />
            <input name="west" placeholder="West Boundary" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('houseAgreementData', JSON.stringify(formData));
          router.push('/agreement-of-sale-house-draft');
        }} style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '15px', marginTop: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px' }}>
          Generate Final Document
        </button>
      </div>
    </div>
  );
}