"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE: This clears all TypeScript errors by defining the data structure
interface RevocationData {
  execDay?: string; execMonth?: string;
  p1Name?: string; p1Father?: string; p1Relation?: string; p1Age?: string; p1Occ?: string; p1Address?: string; p1Aadhar?: string;
  p2Name?: string; p2Father?: string; p2Relation?: string; p2Age?: string; p2Occ?: string; p2Address?: string; p2Aadhar?: string;
  pdDay?: string; pdMonth?: string; pdYear?: string; pdDocNo?: string; pdYearReg?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  north?: string; south?: string; east?: string; west?: string;
}

export default function CancellationPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<RevocationData | null>(null);

  useEffect(() => {
    // Retrieves 100% of the data entered in your form page
    const saved = localStorage.getItem('cancellationPlotData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Revocation Draft...</div>;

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
        <h1 style={headerStyle}>DEED OF REVOCATION</h1>
        
        <div style={legalBody}>
          <p>
            This deed of REVOCATION is made and executed this <strong>{data.execDay}</strong> day of <strong>{data.execMonth}</strong>, 2025, By and between:-
          </p>
          
          <p>
            <strong>{data.p1Name}</strong> {data.p1Relation} <strong>{data.p1Father}</strong>, 
            AGED <strong>{data.p1Age}</strong> YEARS, OCCUPATION: <strong>{data.p1Occ}</strong>, 
            R/O H.NO.<strong>{data.p1Address}</strong>. AADHAR NO.<strong>{data.p1Aadhar}</strong>. 
            (Hereinafter Called the First Party) of The First Part.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '20px 0' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.p2Name}</strong> {data.p2Relation} <strong>{data.p2Father}</strong>, 
            AGED <strong>{data.p2Age}</strong> YEARS, OCCUPATION: <strong>{data.p2Occ}</strong>, 
            R/O H.NO.<strong>{data.p2Address}</strong>. AADHAR NO.<strong>{data.p2Aadhar}</strong>. 
            (Hereinafter Called the Second Party) of the Second Part.
          </p>
          
          <p>
            <strong>WHEREAS</strong> by a deed of sale dated <strong>{data.pdDay}</strong> day of <strong>{data.pdMonth}</strong>, <strong>{data.pdYear}</strong> executed between the same parties which was registered Doct.No.<strong>{data.pdDocNo}/{data.pdYearReg}</strong> at S.R.O.Bhongir, (hereinafter called the Principal Deed).
          </p>
          
          <p>
            <strong>WHEREAS THE VENDEE DID NOT ACTUALLY PAY THE CONSIDERATION AMOUNT</strong> the FIRST PARTY despite repeated request to pay the consideration and the VENDEE did not comply the request of the FIRST PARTY, hence as a lost resort the FIRST PARTY hereby decided to cancel the Doct.No.<strong>{data.pdDocNo}/{data.pdYearReg}</strong>, forthwith and the possession of the said property was not given to the VENDEE.
          </p>
          
          <p>
            <strong>WHEREAS</strong> the property stands on the name of the FIRST PARTY in the Municipal records and it has been paying the taxes ever since. The original document as today in the custody of FIRST PARTY Only.
          </p>
          
          <p>
            <strong>WHEREAS</strong> Under the above mentioned circumstances it is found necessary to cancel the Principal deed since VENDEE did not comply with the provisions of Indian contract Act.
          </p>
          
          <p style={{ fontWeight: 'bold', marginTop: '20px' }}>NOW THEREFORE THIS DEED OF REVOCATION WITNESSES AS FOLLOWS:</p>
          
          <p>
            The FIRST PARTY hereby cancel and null and Void the Principal deed which is hereby declared as null and void and of no effect. The FIRST PARTY has not received any consideration for the registration of this deed of REVOCATION.
          </p>
          
          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '30px' }}>SCHEDULE OF THE PROPERTY</p>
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
          
          <p style={{ marginTop: '40px' }}>
            In witness the FIRST PARTY AND SECOND PARTY has signed this deed of REVOCATION on the date first above mentioned in the presence of the following witnesses.
          </p>
          
          <div style={signatureSection}>
            <div style={{ flex: 1 }}>
              <p><strong>WITNESSES:</strong></p>
              <p style={{ marginTop: '25px' }}>1. ____________________</p>
              <p style={{ marginTop: '25px' }}>2. ____________________</p>
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <p style={{ marginBottom: '60px' }}><strong>FIRST PARTY</strong></p>
              <p><strong>SECOND PARTY</strong></p>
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