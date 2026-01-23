"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeathSaleDeedForm() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    // 1. EXECUTION DATE & PLACE
    execDay: '', execMonth: '', execYear: '', execPlace: '',
    
    // 2. VENDOR (LEGAL HEIR) - From Source 34-35
    vendorName: '', vendorRelation: 'S/O', vendorFather: '', vendorAge: '', 
    vendorOcc: '', vendorAddress: '', vendorAadhar: '',
    
    // 3. VENDEE (BUYER) - From Source 36
    vendeeName: '', vendeeRelation: 'S/O', vendeeFather: '', vendeeAge: '', 
    vendeeOcc: '', vendeeAddress: '', vendeeAadhar: '',
    
    // 4. DECEASED OWNER & CERTIFICATE DETAILS - From Source 40-41
    deceasedName: '', deathState: '', deathRegNo: '', deathDate: '', deathCertIssuer: '',
    heirCertLetterDate: '', heirCertIssuer: '',
    
    // 5. PROPERTY DETAILS - From Source 37-39
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    saleDeedNo: '', saleDeedYear: '', sroOffice: '',
    
    // 6. CONSIDERATION - From Source 42-43
    totalConsideration: '', considerationWords: '',
    
    // 7. BOUNDARIES - From Source 57
    north: '', south: '', east: '', west: '',
    
    // 8. MARKET VALUE STATEMENT - From Source 58
    valPerSqYd: '', totalMarketValue: '',
    
    // 9. RECEIPT DETAILS - From Source 59-62
    receiptPerson: '', receiptAmount: '', receiptAmountWords: '', receiptDate: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    localStorage.setItem('deathSaleDeedData', JSON.stringify(formData));
    router.push('/death-sale-deed-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        <button onClick={() => router.push('/death-sale-deed-preview')} style={backBtnStyle}>
          ← Back to Preview
        </button>

        <h1 style={titleStyle}>Death Sale Deed (Plot) - Complete Form</h1>
        <p style={subtitleStyle}>Fill every blank to ensure a word-for-word legal draft.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          {/* SECTION 1: EXECUTION */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Execution Details</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Day (e.g. 7th)" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="execYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="execPlace" placeholder="Place of Execution" style={inputStyle} onChange={handleChange} />
          </section>

          {/* SECTION 2: VENDOR (HEIR) */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Vendor (Seller/Heir) [cite: 34]</h2>
            <input name="vendorName" placeholder="Vendor Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="vendorRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="vendorFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="vendorAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="vendorOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vendorAddress" placeholder="Full Address (H.No, Village, R/O)" style={inputStyle} onChange={handleChange} />
            <input name="vendorAadhar" placeholder="Vendor Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* SECTION 3: DECEASED OWNER INFO */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Deceased & Certificates </h2>
            <input name="deceasedName" placeholder="Late (Deceased Name)" style={inputStyle} onChange={handleChange} />
            <input name="deathState" placeholder="Govt. of (e.g. Telangana)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="deathRegNo" placeholder="Death Reg No." style={inputStyle} onChange={handleChange} />
              <input name="deathDate" placeholder="Date of Death" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="deathCertIssuer" placeholder="Death Certificate Issued By" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="heirCertLetterDate" placeholder="Legal Heir Cert Date" style={inputStyle} onChange={handleChange} />
              <input name="heirCertIssuer" placeholder="Heir Cert Issuer" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

          {/* SECTION 4: VENDEE (BUYER) */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Vendee (Buyer) [cite: 36]</h2>
            <input name="vendeeName" placeholder="Buyer Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="vendeeRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="vendeeFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="vendeeAddress" placeholder="Buyer Full Address" style={inputStyle} onChange={handleChange} />
            <input name="vendeeAadhar" placeholder="Buyer Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* SECTION 5: PROPERTY SCHEDULE */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>5. Property & Boundaries [cite: 56-57]</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="plotNo" placeholder="Plot No." style={inputStyle} onChange={handleChange} />
              <input name="surveyNo" placeholder="Sy. No." style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="areaSqYds" placeholder="Area (Sq.Yds)" style={inputStyle} onChange={handleChange} />
              <input name="areaSqMtrs" placeholder="Area (Sq.Mtrs)" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="situation" placeholder="Situated At (Location)" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input name="north" placeholder="Bound: NORTH" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="Bound: SOUTH" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="Bound: EAST" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="Bound: WEST" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

          {/* SECTION 6: VALUE & RECEIPT */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>6. Market Value & Consideration [cite: 58-60]</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="totalConsideration" placeholder="Sale Consideration (Rs)" style={inputStyle} onChange={handleChange} />
              <input name="valPerSqYd" placeholder="Rate per Sq.Yd" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="considerationWords" placeholder="Amount in Words" style={inputStyle} onChange={handleChange} />
            <input name="totalMarketValue" placeholder="Total Market Value (for Stamps)" style={inputStyle} onChange={handleChange} />
            <input name="receiptDate" placeholder="Receipt Date (e.g. 7TH MARCH, 2018)" style={inputStyle} onChange={handleChange} />
          </section>

        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          Generate Final Word-for-Word Draft →
        </button>
      </div>
    </div>
  );
}

// STYLES
const formCardStyle = { maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' };
const titleStyle = { textAlign: 'center' as const, fontWeight: '900', fontSize: '28px', color: '#0f172a', marginBottom: '8px' };
const subtitleStyle = { textAlign: 'center' as const, color: '#64748b', marginBottom: '40px' };
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #f1f5f9', borderRadius: '15px' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase' as const };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '15px', outline: 'none' };
const backBtnStyle = { padding: '10px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', marginBottom: '20px', backgroundColor: '#fff', fontWeight: 'bold' };
const submitBtnStyle = { width: '100%', padding: '22px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '18px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px', boxShadow: '0 10px 20px rgba(59, 130, 246, 0.2)' };