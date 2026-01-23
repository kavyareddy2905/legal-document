"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// 1. DATA INTERFACE TO PREVENT TYPESCRIPT ERRORS
interface GiftDeedData {
  day?: string; month?: string; year?: string; place?: string;
  donorName?: string; donorRelation?: string; donorFather?: string;
  donorAge?: string; donorOcc?: string; donorAadhar?: string; donorAddress?: string;
  doneeName?: string; doneeRelation?: string; doneeFather?: string;
  doneeAge?: string; doneeOcc?: string; doneeAadhar?: string; doneeAddress?: string;
  relationship?: string;
  saleDeedNo?: string; regYear?: string; sroOffice?: string;
  houseNo?: string; consistingOf?: string; areaSqYds?: string;
  roofSft?: string; situation?: string; marketValue?: string;
  north?: string; south?: string; east?: string; west?: string;
}

export default function GiftDeedHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<GiftDeedData | null>(null);

  useEffect(() => {
    // 2. RETRIEVE DATA FROM FORM SESSION
    const savedData = localStorage.getItem('giftDeedDraft');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Gift Deed Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      
      {/* RAW BACKGROUND LAYER */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      {/* TOP NAVIGATION */}
      <div style={{ maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Final Gift Deed</button>
      </div>

      {/* 3. COMPLETE FILLED LEGAL SHEET (NO BLANKS) */}
      <div style={documentSheetStyle}>
        <h1 style={headerStyle}>GIFT DEED (HOUSE PROPERTY)</h1>
        
        <div style={legalBodyStyle}>
          <p>
            THIS GIFT DEED is made and executed on this <strong>{data.day || "[DAY]"}</strong> day of 
            <strong> {data.month || "[MONTH]"}</strong>, <strong>{data.year || "[YEAR]"}</strong>, 
            at <strong>{data.place || "[PLACE]"}</strong>, BY AND BETWEEN:-
          </p>
          
          <p>
            <strong>{data.donorName || "[DONOR NAME]"}</strong> {data.donorRelation || "S/O"} <strong>{data.donorFather || "[FATHER NAME]"}</strong>, 
            AGED ABOUT <strong>{data.donorAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.donorOcc || "[OCCUPATION]"}</strong>, 
            R/O <strong>{data.donorAddress || "[ADDRESS]"}</strong>. AADHAR NO. <strong>{data.donorAadhar || "[AADHAR]"}</strong>. 
            (Hereinafter called the DONOR) of the one part.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.doneeName || "[DONEE NAME]"}</strong> {data.doneeRelation || "S/O"} <strong>{data.doneeFather || "[FATHER NAME]"}</strong>, 
            AGED ABOUT <strong>{data.doneeAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.doneeOcc || "[OCCUPATION]"}</strong>, 
            R/O <strong>{data.doneeAddress || "[ADDRESS]"}</strong>. AADHAR NO. <strong>{data.doneeAadhar || "[AADHAR]"}</strong>. 
            (Hereinafter called the DONEE) of the other part.
          </p>

          <p>
            <strong>WHEREAS:</strong> The DONOR is the absolute Owner and in possession of the House Bearing No. 
            <strong> {data.houseNo || "[HOUSE NO]"}</strong>, Consisting of <strong>{data.consistingOf || "[DETAILS]"}</strong>, 
            in all admeasuring an area of <strong>{data.areaSqYds || "[AREA]"}</strong> Sq.Yards., With R.C.C. Roof area 
            <strong> {data.roofSft || "[SFT]"}</strong> Sft., Situated at <strong>{data.situation || "[LOCATION]"}</strong>. 
            Vide Regd. Sale Deed Doct.No. <strong>{data.saleDeedNo || "[NO]"}</strong>/<strong>{data.regYear || "[YEAR]"}</strong>, 
            Regd. at S.R.O. <strong>{data.sroOffice || "[OFFICE]"}</strong>.
          </p>
          
          <p>
            <strong>WHEREAS</strong> the DONOR and DONEE are related to each other as <strong>{data.relationship || "[RELATIONSHIP]"}</strong>, 
            and out of <strong>natural love and affection</strong> which the DONOR bears towards the DONEE, 
            the DONOR has out of his own free will and pleasure decided to gift the schedule mentioned property to the DONEE.
          </p>
          
          <p><strong>NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:</strong></p>
          <ol>
            <li>That the DONOR hereby gifts, transfers and conveys the schedule mentioned property to the DONEE to hold and enjoy the same forever.</li>
            <li>The DONEE has accepted the gift and taken physical possession of the property this day.</li>
            <li>The DONOR assures the property is free from all encumbrances, charges, or court litigations.</li>
            <li>The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.</li>
            <li>The DONEE shall henceforth pay all future taxes and levies to the concerned authorities.</li>
          </ol>

          <p><strong>ANNEXURE 1-A (DESCRIPTION OF PROPERTY):</strong> All that the House Bearing No. <strong>{data.houseNo}</strong>, 
          Consisting of <strong>{data.consistingOf}</strong>, With R.C.C. Roof area <strong>{data.roofSft}</strong> Sft., 
          situated at <strong>{data.situation}</strong>. The Market Value of the property for the purpose of Stamp Duty is 
          <strong> Rs. {data.marketValue || "[VALUE]"}/-</strong>.</p>
          
          <p>
            <strong>BOUNDARIES:</strong> NORTH: <strong>{data.north}</strong>, SOUTH: <strong>{data.south}</strong>, 
            EAST: <strong>{data.east}</strong>, WEST: <strong>{data.west}</strong>.
          </p>
        </div>

        {/* 4. SIGNATURE SECTION */}
        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONEE</strong></p></div>
        </div>
        <p style={{ marginTop: '40px' }}><strong>WITNESSES:</strong><br/>1. _______________________<br/>2. _______________________</p>
      </div>
    </div>
  );
}

// STYLES FOR AUTHENTIC LEGAL LOOK
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, fontSize: '22px', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '40px' };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '15px' };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };