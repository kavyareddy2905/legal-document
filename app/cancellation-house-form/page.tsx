"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function CancellationHouseForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();

  const [formData, setFormData] = useState({
    // Principal Blanks
    pName: '', pRelType: 'S/O', pRelName: '', pAge: '', pOcc: '', pAdd: '', pAadhar: '', pCurrentAdd: '',
    // Attorney Blanks
    aName: '', aRelType: 'S/O', aRelName: '', aAge: '', aOcc: '', aAdd: '', aAadhar: '',
    // Property Schedule Blanks
    hNo: '', consistOf: '', areaSqYds: '', areaSqMtrs: '', roofArea: '', situatedAt: '',
    // Link Doc Blanks (The Sale Deed being Cancelled)
    prevDocNo: '', prevYear: '', sroOffice: '',
    // Third Party Blanks
    tName: '', tRelType: 'S/O', tRelName: '', tAge: '', tOcc: '', tAdd: '', tAadhar: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleGenerate = () => {
    // CRITICAL: Saving to 'cancellationHouseData' for the Draft page
    localStorage.setItem('cancellationHouseData', JSON.stringify(formData));
    router.push('/cancellation-house-draft');
  };

  const sectionStyle = { padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px', backgroundColor: '#ffffff', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' };
  const labelStyle = { color: '#3b82f6', fontWeight: 'bold', marginBottom: '10px', display: 'block', fontSize: '13px' };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        
        {/* Header with Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button 
            onClick={() => router.back()} 
            style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontWeight: 'bold', color: '#64748b' }}
          >
            ← {t.backToSelection || "Back"}
          </button>
          <LanguageSwitcher />
        </div>

        <h2 style={{ textAlign: 'center', fontWeight: '800', marginBottom: '30px' }}>
          {lang === 'te' ? 'రద్దు పత్రం (ఇల్లు) ఫారమ్ - వివరాలు' : lang === 'hi' ? 'निरस्तीकरण विलेख (घर) फॉर्म - विवरण' : 'Cancellation House Form (Deed of Revocation)'}
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '1. మొదటి పార్టీ (రద్దు చేసేవారు)' : lang === 'hi' ? '1. प्रथम पक्ष (रद्द करने वाला)' : '1. First Party (The One Cancelling)'}
            </span>
            <input name="pName" placeholder="Full Name (Mr/Mrs)" onChange={handleChange} style={inputStyle} />
            <input name="pRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="pAdd" placeholder="H.No. & Permanent Address" onChange={handleChange} style={inputStyle} />
            <input name="pCurrentAdd" placeholder="Aadhar Number" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '2. రెండవ పార్టీ' : lang === 'hi' ? '2. द्वितीय पक्ष' : '2. Second Party'}
            </span>
            <input name="aName" placeholder="Full Name (Mr/Mrs)" onChange={handleChange} style={inputStyle} />
            <input name="aRelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="aAdd" placeholder="H.No. & Address" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '3. అసలు అమ్మకం పత్రం వివరాలు (ప్రిన్సిపల్ డీడ్)' : lang === 'hi' ? '3. मूल बिक्री विलेख विवरण' : '3. Original Sale Deed Details (Principal Deed)'}
            </span>
            <input name="prevDocNo" placeholder="Original Sale Deed No." onChange={handleChange} style={inputStyle} />
            <input name="prevYear" placeholder="Year of Registration" onChange={handleChange} style={inputStyle} />
            <input name="sroOffice" placeholder="SRO Office (e.g. Bhongir)" onChange={handleChange} style={inputStyle} />
          </section>

          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '4. ఆస్తి వివరణ' : lang === 'hi' ? '4. संपत्ति विवरण' : '4. Property Description'}
            </span>
            <input name="hNo" placeholder="House Bearing No." onChange={handleChange} style={inputStyle} />
            <input name="consistOf" placeholder="Consisting of (e.g. Ground Floor)" onChange={handleChange} style={inputStyle} />
            <input name="situatedAt" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
          </section>
        </div>

        <button 
          onClick={handleGenerate} 
          style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', fontWeight: 'bold', fontSize: '18px', border: 'none', cursor: 'pointer' }}
        >
          {lang === 'te' ? 'రద్దు పత్రాన్ని రూపొందించండి →' : lang === 'hi' ? 'निरस्तीकरण दस्तावेज़ उत्पन्न करें →' : 'Generate Cancellation Draft →'}
        </button>
      </div>
    </div>
  );
}