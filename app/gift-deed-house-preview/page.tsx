"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function GiftDeedHousePreview() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        <button onClick={() => router.push('/house-details')} style={backBtnStyle}>
          ← Back to Selection
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>GIFT DEED (HOUSE PROPERTY)</h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px' }}>
          <p>THIS GIFT DEED is made and executed on this ___ day of ____________, ____________, BY AND BETWEEN:-</p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter called the DONOR) of the one part.</p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p>___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter called the DONEE) of the other part.</p>
          
          <p><strong>WHEREAS</strong> the DONOR is the absolute Owner and in possession of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.</p>
          
          <p>and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________.</p>
          
          <p><strong>WHEREAS</strong> the DONOR and DONEE are related to each other as ____________________, and out of <strong>natural love and affection</strong> which the DONOR bears towards the DONEE, the DONOR has out of his own free will and pleasure decided to gift the schedule mentioned property to the DONEE.</p>
          
          <p><strong>NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:</strong></p>
          <ol>
            <li>That the DONOR hereby gifts, transfers and conveys the schedule mentioned property to the DONEE to hold and enjoy the same forever.</li>
            <li>The DONEE has accepted the gift and taken physical possession of the property this day.</li>
            <li>The DONOR assures the property is free from all encumbrances, charges, or court litigations.</li>
            <li>The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.</li>
            <li>The DONOR shall execute any further documents required for the effective mutation of the property.</li>
            <li>The DONEE shall henceforth pay all future taxes and levies to the concerned authorities.</li>
            <li>The DONOR has handed over all original link documents and title deeds to the DONEE.</li>
          </ol>

          <p><strong>ANNEXURE 1-A (DESCRIPTION OF PROPERTY):</strong> All that the House Bearing No.____________, Consisting of _________________________________, With R.C.C.Roof area ______ Sft., situated at ____________________________________. The Market Value of the property for the purpose of Stamp Duty is Rs.___________/-.</p>
          
          <p><strong>BOUNDARIES AS FOLLOWS:</strong> NORTH:________, SOUTH:________, EAST:________, WEST:________.</p>
          
          <p><strong>WITNESSES:</strong> 1.________________ 2.________________. SIGNATURE OF THE DONOR.</p>
        </div>

        <button onClick={() => router.push('/gift-deed-house-form')} style={proceedBtnStyle}>
          Proceed to Fill All Blanks →
        </button>
      </div>
    </div>
  );
}

const backBtnStyle = { marginBottom: '20px', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' };
const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };