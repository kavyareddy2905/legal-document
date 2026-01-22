"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HouseSaleDeedForm() {
  const router = useRouter();

  // Mapped to every blank in SALE DEED HOUSE PROOF..1.doc [cite: 1-27]
  const [formData, setFormData] = useState({
    // Page 1 & 2: Parties 
    vName: '', vRelation: 'S/O', vRelationName: '', vAge: '', vOcc: '', vAddress: '', vAadhar: '',
    pName: '', pRelation: 'S/O', pRelationName: '', pAge: '', pOcc: '', pAddress: '', pAadhar: '',
    // Page 2: Property Core & History [cite: 5, 6, 8]
    hNo: '', assessNo: '', consistOf: '', sqYards: '', sqMtrs: '', roofArea: '', 
    price: '', priceWords: '', docNo: '', regYear: '', sroOffice: 'Bhongir',
    // Page 3 & 4: Boundaries & Annexure-IA [cite: 19, 20, 22]
    north: '', south: '', east: '', west: '',
    roofType: 'R.C.C', structureType: 'Pillars', buildAge: '', municipalTax: '',
    marketValue: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('houseDeedData');
    if (saved) setFormData(JSON.parse(saved));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    localStorage.setItem('houseDeedData', JSON.stringify(updated));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '20px' }}>
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '32px', width: '100%', maxWidth: '1200px', boxShadow: '0 20px 70px rgba(0,0,0,0.2)' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
          <button onClick={() => router.push('/house-sale-deed-info')} style={{ border: 'none', background: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>← Back to Preview</button>
          <h1 style={{ flexGrow: 1, textAlign: 'center', color: '#1e293b', fontSize: '28px', fontWeight: '800', marginRight: '120px' }}>Complete All Document Blanks</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* VENDOR DETAILS [cite: 1, 2] */}
          <div style={sectionBox}>
            <h3 style={sectionTitle}>Vendor (Seller) Details</h3>
            <input name="vName" value={formData.vName} onChange={handleChange} placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="vRelation" value={formData.vRelation} onChange={handleChange} style={{ ...inputStyle, width: '90px' }}><option>S/O</option><option>D/O</option><option>W/O</option></select>
              <input name="vRelationName" value={formData.vRelationName} onChange={handleChange} placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="vAge" value={formData.vAge} onChange={handleChange} placeholder="Age (Years)" style={inputStyle} />
              <input name="vOcc" value={formData.vOcc} onChange={handleChange} placeholder="Occupation" style={inputStyle} />
            </div>
            <input name="vAddress" value={formData.vAddress} onChange={handleChange} placeholder="Full Address (R/O H.No.)" style={inputStyle} />
            <input name="vAadhar" value={formData.vAadhar} onChange={handleChange} placeholder="AADHAR NO." style={inputStyle} />
          </div>

          {/* VENDEE DETAILS [cite: 3, 4] */}
          <div style={sectionBox}>
            <h3 style={sectionTitle}>Vendee (Buyer) Details</h3>
            <input name="pName" value={formData.pName} onChange={handleChange} placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="pRelation" value={formData.pRelation} onChange={handleChange} style={{ ...inputStyle, width: '90px' }}><option>S/O</option><option>D/O</option><option>W/O</option></select>
              <input name="pRelationName" value={formData.pRelationName} onChange={handleChange} placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="pAge" value={formData.pAge} onChange={handleChange} placeholder="Age (Years)" style={inputStyle} />
              <input name="pOcc" value={formData.pOcc} onChange={handleChange} placeholder="Occupation" style={inputStyle} />
            </div>
            <input name="pAddress" value={formData.pAddress} onChange={handleChange} placeholder="Full Address (R/O H.No.)" style={inputStyle} />
            <input name="pAadhar" value={formData.pAadhar} onChange={handleChange} placeholder="AADHAR NO." style={inputStyle} />
          </div>
        </div>

        {/* PROPERTY HISTORY & CORE [cite: 5, 6, 8] */}
        <div style={{ ...sectionBox, marginTop: '20px', backgroundColor: '#f0f9ff' }}>
          <h3 style={{ ...sectionTitle, color: '#0369a1' }}>Property Details & Purchase History</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
            <input name="hNo" value={formData.hNo} onChange={handleChange} placeholder="House No." style={inputStyle} />
            <input name="assessNo" value={formData.assessNo} onChange={handleChange} placeholder="Assessment No." style={inputStyle} />
            <input name="consistOf" value={formData.consistOf} onChange={handleChange} placeholder="Consisting of (Structure)" style={inputStyle} />
            <input name="sqYards" value={formData.sqYards} onChange={handleChange} placeholder="Area (Sq.Yards)" style={inputStyle} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginTop: '10px' }}>
            <input name="docNo" value={formData.docNo} onChange={handleChange} placeholder="Prev. Deed Doc No." style={inputStyle} />
            <input name="regYear" value={formData.regYear} onChange={handleChange} placeholder="Year of Registration" style={inputStyle} />
            <input name="price" value={formData.price} onChange={handleChange} placeholder="Total Price (Rs)" style={inputStyle} />
            <input name="priceWords" value={formData.priceWords} onChange={handleChange} placeholder="Price in Words" style={inputStyle} />
          </div>
        </div>

        {/* BOUNDARIES & ANNEXURE [cite: 20, 22] */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', marginTop: '20px' }}>
          <div style={{ ...sectionBox, backgroundColor: '#fdf4ff' }}>
            <h3 style={{ ...sectionTitle, color: '#86198f' }}>Boundaries (North, South, East, West)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" value={formData.north} onChange={handleChange} placeholder="North Boundary" style={inputStyle} />
              <input name="south" value={formData.south} onChange={handleChange} placeholder="South Boundary" style={inputStyle} />
              <input name="east" value={formData.east} onChange={handleChange} placeholder="East Boundary" style={inputStyle} />
              <input name="west" value={formData.west} onChange={handleChange} placeholder="West Boundary" style={inputStyle} />
            </div>
          </div>
          <div style={{ ...sectionBox, backgroundColor: '#fff7ed' }}>
            <h3 style={{ ...sectionTitle, color: '#9a3412' }}>Annexure-IA: Building Specifics</h3>
            <input name="buildAge" value={formData.buildAge} onChange={handleChange} placeholder="Age of Building (Years)" style={inputStyle} />
            <input name="municipalTax" value={formData.municipalTax} onChange={handleChange} placeholder="Municipal Tax (Rs/Annum)" style={inputStyle} />
            <select name="roofType" value={formData.roofType} onChange={handleChange} style={inputStyle}><option>R.C.C Roof</option><option>Non Roof</option></select>
          </div>
        </div>

        <button onClick={() => router.push('/house-sale-deed-draft')} style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px' }}>
          Next: Generate Final Document
        </button>
      </div>
    </div>
  );
}

const sectionBox = { padding: '20px', backgroundColor: '#f8fafc', borderRadius: '15px', border: '1px solid #e2e8f0' };
const sectionTitle = { fontSize: '16px', color: '#3b82f6', marginBottom: '15px', fontWeight: 'bold' };
const inputStyle = { width: '100%', padding: '12px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '14px' };