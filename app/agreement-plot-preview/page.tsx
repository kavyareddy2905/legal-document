"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function AgreementPlotPreview() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/plot-details')} style={{ marginBottom: '20px', padding: '10px 15px', cursor: 'pointer', border: '1px solid #cbd5e1' }}>← Back to Selection</button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '30px' }}>AGREEMENT OF SALE</h1>
        
        <div style={{ lineHeight: '2.0', color: '#1e293b', textAlign: 'justify', fontSize: '15px' }}>
          <p>This Agreement of Sale is made and Executed on this the **____** day of **____________**, **_________**, By and Between:- [cite: 108]</p>
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter called as VENDOR) [cite: 108-109].</p>
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>A N D</p>
          <p><strong>Mr/Mrs ______________________</strong> S/O or D/O or W/O <strong>_______________________</strong>, AGED <strong>___</strong> YEARS, OCCUPATION: <strong>________________</strong>, R/O H.NO.<strong>__________________________</strong>. AADHAR NO.<strong>__________________</strong>. (Hereinafter called as VENDEE) [cite: 110-111].</p>
          
          <p><strong>WHEREAS</strong> the VENDOR is the absolute Owner of the Open Plot bearing No.<strong>____</strong>, in Sy.No.<strong>____</strong>, admeasuring an area of <strong>_____</strong> Sq.Yards or equivalent to <strong>________</strong> Sq.meters, Situated at <strong>________________________________________</strong> [cite: 111-112].</p>
          <p>Vide Regd. Sale deed Doct.No.<strong>_________/__________</strong>, at S.R.O.<strong>_________</strong>[cite: 113].</p>

          <p><strong>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:</strong> [cite: 115]</p>
          <ol>
            <li>That in pursuance of the said agreement the VENDEE has paid the Total amount of Rs.<strong>________/-</strong> On:<strong>_____________</strong>[cite: 115].</li>
            <li>The Balance amount of Rs.<strong>_______/-</strong> will be paid Within (<strong>____</strong>) <strong>________</strong> and gets registration as per physical measurement[cite: 117].</li>
            <li>That the VENDOR has agreed to hand over all the previous documents, receipts etc., in original at the time registration[cite: 118].</li>
            <li>That the VENDOR hereby agreed to hand over the vacant, peaceful and physical possession at the time of registration[cite: 119].</li>
            <li>That the VENDOR further agree to pay all the taxes, i.e., property tax etc., and Bank loans have to be cleared before registration[cite: 120].</li>
            <li>That the VENDOR further agree to sign all papers necessary for effective mutation and transfer[cite: 121].</li>
            <li>That the VENDOR shall be bound to indemnify and keep harmless the VENDEE against any loss, damages or claim[cite: 123].</li>
          </ol>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> ALL THAT THE Open Plot bearing No.<strong>____</strong>, in Sy.No.<strong>_____</strong>, admeasuring an area of <strong>_____</strong> Sq.Yards or equivalent to <strong>________</strong> Sq.meters[cite: 125].</p>
          <p><strong>BOUNDARIES AS FOLLOWS:</strong> NORTH: <strong>________</strong>, SOUTH: <strong>________</strong>, EAST: <strong>________</strong>, WEST: <strong>________</strong>[cite: 126].</p>

          <p style={{ marginTop: '30px', fontWeight: 'bold' }}>RECEIPT</p>
          <p>I, <strong>______________________</strong> Received an amount of Rs.<strong>__________/-</strong> (Rupees <strong>___________________________________</strong> Only), advance amount towards the sale Consideration of Open Plot bearing No.<strong>____</strong>, FROM: <strong>______________________</strong> On this the <strong>____</strong> day of <strong>___________</strong>, <strong>_______</strong> .</p>
        </div>

        <button onClick={() => router.push('/agreement-plot-form')} style={{ width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' }}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}