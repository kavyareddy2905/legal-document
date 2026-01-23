"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// INTERFACE: Defines every data point from your form to prevent errors
interface SPAData {
  execName?: string; execRelation?: string; execFather?: string; execAge?: string; execOcc?: string; execAddress?: string; execAadhar?: string; execPresentAddress?: string;
  attName?: string; attRelation?: string; attFather?: string; attAge?: string; attOcc?: string; attAddress?: string; attAadhar?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  saleDeedNo?: string; saleDeedYear?: string; sroOffice?: string;
  north?: string; south?: string; east?: string; west?: string;
  buyerName?: string; buyerRelation?: string; buyerFather?: string; buyerAge?: string; buyerOcc?: string; buyerAddress?: string; buyerAadhar?: string;
  execDay?: string; execMonth?: string; execYear?: string;
}

export default function SPAPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<SPAData | null>(null);

  useEffect(() => {
    // Retrieves 100% of the data entered in your spa-plot-form
    const saved = localStorage.getItem('spaPlotData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final SPA Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Styling */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      {/* Navigation Controls - Hidden during Printing */}
      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Form</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={{ lineHeight: '1.8', textAlign: 'justify', fontSize: '14px' }}>
          <p>THIS DEED OF PARTITION is made and executed on this the **{data.execDay || "____"}** day of **{data.execMonth || "__________"}**, 2025 at **{data.execPlace || "_________"}** by and between:- [cite: 19]</p>
          
          <p>1. **{data.p1Name}** {data.p1RelType} **{data.p1RelName}**, AGED **{data.p1Age}** YEARS, OCCUPATION: **{data.p1Occ}**, R/O **{data.p1Add}**. AADHAR NO.**{data.p1Aadhar}**. (hereinafter called as the **FIRST PARTY**) [cite: 19, 20]</p>
          
          <p>
            Do hereby nominate, constitute and appoint: <strong>{data.attName}</strong> {data.attRelation} <strong>{data.attFather}</strong>, 
            AGED <strong>{data.attAge}</strong> YEARS, OCCUPATION: <strong>{data.attOcc}</strong>, 
            R/O H.NO.<strong>{data.attAddress}</strong>. AADHAR NO.<strong>{data.attAadhar}</strong>.
          </p>
          
          <p>As my true and lawful attorney on my name and on my behalf to do the following acts.</p>
          
          <p>
            <strong>WHEREAS:</strong> the Executant i.e., the Principal is the absolute Owner of the ALL THAT THE Open Plot bearing No.<strong>{data.plotNo}</strong>, 
            in Sy.No.<strong>{data.surveyNo}</strong>, admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, 
            Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            and morefully described in the schedule hereto. Having Purchased the Same Vide a Regd.Sale Deed Doct.No.<strong>{data.saleDeedNo}</strong>/<strong>{data.saleDeedYear}</strong>, 
            Regd.at..S.R.O. <strong>{data.sroOffice}</strong> and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.
          </p>
          
          <p>
            <strong>WHEREAS:</strong> I am staying presently at <strong>{data.execPresentAddress}</strong> and unable to come to Registration of transactions to the Registrars Office Bhongir.
          </p>
          
          <p>
            As such I am unable to go over to the Registration office Bhongir, whenever called for, for admission of any deed or deeds and as such I have appointed the above said attorney to act in my name and on my behalf as follows:-
          </p>
          
          <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>SCHEDULE OF THE PROPERTY:</p>
          <p>
            ALL THAT THE Open Plot bearing No.<strong>{data.plotNo}</strong>, in Sy.No.<strong>{data.surveyNo}</strong>, 
            admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, 
            Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH: <strong>{data.north}</strong>, SOUTH: <strong>{data.south}</strong>, EAST: <strong>{data.east}</strong>, WEST: <strong>{data.west}</strong>.
          </p>
          
          <p>
            To admit execution of Sale Deed which is executed by me or to be executed by <strong>{data.buyerName}</strong> {data.buyerRelation} <strong>{data.buyerFather}</strong>, 
            AGED <strong>{data.buyerAge}</strong> YEARS, OCCUPATION: <strong>{data.buyerOcc}</strong>, 
            R/O H.NO.<strong>{data.buyerAddress}</strong>. AADHAR NO.<strong>{data.buyerAadhar}</strong> and to present the same for registration before the registering authority and to admit execution of the same on my behalf.
          </p>
          
          <p style={{ marginTop: '40px' }}>
            In Witness Whereof I have signed this Power of Attorney on this the <strong>{data.execDay}</strong> day of <strong>{data.execMonth}</strong>, <strong>{data.execYear}</strong>, in the presence of the following witnesses:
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

      <style jsx>{`
        @media print {
          .no-print { display: none; }
          body { background-color: white; }
        }
      `}</style>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', fontFamily: "'Times New Roman', serif", boxShadow: '0 10px 40px rgba(0,0,0,0.1)', color: '#000' };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' };
const legalBody = { lineHeight: '2.0', textAlign: 'justify' as const, fontSize: '15px' };
const navWrapper = { maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const signatureSection = { marginTop: '60px', display: 'flex', justifyContent: 'space-between' };