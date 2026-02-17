"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function AgreementPlotForm() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  
  const [formData, setFormData] = useState({
    execDay: '', execMonth: '', execYear: '',
    vName: '', vRel: 'S/O', vFather: '', vAge: '', vOcc: '', vAddress: '', vAadhar: '',
    veName: '', veRel: 'S/O', veFather: '', veAge: '', veOcc: '', veAddress: '', veAadhar: '',
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    saleDeedNo: '', regYear: '', sroOffice: '',
    totalPrice: '', priceWords: '', ratePerYard: '',
    advanceAmount: '', advanceWords: '', advanceDate: '',
    balanceAmount: '', balanceWords: '', balanceTimeLimit: '',
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    localStorage.setItem('agreementPlotData', JSON.stringify(formData));
    router.push('/agreement-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.back()} style={backBtnStyle}>← Back</button>
          <LanguageSwitcher />
        </div>

        <h1 style={titleStyle}>Agreement of Sale (Plot) - Details</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Execution Date & Vendor</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Day" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vName" placeholder="Vendor Full Name" style={inputStyle} onChange={handleChange} />
            <input name="vFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="vAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="vOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vAddress" placeholder="Full Address" style={inputStyle} onChange={handleChange} />
            <input name="vAadhar" placeholder="Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Vendee Details</h2>
            <input name="veName" placeholder="Vendee Full Name" style={inputStyle} onChange={handleChange} />
            <input name="veFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="veAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="veOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="veAddress" placeholder="Full Address" style={inputStyle} onChange={handleChange} />
            <input name="veAadhar" placeholder="Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Property & Link Documents</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input name="areaSqMtrs" placeholder="Sq.Mtrs" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="situation" placeholder="Situated At" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="saleDeedNo" placeholder="Link Doc No." style={inputStyle} onChange={handleChange} />
              <input name="regYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="sroOffice" placeholder="SRO Office" style={inputStyle} onChange={handleChange} />
          </section>

          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Consideration & Boundaries</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="totalPrice" placeholder="Total Price" style={inputStyle} onChange={handleChange} />
              <input name="ratePerYard" placeholder="Rate Per Yard" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="priceWords" placeholder="Price in Words" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="advanceAmount" placeholder="Advance Paid" style={inputStyle} onChange={handleChange} />
              <input name="advanceDate" placeholder="Date Paid" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" placeholder="NORTH" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="SOUTH" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="EAST" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>
        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>Generate Final Agreement & Receipt →</button>
      </div>
    </div>
  );
}

const formCardStyle = { maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '25px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' };
const titleStyle = { textAlign: 'center' as const, fontWeight: '900', fontSize: '26px', color: '#1e293b', marginBottom: '40px' };
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #e2e8f0', borderRadius: '15px' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' as const };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1' };
const backBtnStyle = { padding: '10px 18px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', fontWeight: 'bold' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', marginTop: '40px' };