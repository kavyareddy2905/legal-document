"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function AgreementOfSaleHousePreview() {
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

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>AGREEMENT OF SALE</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>This AGREEMENT OF SALE is made and executed on this ___ day of ____________, ____________, BY AND BETWEEN:- [cite: 97]</p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. [cite: 97]</p>
          
          <p>(Hereinafter called the VENDOR) of the first part [cite: 98] <strong>IN FAVOUR OF</strong></p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. [cite: 98]</p>
          
          <p>(Hereinafter called the VENDEE) of the Second part. [cite: 99] <strong>Contd..2-2</strong></p>
          
          <p>WHEREAS the VENDOR are the absolute Owner of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________ [cite: 99] and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No._________/___________, Regd. [cite: 100] at S.R.O._____________ and since then the VENDOR is in the possession and absolute enjoyment thereof. [cite: 101]</p>
          
          <p>And Whereas the VENDOR has offered to sell the schedule mentioned property to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. ___________/- (Rs. ___________________________________ ONLY) an area of _______ Sq.Yards. [cite: 102, 103]</p>
          
          <p><strong>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:</strong></p>
          
          <p>That in pursuance of the said agreement the VENDEE has paid the advance amount of Rs.______________/- (Rs. _____________________________________ ONLY) Dt:___________, and the receipt of which the VENDOR hereby accept, admit and acknowledge[cite: 103]. And the Balance amount of Rs.____________/- (Rs. _________________________________________ ONLY) will be paid Within (____) Days gets registration as per physical measurement of the property. [cite: 105]</p>
          
          <p>That the VENDOR has agreed to hand over all the previous documents, receipts etc.[cite: 106]. That the VENDOR hereby agreed to hand over the vacant, peaceful and physical possession[cite: 107]. VENDOR further agree to pay all the taxes, levies and Bank loans before registration. [cite: 108] <strong>Contd..3-3</strong></p>

          <p>That the VENDOR further agree to sign and execute all papers documents for effective mutation[cite: 109]. That the VENDOR hereby assure and covenant with the VENDEE that the property is free from all kinds of encumbrances. [cite: 110]</p>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> All that the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________. [cite: 113]</p>
          
          <p><strong>BOUNDARIES AS FOLLOWS:</strong> NORTH:________, SOUTH:________, EAST:________, WEST:________. [cite: 114] <strong>Contd..4-4</strong></p>
          
          <p>IN WITNESS WHERE OF the VENDOR AND THE VENDEE have set their hands... [cite: 114]</p>
        </div>

        <button onClick={() => router.push('/agreement-of-sale-house-form')} style={buttonStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}