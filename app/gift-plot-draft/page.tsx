"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE: Defines every data point from the form to prevent TypeScript errors
interface GiftData {
  execDay?: string; execMonth?: string; execYear?: string;
  donorName?: string; donorRelation?: string; donorFather?: string; donorAge?: string; donorOcc?: string; donorAddress?: string; donorAadhar?: string;
  doneeName?: string; doneeRelation?: string; doneeFather?: string; doneeAge?: string; doneeOcc?: string; doneeAddress?: string; doneeAadhar?: string;
  relationship?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  docNo?: string; docYear?: string; sroOffice?: string;
  north?: string; south?: string; east?: string; west?: string;
  valPerSqYd?: string; totalValue?: string;
}

export default function GiftPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<GiftData | null>(null);

  useEffect(() => {
    // Retrieves 100% of the data entered in your gift-plot-form 
    const saved = localStorage.getItem('giftPlotData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Gift Deed Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Styling */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      {/* Navigation Controls */}
      <div style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>GIFT DEED</h1>
        
        <div style={legalBody}>
          <p>
            THIS DEED of GIFT is made and executed on this <strong>{data.execDay}</strong> day of <strong>{data.execMonth}</strong>, <strong>{data.execYear}</strong>, by and between:-
          </p>
          
          <p>
            <strong>{data.donorName}</strong> {data.donorRelation} <strong>{data.donorFather}</strong>, 
            AGED <strong>{data.donorAge}</strong> YEARS, OCCUPATION: <strong>{data.donorOcc}</strong>, 
            R/O H.NO.<strong>{data.donorAddress}</strong>. AADHAR NO.<strong>{data.donorAadhar}</strong>. 
            (Hereinafter called the DONOR) of the first party. [cite: 1, 2]
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '20px 0' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.doneeName}</strong> {data.doneeRelation} <strong>{data.doneeFather}</strong>, 
            AGED <strong>{data.doneeAge}</strong> YEARS, OCCUPATION: <strong>{data.doneeOcc}</strong>, 
            R/O H.NO.<strong>{data.doneeAddress}</strong>. AADHAR NO.<strong>{data.doneeAadhar}</strong>. 
            (Hereinafter called the DONEE) of the Second part. [cite: 3, 4]
          </p>
          
          <p>
            <strong>WHEREAS</strong> the DONOR are the absolute Owner of the Open Plot bearing No.<strong>{data.plotNo}</strong>, 
            in Sy.No.<strong>{data.surveyNo}</strong>, admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to 
            <strong> {data.areaSqMtrs}</strong> Sq.meters, Situated at <strong>{data.situation}</strong>. [cite: 5]
          </p>
          
          <p>
            and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No.<strong>{data.docNo}</strong>/<strong>{data.docYear}</strong>, 
            at S.R.O.<strong>{data.sroOffice}</strong>, and since then the DONOR is in the possession and absolute enjoyment thereof. [cite: 6]
          </p>
          
          <p>
            <strong>AND Whereas</strong> the DONEE is DONOR'S <strong>{data.relationship}</strong>. 
            The DONOR have got great natural love and affection for the said DONEE and the Donor desirous of making a Deed of gift in favour of Donee. [cite: 7]
          </p>
          
          <p style={{ fontWeight: 'bold', marginTop: '20px' }}>NOW THIS DEED OF GIFT WITNESSETH AS FOLLOWS: [cite: 8]</p>
          <ol style={{ paddingLeft: '20px' }}>
            <li>That is consideration of natural love and affection for the said DONEE the DONOR conveys unto the DONEE, the schedule mentioned property absolutely forever. [cite: 8]</li>
            <li>That the DONOR further conveys and assigns unto the DONEE the schedule mentioned property with all rights, Title, Interest, Privileges, appurtenances, easements, ways and all other rights whatsoever there to have and to hold the same absolutely forever. [cite: 9]</li>
            <li>That the DONOR have delivered physical possession of the schedule mentioned property to the DONEE. [cite: 10]</li>
            <li>That the DONOR hereby declares that the schedule mentioned property is free from all encumbrances, charges, liens and equities etc. [cite: 11]</li>
            <li>That the DONEE shall has full power to sell, Mortgage, charge lease or otherwise dispose all are any part of the property.</li>
            <li>That the DONEE shall has a right to get the property mutated in the municipal/ Revenue records by virtue of this GIFT of Deed.</li>
            <li>That the DONEE has accepted this Deed of GIFT and has entered into the possession of the Schedule mentioned property.</li>
          </ol>

          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '30px' }}>SCHEDULE OF THE PROPERTY:</p>
          <p>
            ALL THAT THE Open Plot bearing No.<strong>{data.plotNo}</strong>, in Sy.No.<strong>{data.surveyNo}</strong>, 
            admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, 
            Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH: <strong>{data.north}</strong>, <br />
            SOUTH: <strong>{data.south}</strong>, <br />
            EAST: <strong>{data.east}</strong>, <br />
            WEST: <strong>{data.west}</strong>.
          </p>

          <p style={{ border: '1px solid black', padding: '15px', marginTop: '30px', backgroundColor: '#f9fafb' }}>
            <strong>MARKET VALUE STATEMENT:</strong><br />
            Area in Sq.Yds: <strong>{data.areaSqYds}</strong>, 
            Value per Sq. Yard: <strong>{data.valPerSqYd}</strong>, 
            Total Value: <strong>{data.totalValue}</strong>.
          </p>

          <div style={signatureSection}>
            <div style={{ flex: 1 }}>
              <p><strong>WITNESSES:</strong></p>
              <p style={{ marginTop: '25px' }}>1. ____________________</p>
              <p style={{ marginTop: '25px' }}>2. ____________________</p>
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <p style={{ marginBottom: '60px' }}><strong>DONOR</strong></p>
              <p><strong>DONEE</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', fontFamily: "'Times New Roman', serif", boxShadow: '0 10px 40px rgba(0,0,0,0.1)', color: '#000' };
const headerStyle = { textAlign: 'center' as const, fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '40px' };
const legalBody = { lineHeight: '1.8', textAlign: 'justify' as const, fontSize: '15px' };
const navWrapper = { maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const signatureSection = { marginTop: '60px', display: 'flex', justifyContent: 'space-between' };