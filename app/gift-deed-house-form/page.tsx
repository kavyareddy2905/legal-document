"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function GiftDeedHouseForm() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', backgroundColor: 'white', padding: '50px', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' }}>
        
        <button onClick={() => router.back()} style={backBtnStyle}>← Back</button>
        <h1 style={{ textAlign: 'center', fontWeight: '800', fontSize: '28px', color: '#1e293b', marginBottom: '40px' }}>
          Gift Deed (House) All Blanks
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          {/* 1. EXECUTION DETAILS (THE FIRST LINE) */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>1. Execution Details (First Line)</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Day (e.g. 23rd)" style={inputStyle} />
              <input type="text" placeholder="Month" style={inputStyle} />
              <input type="text" placeholder="Year" style={inputStyle} />
            </div>
            <input type="text" placeholder="Executed at (Place/City)" style={inputStyle} />
          </section>

          {/* 2. DONOR DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>2. Donor (Giver) Details</h2>
            <input type="text" placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select style={{...inputStyle, width: '80px'}}><option>S/O</option><option>W/O</option><option>D/O</option></select>
              <input type="text" placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Age" style={{...inputStyle, width: '100px'}} />
              <input type="text" placeholder="Occupation" style={inputStyle} />
            </div>
            <input type="text" placeholder="Aadhar No." style={inputStyle} />
            <input type="text" placeholder="Residence (R/O) Address" style={inputStyle} />
          </section>

          {/* 3. DONEE DETAILS */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>3. Donee (Receiver) Details</h2>
            <input type="text" placeholder="Full Name" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select style={{...inputStyle, width: '80px'}}><option>S/O</option><option>W/O</option><option>D/O</option></select>
              <input type="text" placeholder="Father/Husband Name" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Age" style={{...inputStyle, width: '100px'}} />
              <input type="text" placeholder="Occupation" style={inputStyle} />
            </div>
            <input type="text" placeholder="Aadhar No." style={inputStyle} />
            <input type="text" placeholder="Residence (R/O) Address" style={inputStyle} />
            <input type="text" placeholder="Donor-Donee Relationship (e.g. Son/Daughter)" style={inputStyle} />
          </section>

          {/* 4. PREVIOUS REGISTRATION INFO */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>4. Title History (Whereas Clause)</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Sale Deed Doct No." style={inputStyle} />
              <input type="text" placeholder="Year" style={inputStyle} />
            </div>
            <input type="text" placeholder="Registered at S.R.O. (Office Name)" style={inputStyle} />
          </section>

          {/* 5. PROPERTY DESCRIPTION */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>5. House Property Schedule</h2>
            <input type="text" placeholder="House Bearing No." style={inputStyle} />
            <input type="text" placeholder="Consisting of (e.g. Ground Floor)" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Total Area (Sq.Yards)" style={inputStyle} />
              <input type="text" placeholder="R.C.C. Roof Area (Sft)" style={inputStyle} />
            </div>
            <input type="text" placeholder="Situated At (Location)" style={inputStyle} />
            <input type="text" placeholder="Market Value (Rs.)" style={inputStyle} />
          </section>

          {/* 6. BOUNDARIES */}
          <section style={sectionStyle}>
            <h2 style={sectionTitle}>6. Boundaries</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input type="text" placeholder="North" style={inputStyle} />
                <input type="text" placeholder="South" style={inputStyle} />
                <input type="text" placeholder="East" style={inputStyle} />
                <input type="text" placeholder="West" style={inputStyle} />
            </div>
          </section>
        </div>

        <button onClick={() => router.push('/gift-deed-house-preview')} style={submitBtnStyle}>
          Generate Full Gift Deed Preview →
        </button>
      </div>
    </div>
  );
}

// STYLES
const sectionStyle = { display: 'flex', flexDirection: 'column' as const, gap: '12px', padding: '20px', border: '1px solid #f1f5f9', borderRadius: '15px', backgroundColor: '#fff' };
const sectionTitle = { fontSize: '13px', fontWeight: '800', color: '#3b82f6', marginBottom: '8px', textTransform: 'uppercase' as const, letterSpacing: '0.5px' };
const inputStyle = { width: '100%', padding: '14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none', transition: '0.2s' };
const backBtnStyle = { padding: '8px 15px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer', marginBottom: '20px', backgroundColor: 'white' };
const submitBtnStyle = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer', marginTop: '40px' };