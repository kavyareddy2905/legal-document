"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function SPAHousePreview() {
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

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>Know all men by these presents that I, Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. PRESENTLY RESIDING AT _______________________________.</p>
          
          <p>Do hereby nominate, constitute and appoint: Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.</p>
          
          <p>As my true and lawful attorney on my name and on my behalf to do the following acts. <strong>Contd..2-2</strong></p>
          
          <p>WHEREAS the Executant i.e., the Principal is the absolute Owner of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.</p>
          
          <p>Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________ and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.</p>
          
          <p>Whereas I am staying presently at _______________________________________________ and unable to come to Registration of transactions to the Registrars Office Bhongir.</p>
          
          <p>As such I have appointed the above said attorney to act in my name and on my behalf to admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.</p>
          
          <p>and to present the same for registration before the registering authority and to admit execution of the same on my behalf. <strong>Contd..3-3</strong></p>
        </div>

        <button onClick={() => router.push('/spa-house-form')} style={buttonStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}