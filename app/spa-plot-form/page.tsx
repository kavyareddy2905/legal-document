"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function SPAPlotForm() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  
  const [formData, setFormData] = useState({
    // 1. Executant Details
    execName: '', execRelation: 'S/O', execFather: '', execAge: '', execOcc: '', execAddress: '', execAadhar: '', execPresentAddress: '',
    // 2. Attorney Details
    attName: '', attRelation: 'S/O', attFather: '', attAge: '', attOcc: '', attAddress: '', attAadhar: '',
    // 3. Property Details
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    saleDeedNo: '', saleDeedYear: '', sroOffice: '',
    // 4. Boundaries
    north: '', south: '', east: '', west: '',
    // 5. Buyer Details for Admission
    buyerName: '', buyerRelation: 'S/O', buyerFather: '', buyerAge: '', buyerOcc: '', buyerAddress: '', buyerAadhar: '',
    // 6. Final Execution
    execDay: '', execMonth: '', execYear: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    localStorage.setItem('spaPlotData', JSON.stringify(formData));
    router.push('/spa-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1150px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '30px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}>
        
        {/* HEADER WITH BACK BUTTON & SWITCHER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <button onClick={() => router.back()} style={backBtnStyle}>
            <span style={{ marginRight: '8px' }}>←</span> {t.backToSelection || "Back to Preview"}
          </button>
          <LanguageSwitcher />
        </div>

        <h1 style={{ textAlign: 'center', fontWeight: '900', fontSize: '32px', color: '#0f172a', marginBottom: '8px' }}>
          {lang === 'te' ? 'స్పెషల్ పవర్ ఆఫ్ అటార్నీ (ప్లాట్)' : lang === 'hi' ? 'विशेष मुख्तारनामा (प्लॉट)' : 'Special Power of Attorney (Plot)'}
        </h1>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '40px', fontSize: '16px' }}>
          {lang === 'te' ? 'ఖరారు డ్రాఫ్ట్ కోసం అన్ని ఖాళీలను పూరించండి.' : lang === 'hi' ? 'अंतिम ड्राफ्ट के लिए सभी रिक्त स्थान भरें।' : 'Complete all blanks from the PDF proof to generate the final draft.'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTANT DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '1. ఎగ్జిక్యూటెంట్ (యజమాని) వివరాలు' : lang === 'hi' ? '1. निष्पादक (मालिक) विवरण' : '1. Executant (Principal) Details'}
            </h2>
            <input type="text" name="execName" placeholder="Executant Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="execRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input type="text" name="execFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="execAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input type="text" name="execOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="execAddress" placeholder="Permanent Address (H.No, Street, Village)" style={inputStyle} onChange={handleChange} />
            <input type="text" name="execAadhar" placeholder="Executant Aadhar No." style={inputStyle} onChange={handleChange} />
            <input type="text" name="execPresentAddress" placeholder="Presently Residing At (Complete Location)" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 2. ATTORNEY DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '2. అటార్నీ (ఏజెంట్) వివరాలు' : lang === 'hi' ? '2. अटॉर्नी (एजेंट) विवरण' : '2. Attorney (Agent) Details'}
            </h2>
            <input type="text" name="attName" placeholder="Attorney Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="attRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input type="text" name="attFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="attAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="attOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="attAddress" placeholder="Attorney Full Address (R/O)" style={inputStyle} onChange={handleChange} />
            <input type="text" name="attAadhar" placeholder="Attorney Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. PROPERTY SCHEDULE */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '3. ఆస్తి షెడ్యూల్ మరియు సరిహద్దులు' : lang === 'hi' ? '3. संपत्ति अनुसूची और सीमाएं' : '3. Property Schedule & Boundaries'}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input type="text" name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input type="text" name="areaSqMtrs" placeholder="Area (Sq.Mtrs)" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="situation" placeholder="Situated At (Location)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input type="text" name="north" placeholder="Bound: NORTH" style={inputStyle} onChange={handleChange} />
              <input type="text" name="south" placeholder="Bound: SOUTH" style={inputStyle} onChange={handleChange} />
              <input type="text" name="east" placeholder="Bound: EAST" style={inputStyle} onChange={handleChange} />
              <input type="text" name="west" placeholder="Bound: WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

          {/* 4. BUYER & TITLE DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '4. కొనుగోలుదారు వివరాలు' : lang === 'hi' ? '4. खरीदार विवरण' : '4. Buyer Details (To Admit Sale)'}
            </h2>
            <input type="text" name="buyerName" placeholder="Target Buyer Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="buyerRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input type="text" name="buyerFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="buyerAddress" placeholder="Buyer Address" style={inputStyle} onChange={handleChange} />
            <input type="text" name="buyerAadhar" placeholder="Buyer Aadhar No." style={inputStyle} onChange={handleChange} />
            <hr style={{ margin: '10px 0', border: '0.5px solid #f1f5f9' }} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="saleDeedNo" placeholder="Title Doc No." style={inputStyle} onChange={handleChange} />
              <input type="text" name="saleDeedYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="sroOffice" placeholder="Registered at S.R.O. Office" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 5. FINAL EXECUTION */}
          <section style={{...sectionStyle, gridColumn: 'span 2'}}>
            <h2 style={sectionTitle}>
              {lang === 'te' ? '5. అమలు చేసిన తేదీ' : lang === 'hi' ? '5. निष्पादन की तिथि' : '5. Date of Execution'}
            </h2>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input type="text" name="execDay" placeholder="Day (e.g. 23rd)" style={inputStyle} onChange={handleChange} />
              <input type="text" name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input type="text" name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
          </section>
        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          {lang === 'te' ? 'డ్రాఫ్ట్‌ను రూపొందించండి →' : lang === 'hi' ? 'ड्राफ्ट तैयार करें →' : 'Generate Draft →'}
        </button>
      </div>
    </div>
  );
}

// STYLES MAINTAINED EXACTLY
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '15px', padding: '25px', border: '1px solid #f1f5f9', borderRadius: '20px', backgroundColor: '#fff' }
const sectionTitle = { fontSize: '14px', fontWeight: '900', color: '#2563eb', marginBottom: '5px', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '15px', color: '#1e293b', outline: 'none' };
const backBtnStyle = { padding: '12px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer', backgroundColor: '#fff', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center' };
const submitBtnStyle = { width: '100%', padding: '22px', backgroundColor: '#2563eb', color: 'white', borderRadius: '16px', border: 'none', fontWeight: '800', fontSize: '18px', cursor: 'pointer', marginTop: '40px', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)' };