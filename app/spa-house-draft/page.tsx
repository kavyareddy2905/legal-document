"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// 1. INTERFACE: Clears the 33 "Property does not exist" errors.
interface SPAHouseData {
  eName?: string; eRelType?: string; eRelName?: string; eAge?: string; eOcc?: string; 
  eAdd?: string; eAadhar?: string; eCurrentAdd?: string;
  aName?: string; aRelType?: string; aRelName?: string; aAge?: string; aOcc?: string; 
  aAdd?: string; aAadhar?: string;
  hNo?: string; consistOf?: string; roofArea?: string; situatedAt?: string; 
  sqYards?: string; sroOffice?: string;
  prevDoc?: string; prevYear?: string;
  tName?: string; tRelType?: string; tRelName?: string; tAge?: string; tOcc?: string; 
  tAdd?: string; tAadhar?: string;
}

export default function SPAHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<SPAHouseData | null>(null);

  useEffect(() => {
    // 2. DATA RETRIEVAL: Pulls data from the form session.
    const savedData = localStorage.getItem('spaHouseData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final SPA Draft...</div>;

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
        <button onClick={() => router.back()} style={navBtnStyle}>← Back to Form</button>
        <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Final Document</button>
      </div>

      {/* 3. THE COMPLETE DOCUMENT: ZERO BLANKS, NO GAPS */}
      <div style={documentSheetStyle}>
        <h1 style={headerStyle}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={legalBodyStyle}>
          <p>
            Know all men by these presents that I, Mr/Mrs <strong>{data.eName || "[NAME NOT FILLED]"}</strong> {data.eRelType || "S/O"} <strong>{data.eRelName || "[RELATION NAME NOT FILLED]"}</strong>, AGED <strong>{data.eAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.eOcc || "[OCCUPATION]"}</strong>, R/O H.NO. <strong>{data.eAdd || "[PERMANENT ADDRESS]"}</strong>, AADHAR NO. <strong>{data.eAadhar || "[AADHAR NUMBER]"}</strong>. PRESENTLY RESIDING AT <strong>{data.eCurrentAdd || "[CURRENT ADDRESS]"}</strong>.
          </p>
          
          <p style={{ marginTop: '20px' }}>
            Do hereby nominate, constitute and appoint: Mr/Mrs <strong>{data.aName || "[ATTORNEY NAME]"}</strong> {data.aRelType || "S/O"} <strong>{data.aRelName || "[ATTORNEY RELATION]"}</strong>, AGED <strong>{data.aAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.aOcc || "[OCCUPATION]"}</strong>, R/O H.NO. <strong>{data.aAdd || "[ATTORNEY ADDRESS]"}</strong>. AADHAR NO. <strong>{data.aAadhar || "[ATTORNEY AADHAR]"}</strong>.
          </p>

          <p style={{ marginTop: '20px' }}>
            As my true and lawful attorney on my name and on my behalf to do the following acts. <strong>Contd..2-2</strong>
          </p>

          <p style={{ marginTop: '20px' }}>
            <strong>WHEREAS</strong> the Executant i.e., the Principal is the absolute Owner of the House Bearing No. <strong>{data.hNo || "[HOUSE NUMBER]"}</strong>, Consisting of <strong>{data.consistOf || "[BUILDING DETAILS]"}</strong>, in all admeasuring an area of <strong>{data.sqYards || "[AREA]"}</strong> Sq.Yards., With R.C.C. Roof area <strong>{data.roofArea || "[ROOF AREA]"}</strong> Sft., Situated at <strong>{data.situatedAt || "[LOCATION]"}</strong>.
          </p>

          <p style={{ marginTop: '20px' }}>
            Vide Regd. Sale Deed Doct.No. <strong>{data.prevDoc || "[DOC NO]"}</strong>/<strong>{data.prevYear || "[YEAR]"}</strong>, Regd. at S.R.O. <strong>{data.sroOffice || "[SRO OFFICE]"}</strong> and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.
          </p>

          <p style={{ marginTop: '20px' }}>
            Whereas I am staying presently at <strong>{data.eCurrentAdd || "[PRESENT LOCATION]"}</strong> and unable to come to Registration of transactions to the Registrars Office <strong>{data.sroOffice || "[OFFICE]"}</strong>.
          </p>

          <p style={{ marginTop: '20px' }}>
            As such I have appointed the above said attorney to act in my name and on my behalf to admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs <strong>{data.tName || "[PARTY NAME]"}</strong> {data.tRelType || "S/O"} <strong>{data.tRelName || "[PARTY RELATION]"}</strong>, AGED <strong>{data.tAge || "[AGE]"}</strong> YEARS, OCCUPATION: <strong>{data.tOcc || "[OCCUPATION]"}</strong>, R/O H.NO. <strong>{data.tAdd || "[PARTY ADDRESS]"}</strong>. AADHAR NO. <strong>{data.tAadhar || "[PARTY AADHAR]"}</strong>.
          </p>

          <p style={{ marginTop: '20px' }}>
            and to present the same for registration before the registering authority and to admit execution of the same on my behalf. <strong>Contd..3-3</strong>
          </p>
        </div>

        {/* 4. SIGNATURES */}
        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>WITNESS</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF PRINCIPAL</strong></p></div>
        </div>
      </div>
    </div>
  );
}

// STYLES FOR AUTHENTIC LOOK
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, fontSize: '22px', fontWeight: 'bold', textDecoration: 'underline', marginBottom: '40px' };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '25px' };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };