"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// INTERFACE TO FIX ALL 33 IDE ERRORS
interface GiftDeedData {
  day: string; month: string; year: string; place: string;
  donorName: string; donorRelation: string; donorFather: string;
  donorAge: string; donorOcc: string; donorAadhar: string; donorAddress: string;
  doneeName: string; doneeRelation: string; doneeFather: string;
  doneeAge: string; doneeOcc: string; doneeAadhar: string; doneeAddress: string;
  relationship: string; houseNo: string; consistingOf: string; 
  areaSqYds: string; areaSqMtrs: string; roofSft: string; 
  situation: string; saleDeedNo: string; regYear: string; 
  sroOffice: string; marketValue: string;
  north: string; south: string; east: string; west: string;
}

export default function GiftDeedHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<GiftDeedData | null>(null);

  useEffect(() => {
    // LOADS THE DATA SAVED FROM YOUR FORM
    const savedData = localStorage.getItem('giftDeedData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* RAW BACKGROUND IMAGE LAYER */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>

      <div style={{ maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Final PDF</button>
      </div>

      {/* COMPLETE FILLED SHEET - ZERO BLANKS */}
      <div style={documentSheetStyle}>
        <h1 style={headerStyle}>GIFT DEED (HOUSE PROPERTY)</h1>
        
        <div style={legalBodyStyle}>
          <p>
            THIS GIFT DEED is made and executed on this <strong>{data.day}</strong> day of 
            <strong> {data.month}</strong>, <strong>{data.year}</strong>, 
            at <strong>{data.place}</strong>, BY AND BETWEEN:-
          </p>
          
          <p>
            <strong>{data.donorName}</strong> {data.donorRelation} <strong>{data.donorFather}</strong>, 
            AGED ABOUT <strong>{data.donorAge}</strong> YEARS, OCCUPATION: <strong>{data.donorOcc}</strong>, 
            R/O <strong>{data.donorAddress}</strong>. AADHAR NO. <strong>{data.donorAadhar}</strong>. 
            (Hereinafter called the <strong>DONOR</strong>) of the one part.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.doneeName}</strong> {data.doneeRelation} <strong>{data.doneeFather}</strong>, 
            AGED ABOUT <strong>{data.doneeAge}</strong> YEARS, OCCUPATION: <strong>{data.doneeOcc}</strong>, 
            R/O <strong>{data.doneeAddress}</strong>. AADHAR NO. <strong>{data.doneeAadhar}</strong>. 
            (Hereinafter called the <strong>DONEE</strong>) of the other part.
          </p>

          <p>
            <strong>WHEREAS</strong> the DONOR is the absolute Owner and in possession of the House Bearing No. 
            <strong> {data.houseNo}</strong>, Consisting of <strong>{data.consistingOf}</strong>, 
            in all admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards., or equivalent to 
            <strong> {data.areaSqMtrs}</strong> Sq.Meters., With R.C.C. Roof area <strong>{data.roofSft}</strong> Sft., 
            Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No. 
            <strong> {data.saleDeedNo}</strong>/<strong>{data.regYear}</strong>, 
            Regd. at S.R.O. <strong>{data.sroOffice}</strong>.
          </p>
          
          <p>
            <strong>WHEREAS</strong> the DONOR and DONEE are related to each other as 
            <strong> {data.relationship}</strong>, and out of <strong>natural love and affection</strong> which the DONOR bears towards the DONEE, the DONOR has out of his own free will and pleasure decided to gift the schedule mentioned property to the DONEE.
          </p>
          
          <p><strong>NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:</strong></p>
          <ol>
            <li>That the DONOR hereby gifts, transfers and conveys the schedule mentioned property to the DONEE to hold and enjoy the same forever.</li>
            <li>The DONEE has accepted the gift and taken physical possession of the property this day.</li>
            <li>The DONOR assures the property is free from all encumbrances, charges, or court litigations.</li>
            <li>The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.</li>
            <li>The DONOR shall execute any further documents required for the effective mutation of the property.</li>
            <li>The DONOR has handed over all original link documents and title deeds to the DONEE.</li>
          </ol>

          <p><strong>ANNEXURE 1-A (DESCRIPTION OF PROPERTY):</strong> All that the House Bearing No. <strong>{data.houseNo}</strong>, 
          Consisting of <strong>{data.consistingOf}</strong>, With R.C.C. Roof area <strong>{data.roofSft}</strong> Sft., 
          situated at <strong>{data.situation}</strong>. The Market Value of the property for the purpose of Stamp Duty is 
          <strong> Rs. {data.marketValue}/-</strong>.</p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong> NORTH: <strong>{data.north}</strong>, SOUTH: <strong>{data.south}</strong>, 
            EAST: <strong>{data.east}</strong>, WEST: <strong>{data.west}</strong>.
          </p>
        </div>

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONEE</strong></p></div>
        </div>
      </div>
    </div>
  );
}

const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, fontSize: '22px', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '40px' };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '15px' };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };