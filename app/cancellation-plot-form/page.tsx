"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationPlotForm() {
  const router = useRouter();
  
  // State to capture every blank identified in your preview code
  const [formData, setFormData] = useState({
    // Execution Date
    execDay: '', execMonth: '',
    // First Party Details
    p1Name: '', p1Father: '', p1Relation: 'S/O', p1Age: '', p1Occ: '', p1Address: '', p1Aadhar: '',
    // Second Party Details
    p2Name: '', p2Father: '', p2Relation: 'S/O', p2Age: '', p2Occ: '', p2Address: '', p2Aadhar: '',
    // Principal Deed Details
    pdDay: '', pdMonth: '', pdYear: '', pdDocNo: '', pdYearReg: '',
    // Property Schedule
    plotNo: '', surveyNo: '', areaSqYds: '', areaSqMtrs: '', situation: '',
    // Boundaries
    north: '', south: '', east: '', west: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    // Save data locally for the Draft page
    localStorage.setItem('cancellationPlotData', JSON.stringify(formData));
    router.push('/cancellation-plot-draft');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px' }}>
      <div style={formCardStyle}>
        
        {/* STYLISH BACK BUTTON */}
        <button onClick={() => router.back()} style={backBtnStyle}>
          ← Back to Preview
        </button>

        <h1 style={titleStyle}>Deed of Revocation - Form</h1>
        <p style={subtitleStyle}>Please fill in every blank required for the Cancellation Deed.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. REVOCATION DATE & FIRST PARTY */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Revocation Date & First Party</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="execDay" placeholder="Day (e.g. 23rd)" style={inputStyle} onChange={handleChange} />
              <input name="execMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="p1Name" placeholder="First Party Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="p1Relation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="p1Father" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="p1Age" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="p1Occ" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="p1Address" placeholder="H.No. / Address" style={inputStyle} onChange={handleChange} />
            <input name="p1Aadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 2. SECOND PARTY DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Second Party Details</h2>
            <input name="p2Name" placeholder="Second Party Full Name" style={inputStyle} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select name="p2Relation" style={{...inputStyle, width: '90px'}} onChange={handleChange}>
                <option value="S/O">S/O</option><option value="W/O">W/O</option><option value="D/O">D/O</option>
              </select>
              <input name="p2Father" placeholder="Father/Husband Name" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="p2Age" placeholder="Age" style={inputStyle} onChange={handleChange} />
              <input name="p2Occ" placeholder="Occupation" style={inputStyle} onChange={handleChange} />
            </div>
            <input name="p2Address" placeholder="H.No. / Address" style={inputStyle} onChange={handleChange} />
            <input name="p2Aadhar" placeholder="Aadhar Number" style={inputStyle} onChange={handleChange} />
          </section>

          {/* 3. PRINCIPAL DEED (PREVIOUS SALE) INFO */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Principal Deed Details (To be Cancelled)</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="pdDay" placeholder="Original Sale Day" style={inputStyle} onChange={handleChange} />
              <input name="pdMonth" placeholder="Month" style={inputStyle} onChange={handleChange} />
              <input name="pdYear" placeholder="Year" style={inputStyle} onChange={handleChange} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input name="pdDocNo" placeholder="Doct. No." style={inputStyle} onChange={handleChange} />
              <input name="pdYearReg" placeholder="Reg. Year" style={inputStyle} onChange={handleChange} />
            </div>
            <p style={{ fontSize: '11px', color: '#64748b' }}>* This refers to the Principal Deed registered at S.R.O. Bhongir.</p>
          </section>

          {/* 4. PROPERTY SCHEDULE & BOUNDARIES */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Property Schedule & Boundaries</h2>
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
              <input name="north" placeholder="NORTH Boundary" style={inputStyle} onChange={handleChange} />
              <input name="south" placeholder="SOUTH Boundary" style={inputStyle} onChange={handleChange} />
              <input name="east" placeholder="EAST Boundary" style={inputStyle} onChange={handleChange} />
              <input name="west" placeholder="WEST Boundary" style={inputStyle} onChange={handleChange} />
            </div>
          </section>

        </div>

        <button onClick={handleGenerate} style={submitBtnStyle}>
          Generate Final Revocation Draft →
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
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', marginBottom: '5px', textTransform: 'uppercase' as const };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '15px', outline: 'none' };
const backBtnStyle = { padding: '10px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', cursor: 'pointer', marginBottom: '20px', backgroundColor: '#fff', fontWeight: 'bold' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px' };