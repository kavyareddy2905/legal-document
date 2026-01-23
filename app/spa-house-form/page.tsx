"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function SPAHouseForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();

  const [formData, setFormData] = useState({
    // Principal (Executant)
    eName: '', eRelType: 'S/O', eRelName: '', eAge: '', eOcc: '', eAdd: '', eAadhar: '', eCurrentAdd: '',
    // Attorney
    aName: '', aRelType: 'S/O', aRelName: '', aAge: '', aOcc: '', aAdd: '', aAadhar: '',
    // Property Details
    hNo: '', consistOf: '', roofArea: '', situatedAt: '', sqYards: '',
    prevDoc: '', prevYear: '', sroOffice: '',
    // Third Party in the acts
    tName: '', tRelType: 'S/O', tRelName: '', tAge: '', tOcc: '', tAdd: '', tAadhar: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const sectionStyle = { padding: '25px', border: '1px solid #e2e8f0', borderRadius: '18px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' };
  const selectStyle = { padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', marginBottom: '12px', backgroundColor: '#f8fafc', fontWeight: 'bold' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '15px', display: 'block' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 25px rgba(0,0,0,0.1)' }}>
        
        {/* Header with Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <button onClick={() => router.back()} style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: 'white' }}>
            ← {t.backToSelection || "Back"}
          </button>
          <LanguageSwitcher />
        </div>

        <h2 style={{ textAlign: 'center', marginBottom: '35px', fontWeight: '800' }}>
          {lang === 'te' ? 'స్పెషల్ పవర్ ఆఫ్ అటార్నీ వివరాలు' : lang === 'hi' ? 'विशेष मुख्तारनामा विवरण' : 'Special Power of Attorney Details'}
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* SECTION 1: PRINCIPAL */}
          <div style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '1. ప్రిన్సిపాల్ (యజమాని) వివరాలు' : lang === 'hi' ? '1. प्रिंसिपल (मालिक) विवरण' : '1. Principal (Executant) Details'}
            </span>
            <input name="eName" placeholder="Principal Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="eRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="eRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="eAge" placeholder="Age" onChange={handleChange} style={inputStyle} /><input name="eOcc" placeholder="Occupation" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="eAdd" placeholder="Permanent Residence (R/O)" onChange={handleChange} style={inputStyle} />
            <input name="eCurrentAdd" placeholder="Presently Residing At" onChange={handleChange} style={inputStyle} />
          </div>

          {/* SECTION 2: ATTORNEY */}
          <div style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '2. అటార్నీ వివరాలు' : lang === 'hi' ? '2. अटॉर्नी विवरण' : '2. Attorney Details'}
            </span>
            <input name="aName" placeholder="Attorney Full Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="aRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="aRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="aAge" placeholder="Age" onChange={handleChange} style={inputStyle} /><input name="aOcc" placeholder="Occupation" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="aAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>

          {/* SECTION 3: PROPERTY */}
          <div style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '3. ఆస్తి వివరాలు' : lang === 'hi' ? '3. संपत्ति विवरण' : '3. Property Details'}
            </span>
            <input name="hNo" placeholder="House Bearing No." onChange={handleChange} style={inputStyle} />
            <input name="roofArea" placeholder="R.C.C. Roof Area (Sft)" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
            <input name="sroOffice" placeholder="Registration S.R.O. Office" onChange={handleChange} style={inputStyle} />
          </div>

          {/* SECTION 4: ACTS & PARTIES */}
          <div style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '4. విక్రయ పత్రంలోని ఇతర పార్టీలు' : lang === 'hi' ? '4. बिक्री विलेख में पक्ष' : '4. Parties in Sale Deed Acts'}
            </span>
            <input name="tName" placeholder="Party to Sale Deed Name" onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="tRelType" onChange={handleChange} style={selectStyle}><option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option></select>
              <input name="tRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            </div>
            <input name="tAdd" placeholder="Residence (R/O)" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('spaHouseData', JSON.stringify(formData));
          router.push('/spa-house-draft');
        }} style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '15px', marginTop: '20px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px' }}>
          {lang === 'te' ? 'SPA డాక్యుమెంట్‌ను రూపొందించండి' : lang === 'hi' ? 'अंतिम SPA दस्तावेज़ उत्पन्न करें' : 'Generate Final SPA Document'}
        </button>
      </div>
    </div>
  );
}