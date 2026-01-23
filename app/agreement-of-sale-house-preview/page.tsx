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
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      
      {/* 1. ACTUAL RAW BACKGROUND IMAGE */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}></div>

      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" }}>
        
        <button onClick={() => router.push('/house-details')} style={{ marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#64748b' }}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>AGREEMENT OF SALE</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>This AGREEMENT OF SALE is made and executed on this ___ day of ____________, ____________, BY AND BETWEEN:-</p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________.</p>
          
          <p>(Hereinafter called the VENDOR) of the first part <strong>IN FAVOUR OF</strong></p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________.</p>
          
          <p>(Hereinafter called the VENDEE) of the Second part. <strong>Contd..2-2</strong></p>
          
          <p><strong>WHEREAS (THEORY PART):</strong> The VENDOR is the absolute owner and possessor of House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________ and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________ and since then the VENDOR is in the possession and absolute enjoyment thereof.</p>
          
          <p>And Whereas the VENDOR has offered to sell the schedule mentioned property to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. ___________/- (Rs. ___________________________________ ONLY) an area of _______ Sq.Yards.</p>
          
          <p><strong>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER (7 CLAUSES):</strong></p>
          
          <p>1. <strong>SALE CONSIDERATION:</strong> That in pursuance of the said agreement the VENDEE has paid the advance amount of Rs.______________/- (Rs. _____________________________________ ONLY) Dt:___________, and the receipt of which the VENDOR hereby accept, admit and acknowledge. And the Balance amount of Rs.____________/- (Rs. _________________________________________ ONLY) will be paid Within (____) Days gets registration as per physical measurement of the property.</p>
          
          <p>2. <strong>DOCUMENTS & POSSESSION:</strong> That the VENDOR has agreed to hand over all the previous documents, receipts etc.. That the VENDOR hereby agreed to hand over the vacant, peaceful and physical possession.</p>

          <p>3. <strong>STATUTORY DUES:</strong> VENDOR further agree to pay all the taxes, levies and Bank loans before registration. <strong>Contd..3-3</strong></p>

          <p>4. <strong>MUTATION:</strong> That the VENDOR further agree to sign and execute all papers documents for effective mutation.</p>

          <p>5. <strong>ENCUMBRANCE:</strong> That the VENDOR hereby assure and covenant with the VENDEE that the property is free from all kinds of encumbrances.</p>

          <p>6. <strong>INDEMNITY:</strong> The VENDOR shall indemnify the VENDEE against any loss arising from defects in title or any third-party claims found thereafter.</p>

          <p>7. <strong>DEFAULT:</strong> If the VENDOR fails to complete the sale, they shall return double the advance; if the VENDEE fails, the advance shall be forfeited.</p>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> All that the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.</p>
          
          <p><strong>BOUNDARIES AS FOLLOWS:</strong> NORTH:________, SOUTH:________, EAST:________, WEST:________. <strong>Contd..4-4</strong></p>
          
          <p><strong>IN WITNESS WHERE OF</strong> the VENDOR AND THE VENDEE have set their hands on this Agreement of Sale in the presence of following witnesses:</p>
        </div>

        {/* 3. SIGNATURE SECTION */}
        <div style={{ marginTop: '80px', borderTop: '1px solid #e2e8f0', paddingTop: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '60px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ borderBottom: '1.5px solid black', width: '200px', marginBottom: '10px' }}></div>
              <p><strong>SIGNATURE OF VENDOR</strong><br/>(The Seller)</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ borderBottom: '1.5px solid black', width: '200px', marginBottom: '10px' }}></div>
              <p><strong>SIGNATURE OF VENDEE</strong><br/>(The Buyer)</p>
            </div>
          </div>

          <div style={{ textAlign: 'left' }}>
            <p><strong>WITNESSES:</strong></p>
            <p>1. _______________________</p>
            <p>2. _______________________</p>
          </div>
        </div>

        <button onClick={() => router.push('/agreement-of-sale-house-form')} style={buttonStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}