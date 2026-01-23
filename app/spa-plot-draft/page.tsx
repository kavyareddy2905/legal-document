"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// UPDATED INTERFACE: Now includes all missing properties to fix VS Code errors
interface SPAData {
  execDay?: string;
  execMonth?: string;
  execYear?: string;
  execPlace?: string; // Fixed: Now exists on type
  p1Name?: string;    // Fixed: Now exists on type
  p1RelType?: string; // Fixed: Now exists on type
  p1RelName?: string; // Fixed: Now exists on type
  p1Age?: string;     // Fixed: Now exists on type
  p1Occ?: string;     // Fixed: Now exists on type
  p1Add?: string;     // Fixed: Now exists on type
  p1Aadhar?: string;  // Fixed: Now exists on type
  attName?: string;
  attRelation?: string;
  attFather?: string;
  attAge?: string;
  attOcc?: string;
  attAddress?: string;
  attAadhar?: string;
  plotNo?: string;
  surveyNo?: string;
  areaSqYds?: string;
  areaSqMtrs?: string;
  situation?: string;
  saleDeedNo?: string;
  saleDeedYear?: string;
  sroOffice?: string;
  execPresentAddress?: string;
  north?: string;
  south?: string;
  east?: string;
  west?: string;
  buyerName?: string;
  buyerRelation?: string;
  buyerFather?: string;
  buyerAge?: string;
  buyerOcc?: string;
  buyerAddress?: string;
  buyerAadhar?: string;
}

export default function SPAPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<SPAData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('spaPlotData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final SPA Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Form</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={{ lineHeight: '2.0', textAlign: 'justify', fontSize: '15px' }}>
          <p>
            Know all men by these presents that I, <strong>{data.p1Name || "________________"}</strong> {data.p1RelType || "S/O"} <strong>{data.p1RelName || "________________"}</strong>, 
            AGED <strong>{data.p1Age || "___"}</strong> YEARS, OCCUPATION: <strong>{data.p1Occ || "________________"}</strong>, 
            R/O <strong>{data.p1Add || "________________"}</strong>. AADHAR NO.<strong>{data.p1Aadhar || "________________"}</strong>. 
            PRESENTLY RESIDING AT <strong>{data.execPresentAddress || "________________"}</strong>.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '20px 0' }}>DO HEREBY NOMINATE, CONSTITUTE AND APPOINT:</p>

          <p>
            <strong>{data.attName || "________________"}</strong> {data.attRelation || "S/O"} <strong>{data.attFather || "________________"}</strong>, 
            AGED <strong>{data.attAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.attOcc || "________________"}</strong>, 
            R/O H.NO.<strong>{data.attAddress || "________________"}</strong>. AADHAR NO.<strong>{data.attAadhar || "________________"}</strong>.
          </p>
          
          <p>As my true and lawful attorney on my name and on my behalf to do the following acts.</p>
          
          <p>
            <strong>WHEREAS:</strong> the Executant i.e., the Principal is the absolute Owner of the ALL THAT THE Open Plot bearing No.<strong>{data.plotNo || "____"}</strong>, 
            in Sy.No.<strong>{data.surveyNo || "____"}</strong>, admeasuring an area of <strong>{data.areaSqYds || "____"}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs || "____"}</strong> Sq.meters, 
            Situated at <strong>{data.situation || "________________"}</strong>.
          </p>
          
          <p>
            And morefully described in the schedule hereto. Having Purchased the Same Vide a Regd.Sale Deed Doct.No.<strong>{data.saleDeedNo || "____"}</strong>/<strong>{data.saleDeedYear || "____"}</strong>, 
            Regd.at..S.R.O. <strong>{data.sroOffice || "_________"}</strong> and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.
          </p>
          
          <p>
            <strong>WHEREAS:</strong> I am staying presently at <strong>{data.execPresentAddress || "________________"}</strong> and unable to come to Registration of transactions to the Registrars Office Bhongir.
          </p>
          
          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '20px' }}>SCHEDULE OF THE PROPERTY:</p>
          <p>
            ALL THAT THE Open Plot bearing No.<strong>{data.plotNo || "____"}</strong>, in Sy.No.<strong>{data.surveyNo || "____"}</strong>, 
            admeasuring an area of <strong>{data.areaSqYds || "____"}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs || "____"}</strong> Sq.meters, 
            Situated at <strong>{data.situation || "________________"}</strong>.
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH: <strong>{data.north || "________"}</strong>, SOUTH: <strong>{data.south || "________"}</strong>, 
            EAST: <strong>{data.east || "________"}</strong>, WEST: <strong>{data.west || "________"}</strong>.
          </p>
          
          <p>
            To admit execution of Sale Deed which is executed by me or to be executed by <strong>{data.buyerName || "________________"}</strong> {data.buyerRelation || "S/O"} <strong>{data.buyerFather || "________________"}</strong>, 
            AGED <strong>{data.buyerAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.buyerOcc || "________________"}</strong>, 
            R/O H.NO.<strong>{data.buyerAddress || "________________"}</strong>. AADHAR NO.<strong>{data.buyerAadhar || "________________"}</strong> and to present the same for registration before the registering authority and to admit execution of the same on my behalf.
          </p>
          
          <p style={{ marginTop: '40px' }}>
            In Witness Whereof I have signed this Power of Attorney on this the <strong>{data.execDay || "____"}</strong> day of <strong>{data.execMonth || "__________"}</strong>, <strong>{data.execYear || "2025"}</strong>, in the presence of the following witnesses:
          </p>

          <div style={signatureSection}>
            <div style={{ flex: 1 }}>
              <p><strong>WITNESSES:</strong></p>
              <p style={{ marginTop: '20px' }}>1. ____________________</p>
              <p style={{ marginTop: '20px' }}>2. ____________________</p>
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <p style={{ marginTop: '40px' }}><strong>EXECUTANT / PRINCIPAL</strong></p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background-color: white !important; padding: 0 !important; }
          div { box-shadow: none !important; margin: 0 !important; }
        }
      `}</style>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', fontFamily: "'Times New Roman', serif", boxShadow: '0 10px 40px rgba(0,0,0,0.1)', color: '#000' };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' };
const navWrapper = { maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const signatureSection = { marginTop: '60px', display: 'flex', justifyContent: 'space-between' };