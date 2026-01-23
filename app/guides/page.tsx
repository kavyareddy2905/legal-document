"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function RegistrationGuides() {
  const router = useRouter();

  // Updated Requirements Array with Industry-Ready Sections
  const requirements = [
    { id: "01", category: "Identity Proofs", items: ["Aadhar Card of all parties", "PAN Card (Mandatory)", "Passport size photographs"] },
    { id: "02", category: "Property Documents", items: ["Original Title Deed", "Encumbrance Certificate (EC)", "Latest Tax Receipts", "Property Sketch / Map & Boundaries"] },
    { id: "03", category: "Stamp Duty & Fees", items: ["Stamp Duty Receipt", "Registration Fee Receipt", "Challan / Online Payment Proof"] },
    { id: "04", category: "Ownership Proof", items: ["Previous Sale Deed", "Chain of Ownership (Possession Link)", "Survey / CTS Number Verification"] },
    { id: "05", category: "Approvals & NOC", items: ["Building Plan Approval (for Houses)", "Layout Approval (for Plots)", "No Objection Certificate (NOC)"] },
    { id: "06", category: "Witness Requirements", items: ["Two witnesses with ID proofs", "Physical presence during registration"] },
    { id: "07", category: "AI Legal Check", items: ["Missing Document Verification", "AI Risk Flagging for EC/Tax", "Automatic Required Doc Suggestions"] }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      
      {/* 1. RAW BACKGROUND */}
      <div style={{ 
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      {/* 2. STYLISH TOP NAV */}
      <nav style={{ padding: '30px 60px', display: 'flex', alignItems: 'center', gap: '25px', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
        <button 
          onClick={() => router.back()} 
          style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ← Back
        </button>
        <span style={{ fontSize: '26px', fontWeight: '900', color: '#1e293b' }}>
            LegalDoc <span style={{color: '#3b82f6'}}>Assist</span>
        </span>
      </nav>

      {/* 3. CONTENT AREA */}
      <main style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '48px', fontWeight: '900', color: '#0f172a', marginBottom: '15px' }}>Registration Checklist</h1>
          <p style={{ fontSize: '18px', color: '#475569' }}>Ensure you have these documents ready before visiting the Sub-Registrar office.</p>
        </header>

        {/* Updated Grid for 7 Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {requirements.map((req) => (
            <div key={req.id} style={guideCardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <span style={{ 
                  backgroundColor: req.category === "AI Legal Check" ? "#8b5cf6" : "#3b82f6", 
                  color: 'white', padding: '5px 12px', borderRadius: '8px', fontWeight: 'bold', fontSize: '14px' 
                }}>
                  {req.id}
                </span>
                <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#1e293b', margin: 0 }}>{req.category}</h3>
              </div>
              <ul style={{ paddingLeft: '20px', color: '#475569', lineHeight: '2' }}>
                {req.items.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: '8px' }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

const guideCardStyle: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  padding: '40px',
  borderRadius: '30px',
  boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
  border: '1px solid #f1f5f9',
  transition: '0.3s'
};