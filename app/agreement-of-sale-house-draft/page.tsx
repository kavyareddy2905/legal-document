"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE FIXES THE 33 TYPESCRIPT ERRORS
interface AgreementData {
  day: string; month: string; year: string; place: string;
  vendorName: string; vendorRelation: string; vendorFather: string;
  vendorAge: string; vendorOcc: string; vendorAddress: string;
  vendeeName: string; vendeeRelation: string; vendeeFather: string;
  vendeeAge: string; vendeeOcc: string; vendeeAddress: string;
  houseNo: string; consistingOf: string; areaSqYds: string;
  saleDeedNo: string; regYear: string; sroOffice: string;
  totalPrice: string; priceWords: string; advanceAmount: string;
  advanceDate: string; balanceDays: string;
  north: string; south: string; east: string; west: string;
}

export default function AgreementOfSaleHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<AgreementData | null>(null);

  useEffect(() => {
    // LOADS THE DATA SAVED FROM YOUR FORM
    const savedData = localStorage.getItem('agreementDraft');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* RAW BACKGROUND */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>

      <div style={{ maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Back to Form</button>
        <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#3b82f6' }}>Print Final Document</button>
      </div>

      {/* NO BLANKS ALLOWED: EVERY PIECE OF DATA IS INJECTED DIRECTLY */}
      <div style={documentSheetStyle}>
        <h1 style={headerStyle}>AGREEMENT OF SALE</h1>
        
        <div style={legalBodyStyle}>
          <p>
            THIS AGREEMENT OF SALE is made and executed on this <strong>{data.day || "[DAY]"}</strong> day of 
            <strong> {data.month || "[MONTH]"}</strong>, <strong>{data.year || "[YEAR]"}</strong>, 
            at <strong>{data.place || "[PLACE]"}</strong>, BY AND BETWEEN:-
          </p>
          
          <p>
            <strong>{data.vendorName || "[VENDOR NAME]"}</strong> {data.vendorRelation} <strong>{data.vendorFather || "[FATHER NAME]"}</strong>, 
            AGED <strong>{data.vendorAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.vendorOcc || "[OCCUPATION]"}</strong>, 
            R/O <strong>{data.vendorAddress || "[ADDRESS]"}</strong>. (Hereinafter called the VENDOR) of the first part.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.vendeeName || "[VENDEE NAME]"}</strong> {data.vendeeRelation} <strong>{data.vendeeFather || "[FATHER NAME]"}</strong>, 
            AGED <strong>{data.vendeeAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.vendeeOcc || "[OCCUPATION]"}</strong>, 
            R/O <strong>{data.vendeeAddress || "[ADDRESS]"}</strong>. (Hereinafter called the VENDEE) of the Second part.
          </p>

          <p>
            <strong>WHEREAS (THEORY PART):</strong> The VENDOR is the absolute owner and possessor of House Bearing No. 
            <strong> {data.houseNo || "[HOUSE NO]"}</strong>, Consisting of <strong>{data.consistingOf || "[DETAILS]"}</strong>, 
            in all admeasuring an area of <strong>{data.areaSqYds || "[AREA]"}</strong> Sq.Yards., Situated at 
            <strong> {data.sroOffice || "[LOCATION]"}</strong>. Vide Regd. Sale Deed Doct.No. 
            <strong> {data.saleDeedNo || "[NO]"}</strong>/<strong>{data.regYear || "[YEAR]"}</strong>, 
            Regd. at S.R.O. <strong>{data.sroOffice || "[OFFICE]"}</strong>.
          </p>
          
          <p>
            AND WHEREAS the VENDOR has agreed to sell the property for a total consideration of 
            <strong> Rs. {data.totalPrice || "[TOTAL PRICE]"}/- ({data.priceWords || "[PRICE IN WORDS]"} ONLY)</strong>.
          </p>
          
          <p>
            <strong>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:</strong>
          </p>
          
          <p>
            1. <strong>SALE CONSIDERATION:</strong> The VENDEE has paid the advance amount of 
            <strong> Rs. {data.advanceAmount || "[ADVANCE]"}/-</strong> on <strong>{data.advanceDate || "[DATE]"}</strong>. 
            The balance amount will be paid within <strong>{data.balanceDays || "[DAYS]"}</strong> days.
          </p>
          
          <p>2. <strong>POSSESSION:</strong> The VENDOR agrees to deliver vacant physical possession upon final registration.</p>

          <p>3. <strong>STATUTORY DUES:</strong> All taxes, electricity, and water charges shall be cleared by the VENDOR up to the date of registration.</p>

          <p><strong>SCHEDULE OF THE PROPERTY:</strong> House Bearing No. <strong>{data.houseNo}</strong>, 
          situated at <strong>{data.sroOffice}</strong>.</p>
          
          <p><strong>BOUNDARIES:</strong> NORTH: <strong>{data.north}</strong>, SOUTH: <strong>{data.south}</strong>, 
          EAST: <strong>{data.east}</strong>, WEST: <strong>{data.west}</strong>.</p>
        </div>

        {/* FINAL SIGNATURES */}
        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDEE</strong></p></div>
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