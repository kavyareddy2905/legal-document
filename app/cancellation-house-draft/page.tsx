"use client";
import React, { useEffect, useState } from 'react';

// INTERFACE: FIXES THE 33 TYPESCRIPT ERRORS
interface SPAData {
  pName: string; pRelType: string; pRelName: string; pAge: string; pOcc: string; pAdd: string; pAadhar: string; pCurrentAdd: string;
  aName: string; aRelType: string; aRelName: string; aAge: string; aOcc: string; aAdd: string; aAadhar: string;
  hNo: string; consistOf: string; areaSqYds: string; areaSqMtrs: string; roofArea: string; situatedAt: string;
  prevDocNo: string; prevYear: string; sroOffice: string;
  tName: string; tRelType: string; tRelName: string; tAge: string; tOcc: string; tAdd: string; tAadhar: string;
}

export default function SPAHouseDraft() {
  const [data, setData] = useState<SPAData | null>(null);

  useEffect(() => {
    // Retrieval key matches saving key
    const saved = localStorage.getItem('spaHouseFinalData');
    if (saved) setData(JSON.parse(saved));
  }, []);

  if (!data) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h2>Loading Final Document...</h2></div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>
      <div style={docSheetStyle}>
        <h1 style={headerStyle}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={legalBodyStyle}>
          <p>Know all men by these presents that I, Mr/Mrs <strong>{data.pName}</strong> {data.pRelType} <strong>{data.pRelName}</strong>, AGED <strong>{data.pAge}</strong> YEARS, OCCUPATION: <strong>{data.pOcc}</strong>, R/O H.NO. <strong>{data.pAdd}</strong>. AADHAR NO. <strong>{data.pAadhar}</strong>. PRESENTLY RESIDING AT <strong>{data.pCurrentAdd}</strong>.</p>
          
          <p>Do hereby nominate, constitute and appoint: Mr/Mrs <strong>{data.aName}</strong> {data.aRelType} <strong>{data.aRelName}</strong>, AGED <strong>{data.aAge}</strong> YEARS, OCCUPATION: <strong>{data.aOcc}</strong>, R/O H.NO. <strong>{data.aAdd}</strong>. AADHAR NO. <strong>{data.aAadhar}</strong>.</p>
          
          <p>As my true and lawful attorney on my name and on my behalf to do the following acts. <strong>Contd..2-2</strong></p>
          
          <p><strong>WHEREAS</strong> the Executant i.e., the Principal is the absolute Owner of the House Bearing No. <strong>{data.hNo}</strong>, Consisting of <strong>{data.consistOf}</strong>, in all admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards., or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.Meters., With R.C.C. Roof area <strong>{data.roofArea}</strong> Sft., Situated at <strong>{data.situatedAt}</strong>.</p>
          
          <p>Vide Regd. Sale Deed Doct.No. <strong>{data.prevDocNo}</strong>/<strong>{data.prevYear}</strong>, Regd. at S.R.O. <strong>{data.sroOffice}</strong> and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.</p>
          
          <p>Whereas I am staying presently at <strong>{data.pCurrentAdd}</strong> and unable to come to Registration of transactions to the Registrars Office Bhongir.</p>
          
          <p>As such I have appointed the above said attorney to act in my name and on my behalf to admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs <strong>{data.tName}</strong> {data.tRelType} <strong>{data.tRelName}</strong>, AGED <strong>{data.tAge}</strong> YEARS, OCCUPATION: <strong>{data.tOcc}</strong>, R/O H.NO. <strong>{data.tAdd}</strong>. AADHAR NO. <strong>{data.tAadhar}</strong>.</p>
          
          <p>and to present the same for registration before the registering authority and to admit execution of the same on my behalf. <strong>Contd..3-3</strong></p>
        </div>
      </div>
    </div>
  );
}

const docSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, fontSize: '22px', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '40px' };
const legalBodyStyle = { lineHeight: '2.4', textAlign: 'justify' as const, fontSize: '16px', color: '#000' };