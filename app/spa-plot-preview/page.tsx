"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function PartitionPlotPreview() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>← Back to Selection</button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '30px' }}>PARTITION DEED</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '15px' }}>
          <p>THIS DEED OF PARTITION is made and executed on this the **____** day of **__________**, 2025 at **_________** by and between:- </p>
          
          <p><strong>1. Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (hereinafter called as the **FIRST PARTY**) [cite: 19, 20]</p>
          
          <p><strong>2. Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (hereinafter called the **SECOND PARTY**) [cite: 21, 22]</p>
          
          <p><strong>3. Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (hereinafter called the **THIRD PARTY**) </p>
          
          <p><strong>WHEREAS</strong> the said Parties had jointly purchased Open Plot bearing No.<strong>_____</strong>, in Sy.No.<strong>____</strong>, admeasuring an extent of <strong>____</strong> Sq.yards., Situated at <strong>________________________________</strong>, Vide a Regd Sale Deed Doct.No.<strong>_____/________</strong>, at S.R.O.Bhongir.</p>
          
          <p><strong>AND WHEREAS</strong> the Parties to this deed have mutually settled their disputes and agreed to partition their jointly property into the schedule mentioned A, B and C Properties[cite: 30].</p>

          <p><strong>NOW THIS DEED WITNESSETH:</strong></p>
          <p>That the Market Value of the Properties are of the value of Rs.<strong>__________/-</strong> and each separated share value is Rs.<strong>_______________/-</strong> for the purpose of Stamp duty.</p>
          
          <p><strong>SCHEDULE A (FIRST PARTY):</strong> Open Plot No.<strong>____</strong>, Sy.No.<strong>____</strong>, area <strong>________</strong> Sq.yards., Situated at <strong>____________________</strong>. BOUNDARIES: N: <strong>____</strong>, S: <strong>____</strong>, E: <strong>____</strong>, W: <strong>____</strong>[cite: 39, 40].</p>
          
          <p><strong>SCHEDULE B (SECOND PARTY):</strong> Open Plot No.<strong>____</strong>, Sy.No.<strong>____</strong>, area <strong>________</strong> Sq.yards., Situated at <strong>____________________</strong>. BOUNDARIES: N: <strong>____</strong>, S: <strong>____</strong>, E: <strong>____</strong>, W: <strong>____</strong>[cite: 41].</p>

          <p><strong>SCHEDULE C (THIRD PARTY):</strong> Open Plot No.<strong>____</strong>, Sy.No.<strong>____</strong>, area <strong>________</strong> Sq.yards., Situated at <strong>____________________</strong>. BOUNDARIES: N: <strong>____</strong>, S: <strong>____</strong>, E: <strong>____</strong>, W: <strong>____</strong>[cite: 42].</p>
        </div>

        <button onClick={() => router.push('/partition-plot-form')} style={proceedBtnStyle}>Proceed to Fill All Blanks →</button>
      </div>
    </div>
  );
}

const backBtnStyle = { marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold' };
const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };