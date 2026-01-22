"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HouseSaleDeedForm() {
  const router = useRouter();

  // 1. Every "blank" from your preview page is represented here
  const [formData, setFormData] = useState({
    vName: '', vRelation: 'S/O', vRelationName: '', vAge: '', vOcc: '', vAddress: '', vAadhar: '',
    pName: '', pRelation: 'S/O', pRelationName: '', pAge: '', pOcc: '', pAddress: '', pAadhar: '',
    hNo: '', assessNo: '', sqYards: '', sqMtrs: '', roofArea: '', price: '', priceWords: '',
    north: '', south: '', east: '', west: ''
  });

  // 2. Load saved data when page opens so blanks stay filled
  useEffect(() => {
    const savedData = localStorage.getItem('saleDeedForm');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // 3. Save to memory on every keystroke
  const updateField = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    localStorage.setItem('saleDeedForm', JSON.stringify(newData));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '40px' }}>
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '50px', borderRadius: '32px', width: '100%', maxWidth: '1100px', boxShadow: '0 20px 70px rgba(0,0,0,0.2)' }}>
        
        {/* --- WORKING BACK BUTTON --- */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
          <button 
            onClick={() => router.push('/house-sale-deed-info')} 
            style={{ border: 'none', background: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            ← Back to Preview
          </button>
          <h1 style={{ flexGrow: 1, textAlign: 'center', color: '#1e293b', fontSize: '28px', fontWeight: '800', marginRight: '120px' }}>
            Complete All Document Blanks
          </h1>
        </div>

        {/* --- FORM SECTIONS --- */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', marginBottom: '25px' }}>
          
          {/* Vendor Section */}
          <div style={sectionStyle}>
            <h3 style={titleStyle}>Vendor (Seller) Details</h3>
            <input name="vName" value={formData.vName} onChange={updateField} placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="vRelation" value={formData.vRelation} onChange={updateField} style={{...inputStyle, width: '90px'}}><option>S/O</option><option>D/O</option><option>W/O</option></select>
              <input name="vRelationName" value={formData.vRelationName} onChange={updateField} placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
                <input name="vAge" value={formData.vAge} onChange={updateField} placeholder="Age" style={inputStyle} />
                <input name="vOcc" value={formData.vOcc} onChange={updateField} placeholder="Occupation" style={inputStyle} />
            </div>
            <input name="vAddress" value={formData.vAddress} onChange={updateField} placeholder="Full Address (R/O)" style={inputStyle} />
            <input name="vAadhar" value={formData.vAadhar} onChange={updateField} placeholder="AADHAR NO. (XXXX XXXX XXXX)" style={inputStyle} />
          </div>

          {/* Vendee Section */}
          <div style={sectionStyle}>
            <h3 style={titleStyle}>Vendee (Buyer) Details</h3>
            <input name="pName" value={formData.pName} onChange={updateField} placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="pRelation" value={formData.pRelation} onChange={updateField} style={{...inputStyle, width: '90px'}}><option>S/O</option><option>D/O</option><option>W/O</option></select>
              <input name="pRelationName" value={formData.pRelationName} onChange={updateField} placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
                <input name="pAge" value={formData.pAge} onChange={updateField} placeholder="Age" style={inputStyle} />
                <input name="pOcc" value={formData.pOcc} onChange={updateField} placeholder="Occupation" style={inputStyle} />
            </div>
            <input name="pAddress" value={formData.pAddress} onChange={updateField} placeholder="Full Address (R/O)" style={inputStyle} />
            <input name="pAadhar" value={formData.pAadhar} onChange={updateField} placeholder="AADHAR NO. (XXXX XXXX XXXX)" style={inputStyle} />
          </div>
        </div>

        {/* Property Details */}
        <div style={{ ...sectionStyle, backgroundColor: '#eff6ff' }}>
          <h3 style={{ ...titleStyle, color: '#1e40af' }}>Property Schedule & Price Blanks</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '15px' }}>
            <input name="hNo" value={formData.hNo} onChange={updateField} placeholder="House No." style={inputStyle} />
            <input name="assessNo" value={formData.assessNo} onChange={updateField} placeholder="Assess No." style={inputStyle} />
            <input name="sqYards" value={formData.sqYards} onChange={updateField} placeholder="Sq. Yards" style={inputStyle} />
            <input name="price" value={formData.price} onChange={updateField} placeholder="Price (Rs)" style={inputStyle} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '15px', marginTop: '10px' }}>
            <input name="north" value={formData.north} onChange={updateField} placeholder="North Boundary" style={inputStyle} />
            <input name="south" value={formData.south} onChange={updateField} placeholder="South Boundary" style={inputStyle} />
            <input name="east" value={formData.east} onChange={updateField} placeholder="East Boundary" style={inputStyle} />
            <input name="west" value={formData.west} onChange={updateField} placeholder="West Boundary" style={inputStyle} />
          </div>
        </div>

        <button 
          onClick={() => router.push('/house-sale-deed-draft')}
          style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', marginTop: '25px' }}
        >
          Next: Generate Final Draft
        </button>
      </div>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' };
const sectionStyle = { padding: '25px', backgroundColor: '#f8fafc', borderRadius: '18px', border: '1px solid #e2e8f0' };
const titleStyle = { fontSize: '18px', color: '#3b82f6', marginBottom: '15px', fontWeight: 'bold' };