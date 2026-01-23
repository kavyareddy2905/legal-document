"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function GiftPlotForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  
  // State to capture every blank identified in the Gift Deed preview
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '',
    donorName: '', donorRelation: 'S/O', donorFather: '', donorAge: '', donorOcc: '', donorAddress: '', donorAadhar: '',
    doneeName: '', doneeRelation: 'S/O', doneeFather: '', doneeAge: '', doneeOcc: '', doneeAddress: '', doneeAadhar: '',
    relationship: '', 
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    docNo: '', docYear: '', sroOffice: '',
    north: '', south: '', east: '', west: '',
    valPerSqYd: '', totalValue: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    localStorage.setItem('giftPlotData', JSON.stringify(formData));
    router.push('/gift-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        
        {/* Header with Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
            ← {t.backToSelection || "Back to Selection"}
          </button>
          <LanguageSwitcher />
        </div>

        <h1 style={titleStyle}>
          {lang === 'te' ? 'బహుమతి పత్రం (ప్లాట్) - వివరాల ఫారమ్' : lang === 'hi' ? 'उपहार विलेख (प्लॉट) - विवरण फॉर्म' : 'Gift Deed (Plot) - Details Form'}
        </h1>
        <p style={subtitleStyle}>
          {lang === 'te' ? 'బహుమతి పత్రం కోసం అవసరమైన ప్రతి ఖాళీని దయచేసి నింపండి.' : lang === 'hi' ? 'कृपया उपहार विलेख के लिए आवश्यक प्रत्येक रिक्त स्थान को भरें।' : 'Please fill in every blank required for the Gift Deed.'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTION DATE & RELATIONSHIP */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '1. అమలు తేదీ మరియు సంబంధం' : lang === 'hi' ? '1. निष्पादन तिथि और संबंध' : '1. Execution Date & Relation'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Day (e.g. 23rd)" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="relationship" placeholder="Donee is Donor's (e.g. SON, DAUGHTER)" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 2. DONOR DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '2. దాత (మొదటి పక్షం)' : lang === 'hi' ? '2. दाता (प्रथम पक्ष)' : '2. Donor (First Party)'}
            </h2>
            <input name="donorName" placeholder="Donor Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="donorRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="donorFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="donorAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="donorOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="donorAddress" placeholder="Full Address (H.No, Street, R/O)" style={inputStyle} onChange={handleChange} />
            <input name="donorAadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. DONEE DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '3. గ్రహీత (రెండవ పక్షం)' : lang === 'hi' ? '3. प्राप्तकर्ता (द्वितीय पक्ष)' : '3. Donee (Second Party)'}
            </h2>
            <input name="doneeName" placeholder="Donee Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="doneeRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="doneeFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="doneeAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="doneeOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="doneeAddress" placeholder="Full Address (H.No, Street, R/O)" style={inputStyle} onChange={handleChange} />
            <input name="doneeAadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 4. PROPERTY SCHEDULE & BOUNDARIES */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '4. ఆస్తి షెడ్యూల్ మరియు సరిహద్దులు' : lang === 'hi' ? '4. संपत्ति अनुसूची और सीमाएं' : '4. Property Schedule & Boundaries'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input name="areaSqMtrs" placeholder="Area (Sq.Mtrs)" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="situation" placeholder="Situated At (Full Location)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" placeholder="NORTH" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="SOUTH" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="EAST" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

          {/* 5. LINK DOCUMENT & VALUE  */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '5. లింక్ డాక్యుమెంట్ మరియు మార్కెట్ విలువ' : lang === 'hi' ? '5. लिंक दस्तावेज़ और बाजार मूल्य' : '5. Link Doc & Market Value'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="docNo" placeholder="Link Doc No." style={inputStyle} onChange={handleChange} />
              <input name="docYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="sroOffice" placeholder="Registered at SRO (Office Name)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="valPerSqYd" placeholder="Value per Sq.Yd" style={inputStyle} onChange={handleChange} />
              <input name="totalValue" placeholder="Total Market Value" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          {lang === 'te' ? 'బహుమతి పత్రం డ్రాఫ్ట్‌ను రూపొందించండి →' : lang === 'hi' ? 'उपहार विलेख ड्राफ्ट तैयार करें →' : 'Generate Final Gift Deed Draft →'}
        </button>
      </div>
    </div>
  );
}

// STYLES MAINTAINED EXACTLY
const formCardStyle = { maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '25px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' };
const titleStyle = { textAlign: 'center' as const, fontWeight: '900', fontSize: '26px', color: '#1e293b', marginBottom: '8px' };
const subtitleStyle = { textAlign: 'center' as const, color: '#64748b', marginBottom: '40px' };
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none' };
const backBtnStyle = { padding: '10px 18px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', marginBottom: '20px', backgroundColor: '#fff', fontWeight: 'bold', color: '#64748b' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px' };