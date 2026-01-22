"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function PartitionHousePreview() {
  const router = useRouter();

  const buttonStyle = { 
    width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', 
    border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', 
    cursor: 'pointer', marginTop: '30px' 
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/house-details')} style={{ marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#64748b' }}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>PARTITION DEED</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>THIS DEED OF PARTITION is made and executed on this the ____ day of OCTOBER, 2025 at _________ by and between:-</p>
          
          <p>1. Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.(FIRST PARTY)</p>
          
          <p>2. Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (SECOND PARTY)</p>
          
          <p>3. Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (THIRD PARTY)</p>
          
          <p><strong>WHEREAS</strong> the said Parties No.1, 2 and 3 had jointly purchased absolute Owner of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., Situated at _____________________________________________________________.</p>
          
          <p><strong>AND WHEREAS</strong> differences and disputes have arisen between above said Parties and the Parties to this deed have mutually settled their disputes and differences and agreed to partition their jointly property into Schedule A, B and C.</p>
          
          <p><strong>NOW THIS DEED WITNESSETH AS FOLLOWS:</strong> That the Present Market Value of the Properties mentioned in this deed are of the value of Rs.__________/-. Boundaries and shares are fixed as per measurements.</p>
        </div>

        <button onClick={() => router.push('/partition-house-form')} style={buttonStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}