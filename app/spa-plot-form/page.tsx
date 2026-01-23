"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SPAPlotForm() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    // 1. Executant Details [cite: 34, 35]
    execName: '', execRelation: 'S/O', execFather: '', execAge: '', execOcc: '', execAddress: '', execAadhar: '', execPresentAddress: '',
    // 2. Attorney Details [cite: 35]
    attName: '', attRelation: 'S/O', attFather: '', attAge: '', attOcc: '', attAddress: '', attAadhar: '',
    // 3. Property Details [cite: 37, 38, 41]
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    saleDeedNo: '', saleDeedYear: '', sroOffice: '',
    // 4. Boundaries [cite: 42]
    north: '', south: '', east: '', west: '',
    // 5. Buyer Details for Admission [cite: 42, 43]
    buyerName: '', buyerRelation: 'S/O', buyerFather: '', buyerAge: '', buyerOcc: '', buyerAddress: '', buyerAadhar: '',
    // 6. Final Execution [cite: 44]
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
        
        {/* STYLISH BACK BUTTON */}
        <button onClick={() => router.back()} style={backBtnStyle}>
          <span style={{ marginRight: '8px' }}>←</span> Back to Preview
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: '900', fontSize: '32px', color: '#0f172a', marginBottom: '8px' }}>
          Special Power of Attorney
        </h1>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '40px', fontSize: '16px' }}>
          Complete all blanks from the PDF proof to generate the final draft.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTANT DETAILS [cite: 34, 35] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Executant (Principal) Details</h2>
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

          {/* 2. ATTORNEY DETAILS [cite: 35] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Attorney (Agent) Details</h2>
            <input type="text" name="attName" placeholder="Attorney Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="attRelation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input type="text" name="attFather" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" name="attAge" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input type="text" name="attOcc" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input type="text" name="attAddress" placeholder="Attorney Full Address (R/O)" style={inputStyle} onChange={handleChange} />
            <input type="text" name="attAadhar" placeholder="Attorney Aadhar No." style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. PROPERTY SCHEDULE [cite: 37, 41, 42] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Property Schedule & Boundaries</h2>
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

          {/* 4. BUYER & TITLE DETAILS [cite: 38, 42, 43] */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Buyer Details (To Admit Sale)</h2>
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

          {/* 5. FINAL EXECUTION [cite: 44] */}
          <section style={{...sectionStyle, gridColumn: 'span 2'}}>
            <h2 style={sectionTitle}>5. Date of Execution</h2>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input type="text" name="execDay" placeholder="Day (e.g. 23rd)" style={inputStyle} onChange={handleChange} />
              <input type="text" name="execMonth" placeholder="Month (e.g. JANUARY)" style={inputStyle} onChange={handleChange} />
              <input type="text" name="execYear" placeholder="Year (e.g. 2026)" style={inputStyle} onChange={handleChange} />
            </div>
          </section>
        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          Generate Draft →
        </button>
      </div>
    </div>
  );
}

// STYLES
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '15px', padding: '25px', border: '1px solid #f1f5f9', borderRadius: '20px', backgroundColor: '#fff' }
const sectionTitle = { fontSize: '14px', fontWeight: '900', color: '#2563eb', marginBottom: '5px', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '15px', color: '#1e293b', transition: 'border 0.2s', outline: 'none' };
const backBtnStyle = { padding: '12px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer', marginBottom: '30px', backgroundColor: '#fff', color: '#64748b', fontWeight: '600', transition: 'all 0.2s', display: 'flex', alignItems: 'center' };
const submitBtnStyle = { width: '100%', padding: '22px', backgroundColor: '#2563eb', color: 'white', borderRadius: '16px', border: 'none', fontWeight: '800', fontSize: '18px', cursor: 'pointer', marginTop: '40px', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)', transition: 'transform 0.2s' };