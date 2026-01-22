"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function GiftPlotPreview() {
  const router = useRouter();

  const backBtnStyle = { marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold' };
  const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '30px' }}>GIFT DEED</h1>
        
        <div style={{ lineHeight: '2.0', color: '#1e293b', textAlign: 'justify', fontSize: '15px' }}>
          <p>THIS DEED of GIFT is made and executed on this ____ day of _______, ______, by and between:-</p>
          
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter called the DONOR) of the first party. [cite: 1, 2]</p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter called the DONEE) of the Second part. [cite: 3, 4]</p>
          
          <p><strong>WHEREAS</strong> the DONOR are the absolute Owner of the Open Plot bearing No.<strong>____</strong>, in Sy.No.<strong>____</strong>, admeasuring an area of <strong>_____</strong> Sq.Yards or equivalent to <strong>________</strong> Sq.meters, Situated at <strong>________________________________________</strong>. </p>
          
          <p>and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No.<strong>_________/__________</strong>, at S.R.O.<strong>_________</strong>, and since then the DONOR is in the possession and absolute enjoyment thereof. [cite: 5, 6]</p>
          
          <p><strong>AND Whereas</strong> the DONEE is DONOR <strong>___________</strong>. The DONOR have got great natural love and affection for the said DONEE and the Donor desirous of making a Deed of gift in favour of Donee. </p>
          
          <p><strong>NOW THIS DEED OF GIFT WITNESSETH AS FOLLOWS:</strong> [cite: 8]</p>
          <ol>
            <li>That is consideration of natural love and affection for the said DONEE the DONOR conveys unto the DONEE, the schedule mentioned property absolutely forever. [cite: 8]</li>
            <li>That the DONOR further conveys and assigns unto the DONEE the schedule mentioned property with all rights, Title, Interest, Privileges, appurtenances, easements, ways and all other rights whatsoever there to have and to hold the same absolutely forever. [cite: 9]</li>
            <li>That the DONOR have delivered physical possession of the schedule mentioned property to the DONEE. [cite: 10]</li>
            <li>That the DONOR hereby declares that the schedule mentioned property is free from all encumbrances, charges, liens and equities etc. [cite: 11]</li>
            <li>That the DONEE shall has full power to sell, Mortgage, charge lease or otherwise dispose all are any part of the property. [cite: 12]</li>
            <li>That the DONEE shall has a right to get the property mutated in the municipal/ Revenue records by virtue of this GIFT of Deed. [cite: 13]</li>
            <li>That the DONEE has accepted this Deed of GIFT and has entered into the possession of the Schedule mentioned property. [cite: 14]</li>
          </ol>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> ALL THAT THE Open Plot bearing No.<strong>____</strong>, in Sy.No.<strong>_____</strong>, admeasuring an area of <strong>_____</strong> Sq.Yards or equivalent to <strong>________</strong> Sq.meters, Situated at <strong>________________________________________</strong>. [cite: 15]</p>
          
          <p><strong>BOUNDRIES AS FOLLOWS:</strong> NORTH:<strong>________</strong>, SOUTH:<strong>________</strong>, EAST:<strong>________</strong>, WEST:<strong>________</strong>. [cite: 16]</p>

          <p style={{ border: '1px solid black', padding: '10px', marginTop: '20px' }}>
            <strong>MARKET VALUE STATEMENT:</strong> Area in Sq.Yds: <strong>____</strong>, Value per Sq. Yard: <strong>____</strong>, Total Value: <strong>____</strong>. 
          </p>
        </div>

        <button onClick={() => router.push('/gift-plot-form')} style={proceedBtnStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}