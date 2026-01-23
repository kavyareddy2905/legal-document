"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE: Defines every data point from the form to prevent TypeScript errors 
interface PartitionData {
  execDay?: string; execPlace?: string;
  p1Name?: string; p1Father?: string; p1Age?: string; p1Occ?: string; p1Address?: string; p1Aadhar?: string;
  p2Name?: string; p2Father?: string; p2Age?: string; p2Occ?: string; p2Address?: string; p2Aadhar?: string;
  p3Name?: string; p3Father?: string; p3Age?: string; p3Occ?: string; p3Address?: string; p3Aadhar?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  docNo?: string; docYear?: string; sroOffice?: string;
  totalMarketValue?: string; share1Value?: string; share2Value?: string; share3Value?: string; valuePerSqYd?: string;
  aNorth?: string; aSouth?: string; aEast?: string; aWest?: string;
  bNorth?: string; bSouth?: string; bEast?: string; bWest?: string;
  cNorth?: string; cSouth?: string; cEast?: string; cWest?: string;
}

export default function PartitionPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<PartitionData | null>(null);

  useEffect(() => {
    // Retrieves 100% of the data entered in your partition-plot-form
    const saved = localStorage.getItem('partitionPlotData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Partition Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Layer */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      {/* Top Navigation */}
      <div style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>PARTITION DEED</h1>
        
        <div style={legalBody}>
          <p>
            THIS DEED OF PARTITION is made and executed on this the <strong>{data.execDay}</strong> day of OCTOBER, 2025 at <strong>{data.execPlace}</strong> by and between:- [cite: 12]
          </p>
          
          <p>
            <strong>{data.p1Name}</strong> S/O or D/O or W/O <strong>{data.p1Father}</strong>, AGED <strong>{data.p1Age}</strong> YEARS, OCCUPATION: <strong>{data.p1Occ}</strong>, R/O H.NO.<strong>{data.p1Address}</strong>. AADHAR NO.<strong>{data.p1Aadhar}</strong>. (hereinafter called as the FIRST PARTY) of the First Part. [cite: 12, 13]
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>AND</p>
          
          <p>
            <strong>{data.p2Name}</strong> S/O or D/O or W/O <strong>{data.p2Father}</strong>, AGED <strong>{data.p2Age}</strong> YEARS, OCCUPATION: <strong>{data.p2Occ}</strong>, R/O H.NO.<strong>{data.p2Address}</strong>. AADHAR NO.<strong>{data.p2Aadhar}</strong>. {'{Hereinafter called the SECOND PARTY}'} of the Second Part. [cite: 14, 15]
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>AND</p>
          
          <p>
            <strong>{data.p3Name}</strong> S/O or D/O or W/O <strong>{data.p3Father}</strong>, AGED <strong>{data.p3Age}</strong> YEARS, OCCUPATION: <strong>{data.p3Occ}</strong>, R/O H.NO.<strong>{data.p3Address}</strong>. AADHAR NO.<strong>{data.p3Aadhar}</strong>. {'{Hereinafter called the THIRD PARTY}'} of the Third Part. [cite: 16, 17]
          </p>

          <p>The terms FIRST PARTY SECOND PARTY and THIRD PARTY unless the context otherwise provide shall mean and include their heirs and successors. [cite: 18]</p>
          
          <p>
            <strong>AND WHEREAS</strong> the said Parties No.1, 2 and 3 had jointly purchased Open Plot bearing No. <strong>{data.plotNo}</strong>, in Sy.No. <strong>{data.surveyNo}</strong>, admeasuring an extent of <strong>{data.areaSqYds}</strong> Sq.yards., or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.Mtrs., Situated at <strong>{data.situation}</strong>, Vide a Registered Sale Deed Doct.No. <strong>{data.docNo}</strong>/<strong>{data.docYear}</strong>, registered at S.R.O. <strong>{data.sroOffice}</strong> and since then the Parties are in the possession and absolute enjoyment thereof. [cite: 19]
          </p>
          
          <p>
            <strong>Whereas</strong> above said First party and Second Party are the Undivided Share Holders. <strong>And whereas</strong> the above said Parties now partitioned the said Plot mentioned in Schedule A, B and C hereunder. That the Schedule A, B and C Properties Situated at <strong>{data.situation}</strong>. [cite: 20, 21, 22]
          </p>
          
          <p>
            <strong>And whereas</strong> differences and disputes have arisen between above said Parties and the Parties to this deed have mutually settled their disputes and differences and agreed to partition their jointly property into the schedule mentioned partition into the schedule mentioned A, B and C Properties in Three shares and allotted them to the respective parties on the following terms and conditions. [cite: 23]
          </p>

          <p><strong>NOW THIS DEED WITNESSETH AS FOLLOWS:</strong> That in pursuance of the said agreement and the above said parties have made schedule mentioned properties into Three shares and measured them and fixed the boundaries as per the measurements and shares. [cite: 24]</p>

          <p>
            That the Present Market Value of the Properties mentioned in this deed are of the value of Rs. <strong>{data.totalMarketValue}</strong>/- and the each separated 1st share of Rs. <strong>{data.share1Value}</strong>/- and 2nd share of Rs. <strong>{data.share2Value}</strong>/-, value of the separated share is Rs. <strong>{data.share2Value}</strong>/- for the purpose of Stamp duty and Registration. [cite: 25]
          </p>
          
          <p>That the Schedule mentioned A and B Properties are allotted to the First Party and Second Party respectively. That the Properties shall heretofore belong absolutely to the respective parties. [cite: 26, 27]</p>
          
          <p>Hence none of the parties are at liberty to question the partition and also shall not ask for the reopening of the partition at any time. [cite: 29]</p>

          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '30px' }}>SCHEDULES</p>
          <p>
            <strong>A schedule Property belongs to FIRST PARTY ({data.p1Name})</strong><br/>
            All that the Open Plot bearing No. <strong>{data.plotNo}</strong>, in Sy.No. <strong>{data.surveyNo}</strong>, admeasuring an extent of <strong>{data.areaSqYds}</strong> Sq.yards., or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.Mtrs., Situated at <strong>{data.situation}</strong>. [cite: 32]
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH : <strong>{data.aNorth}</strong>, SOUTH : <strong>{data.aSouth}</strong>, EAST : <strong>{data.aEast}</strong>, WEST : <strong>{data.aWest}</strong>. [cite: 33]
          </p>
          
          <p>
            The Market Value of the schedule mentioned property is Rs. <strong>{data.valuePerSqYd}</strong>/- per Sq.yard for area of <strong>{data.areaSqYds}</strong> Sq.Yards., Total Market Value comes to Rs. <strong>{data.share1Value}</strong>/-. [cite: 33]
          </p>

          <p>
            <strong>B schedule Property belongs to SECOND PARTY ({data.p2Name})</strong><br/>
            All that the Open Plot bearing No. <strong>{data.plotNo}</strong>, in Sy.No. <strong>{data.surveyNo}</strong>, admeasuring an extent of <strong>{data.areaSqYds}</strong> Sq.yards., or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.Mtrs., Situated at <strong>{data.situation}</strong>. [cite: 34]
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH : <strong>{data.bNorth}</strong>, SOUTH : <strong>{data.bSouth}</strong>, EAST : <strong>{data.bEast}</strong>, WEST : <strong>{data.bWest}</strong>. [cite: 34]
          </p>

          <p style={{ marginTop: '30px' }}>
            <strong>IN WITNESS WHEREOF</strong> the parties of this PARTITION DEED after having understood the contents of this Partition deed on being read over and explained to them in Telugu and Understood them well and signed this deed on the date, place afore mentioned in the presence of attesting witnesses: [cite: 39]
          </p>

          <div style={signatureSection}>
            <div style={{ flex: 1 }}>
              <p><strong>WITNESSES:</strong></p>
              <p style={{ marginTop: '25px' }}>1. ____________________</p>
              <p style={{ marginTop: '25px' }}>2. ____________________</p>
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <p style={{ marginBottom: '40px' }}><strong>FIRST PARTY ({data.p1Name})</strong> [cite: 40]</p>
              <p style={{ marginBottom: '40px' }}><strong>SECOND PARTY ({data.p2Name})</strong> [cite: 42]</p>
              <p><strong>THIRD PARTY ({data.p3Name})</strong> [cite: 44]</p>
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