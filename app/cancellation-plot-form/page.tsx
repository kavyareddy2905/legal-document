"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function CancellationPlotForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();

  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '',
    p1Name: '', p1RelType: 'S/O', p1RelName: '', p1Age: '', p1Occ: '', p1Add: '', p1Aadhar: '',
    p2Name: '', p2RelType: 'S/O', p2RelName: '', p2Age: '', p2Occ: '', p2Add: '', p2Aadhar: '',
    origDocNo: '', origYear: '', sroOffice: '',
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleGenerate = () => {
    // CRITICAL: Saving to 'cancellationPlotData' for the Draft retrieval
    localStorage.setItem('cancellationPlotData', JSON.stringify(formData));
    router.push('/cancellation-plot-draft');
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
          {lang === 'te' ? 'ప్లాట్ రద్దు పత్రం ఫారమ్' : lang === 'hi' ? 'प्लॉट निरस्तीकरण फॉर्म' : 'Cancellation Plot Form (Deed of Revocation)'}
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* 1. FIRST PARTY */}
          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '1. మొదటి పార్టీ వివరాలు' : lang === 'hi' ? '1. प्रथम पक्ष विवरण' : '1. First Party Details'}
            </span>
            <input name="p1Name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <input name="p1RelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="p1Add" placeholder="Full Address" onChange={handleChange} style={inputStyle} />
            <input name="p1Aadhar" placeholder="Aadhar Number" onChange={handleChange} style={inputStyle} />
          </section>

          {/* 2. SECOND PARTY */}
          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '2. రెండవ పార్టీ వివరాలు' : lang === 'hi' ? '2. द्वितीय पक्ष विवरण' : '2. Second Party Details'}
            </span>
            <input name="p2Name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <input name="p2RelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="p2Add" placeholder="Full Address" onChange={handleChange} style={inputStyle} />
            <input name="p2Aadhar" placeholder="Aadhar Number" onChange={handleChange} style={inputStyle} />
          </section>

          {/* 3. ORIGINAL DOCUMENT DETAILS */}
          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '3. అసలు పత్రం వివరాలు' : lang === 'hi' ? '3. मूल दस्तावेज़ विवरण' : '3. Original Deed Details'}
            </span>
            <input name="origDocNo" placeholder="Sale Deed Number" onChange={handleChange} style={inputStyle} />
            <input name="origYear" placeholder="Year of Registration" onChange={handleChange} style={inputStyle} />
            <input name="sroOffice" placeholder="SRO Office Name" onChange={handleChange} style={inputStyle} />
          </section>

          {/* 4. PLOT SCHEDULE */}
          <section style={sectionStyle}>
            <span style={labelStyle}>
              {lang === 'te' ? '4. ప్లాట్ వివరాలు' : lang === 'hi' ? '4. प्लॉट विवरण' : '4. Plot Details'}
            </span>
            <input name="plotNo" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
            <input name="surveyNo" placeholder="Sy. No." onChange={handleChange} style={inputStyle} />
            <input name="situation" placeholder="Situated At" onChange={handleChange} style={inputStyle} />
          </section>
        </div>

        <button 
          onClick={handleGenerate} 
          style={{ width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', fontWeight: 'bold', fontSize: '18px', border: 'none', cursor: 'pointer', marginTop: '20px' }}
        >
          {lang === 'te' ? 'రద్దు డ్రాఫ్ట్‌ను రూపొందించండి →' : lang === 'hi' ? 'निरस्तीकरण ड्राफ्ट उत्पन्न करें →' : 'Generate Cancellation Draft →'}
        </button>
      </div>
    </div>
  );
}