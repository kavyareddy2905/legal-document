"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationHousePreview() {
  const router = useRouter();

  const proceedBtnStyle = { 
    width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', 
    border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', 
    cursor: 'pointer', marginTop: '30px' 
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/house-details')} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer' }}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>DEED OF REVOCATION</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>This deed of REVOCATION is made and executed this ____ day of __________, 2025, By and between:-</p>
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter Called the FIRST PARTY)</p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter Called the SECOND PARTY)</p>
          
          <p><strong>WHEREAS</strong> by a deed of sale dated ___ day of __________ executed between the same parties who are parties to this deed of REVOCATION and in the same order which was registered Doct.No.______/______ at S.R.O. Bhongir (hereinafter called the Principal Deed).</p>
          
          <p><strong>WHEREAS the VENDEE did not actually pay the consideration amount</strong> the FIRST PARTY despite repeated request... hence as a lost resort the FIRST PARTY hereby decided to cancel the Doct.No.______/______________ forthwith.</p>
          
          <p><strong>WHEREAS</strong> the property stands on the name of the FIRST PARTY in the Municipal records... it has been paying the taxes ever since. Original document in custody of FIRST PARTY.</p>

          <p><strong>NOW THEREFORE THIS DEED OF REVOCATION WITNESSES AS FOLLOWS:</strong></p>
          <p>The FIRST PARTY hereby cancel and null and Void the Principal deed... FIRST PARTY has not received any consideration for this REVOCATION... FIRST PARTY willingly agrees to cancel the sale deed.</p>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> House No.____________, Consisting of _________________________________, area of ____ Sq.Yards., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.</p>
          <p><strong>BOUNDARIES:</strong> NORTH:________, SOUTH:________, EAST:________, WEST:________.</p>
        </div>

        <button onClick={() => router.push('/cancellation-house-form')} style={proceedBtnStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}