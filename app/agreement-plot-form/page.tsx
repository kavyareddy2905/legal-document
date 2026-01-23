"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function AgreementPlotForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  
  // State to capture every blank identified in the Agreement and Receipt proof
  const [formData, setFormData] = useState({
    // Agreement Execution Date
    execDay: '', execMonth: '', execYear: '',
    
    // Vendor (First Party) Details
    vName: '', vFather: '', vAge: '', vOcc: '', vAddress: '', vAadhar: '',
    
    // Vendee (Second Party) Details
    veName: '', veFather: '', veAge: '', veOcc: '', veAddress: '', veAadhar: '',
    
    // Property Details
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    linkDocNo: '', linkDocYear: '', sroOffice: '',
    
    // Consideration & Payment Terms
    totalConsideration: '', totalConsiderationWords: '',
    ratePerYard: '',
    advanceAmount: '', advanceAmountWords: '', advanceDate: '',
    balanceAmount: '', balanceAmountWords: '', balanceTimeLimit: '',
    
    // Boundaries
    north: '', south: '', east: '', west: '',
    
    // Receipt Specifics
    receiptDay: '', receiptMonth: '', receiptYear: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    // Save data locally for the Draft page
    localStorage.setItem('agreementPlotData', JSON.stringify(formData));
    router.push('/agreement-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        
        {/* Header with Language Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.back()} style={backBtnStyle}>
            ← {t.backToSelection || "Back to Preview"}
          </button>
          <LanguageSwitcher />
        </div>

        <h1 style={titleStyle}>
          {lang === 'te' ? 'విక్రయ ఒప్పందం (ప్లాట్) - ఫారమ్' : lang === 'hi' ? 'बिक्री समझौता (प्लॉट) - फॉर्म' : 'Agreement of Sale (Plot) - Form'}
        </h1>
        <p style={subtitleStyle}>
          {lang === 'te' ? 'అన్ని ఖాళీలను ఖచ్చితంగా నింపండి.' : lang === 'hi' ? 'सभी रिक्त स्थान बिल्कुल वैसे ही भरें।' : 'Fill all blanks exactly as they appear in the legal document.'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTION DATE & VENDOR */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '1. ఒప్పందం తేదీ మరియు విక్రేత' : lang === 'hi' ? '1. समझौते की तारीख और विक्रेता' : '1. Agreement Date & Vendor'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Execution Day" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vName" placeholder="Vendor Full Name" style={inputStyle} onChange={handleChange} />
            <input name="vFather" placeholder="S/O, D/O, W/O (Name)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="vAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="vOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vAddress" placeholder="Full Address" style={inputStyle} onChange={handleChange} />
            <input name="vAadhar" placeholder="Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* 2. VENDEE DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '2. కొనుగోలుదారు వివరాలు' : lang === 'hi' ? '2. खरीदार विवरण' : '2. Vendee Details'}
            </h2>
            <input name="veName" placeholder="Vendee Full Name" style={inputStyle} onChange={handleChange} />
            <input name="veFather" placeholder="S/O, D/O, W/O (Name)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="veAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="veOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="veAddress" placeholder="Full Address" style={inputStyle} onChange={handleChange} />
            <input name="veAadhar" placeholder="Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. PROPERTY SPECIFICATIONS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '3. ఆస్తి షెడ్యూల్' : lang === 'hi' ? '3. संपत्ति अनुसूची' : '3. Property Schedule'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input name="areaSqMtrs" placeholder="Equivalent Sq.Mtrs" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="situation" placeholder="Situated At" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="linkDocNo" placeholder="Link Doc No." style={inputStyle} onChange={handleChange} />
              <input name="linkDocYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="sroOffice" placeholder="S.R.O Office" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 4. PAYMENT TERMS & BOUNDARIES */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '4. చెల్లింపు మరియు సరిహద్దులు' : lang === 'hi' ? '4. भुगतान और सीमाएं' : '4. Payment & Boundaries'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="totalConsideration" placeholder="Total Sale Price" style={inputStyle} onChange={handleChange} />
              <input name="ratePerYard" placeholder="Rate per Yard" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="totalConsiderationWords" placeholder="Total Price in Words" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" placeholder="NORTH" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="SOUTH" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="EAST" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          {lang === 'te' ? 'అగ్రిమెంట్ మరియు రసీదును రూపొందించండి →' : lang === 'hi' ? 'समझौता और रसीद उत्पन्न करें →' : 'Generate Final Agreement & Receipt →'}
        </button>
      </div>
    </div>
  );
}

// STYLES
const formCardStyle = { maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '25px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' };
const titleStyle = { textAlign: 'center' as const, fontWeight: '900', fontSize: '26px', color: '#1e293b', marginBottom: '8px' };
const subtitleStyle = { textAlign: 'center' as const, color: '#64748b', marginBottom: '40px' };
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none' };
const backBtnStyle = { padding: '10px 18px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', backgroundColor: '#fff', fontWeight: 'bold', color: '#64748b' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px' };