"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationPlotPreview() {
  const router = useRouter();

  const backBtnStyle = { marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold' };
  const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '30px' }}>DEED OF REVOCATION</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '15px' }}>
          <p>This deed of REVOCATION is made and executed this **____** day of **__________**, 2025, By and between:- [cite: 52]</p>
          
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter Called the First Party) of The First Part[cite: 52, 53].</p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter Called the Second Party) of the Second Part[cite: 54, 55].</p>
          
          <p><strong>WHEREAS</strong> by a deed of sale dated **___** day of **__________**, **________** executed between the same parties which was registered Doct.No.**______/______** at S.R.O.Bhongir, (hereinafter called the Principal Deed)[cite: 56].</p>
          
          <p><strong>WHEREAS the VENDEE did not actually pay the consideration amount</strong> the FIRST PARTY despite repeated request to pay the consideration and the VENDEE did not comply the request of the FIRST PARTY, hence as a lost resort the FIRST PARTY hereby decided to cancel the Doct.No.**______/____________**, forthwith and the possession of the said property was not given to the VENDEE.</p>
          
          <p><strong>WHEREAS</strong> the property stands on the name of the FIRST PARTY in the Municipal records and it has been paying the taxes ever since. The original document as today in the custody of FIRST PARTY Only[cite: 58, 59].</p>
          
          <p><strong>WHEREAS</strong> Under the above mentioned circumstances it is found necessary to cancel the Principal deed since VENDEE did not comply with the provisions of Indian contract Act.</p>
          
          <p><strong>NOW THEREFORE THIS DEED OF REVOCATION WITNESSES AS FOLLOWS:</strong></p>
          <p>The FIRST PARTY hereby cancel and null and Void the Principal deed which is hereby declared as null and void and of no effect. The FIRST PARTY has not received any consideration for the registration of this deed of REVOCATION[cite: 61, 62].</p>
          
          <p><strong>SCHEDULE OF THE PROPERTY:</strong> ALL THAT THE Open Plot bearing No.**____**, in Sy.No.**____**, admeasuring an area of **_____** Sq.Yards or equivalent to **________** Sq.meters, Situated at **________________________________________**[cite: 65].</p>
          
          <p><strong>BOUNDRIES AS FOLLOWS:</strong> NORTH: **________**, SOUTH: **________**, EAST: **________**, WEST: **________**.</p>
          
          <p>In witness the FIRST PARTY AND SECOND PARTY has signed this deed of REVOCATION on the date first above mentioned in the presence of the following witnesses.</p>
          
          <p><strong>WITNESSES:</strong> 1. ____________________ 2. ____________________[cite: 67].</p>
        </div>

        <button onClick={() => router.push('/cancellation-plot-form')} style={proceedBtnStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}