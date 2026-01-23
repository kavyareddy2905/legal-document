"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE: Defines every data point from your form to prevent errors 
interface DeathSaleData {
  execDay?: string; execMonth?: string; execYear?: string; execPlace?: string;
  vendorName?: string; vendorRelation?: string; vendorFather?: string; vendorAge?: string; vendorOcc?: string; vendorAddress?: string; vendorAadhar?: string;
  vendeeName?: string; vendeeRelation?: string; vendeeFather?: string; vendeeAge?: string; vendeeOcc?: string; vendeeAddress?: string; vendeeAadhar?: string;
  deceasedName?: string; deathState?: string; deathRegNo?: string; deathDate?: string; deathCertIssuer?: string;
  heirCertLetterDate?: string; heirCertIssuer?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  totalConsideration?: string; considerationWords?: string;
  north?: string; south?: string; east?: string; west?: string;
  valPerSqYd?: string; totalMarketValue?: string;
  receiptDate?: string;
}

export default function DeathSaleDeedDraft() {
  const router = useRouter();
  const [data, setData] = useState<DeathSaleData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('deathSaleDeedData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Sale Deed...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Styling */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      {/* Navigation Controls */}
      <div style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Form</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>SALE DEED</h1>
        
        <div style={legalBody}>
          <p>
            THIS SALE DEED is made and executed on this <strong>{data.execDay}</strong> day of <strong>{data.execMonth}</strong>, <strong>{data.execYear}</strong> at <strong>{data.execPlace}</strong> by:- [cite: 34]
          </p>
          
          <p>
            <strong>{data.vendorName}</strong> {data.vendorRelation} <strong>{data.vendorFather}</strong>, AGED <strong>{data.vendorAge}</strong> YEARS, OCCUPATION: <strong>{data.vendorOcc}</strong>, R/O H.NO.<strong>{data.vendorAddress}</strong>. AADHAR NO.<strong>{data.vendorAadhar}</strong>. (Hereinafter called the <strong>VENDOR</strong>) of the first part. [cite: 34, 35]
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '15px 0' }}>IN FAVOUR OF</p>
          
          <p>
            <strong>{data.vendeeName}</strong> {data.vendeeRelation} <strong>{data.vendeeFather}</strong>, AGED <strong>{data.vendeeAge}</strong> YEARS, OCCUPATION: <strong>{data.vendeeOcc}</strong>, R/O H.NO.<strong>{data.vendeeAddress}</strong>. AADHAR NO.<strong>{data.vendeeAadhar}</strong>. (Hereinafter called the <strong>VENDEE</strong>) of the Second part. [cite: 36, 37]
          </p>

          <p style={contdStyle}>Contd.2-2-</p>
          <p>
            The terms the VENDORS and THE VENDEE herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., [cite: 37]
          </p>

          <p>
            <strong>WHEREAS</strong> the VENDOR is the absolute Owner of the Open Plot bearing No.<strong>{data.plotNo}</strong>, in Sy.No.<strong>{data.surveyNo}</strong>, admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, Situated at <strong>{data.situation}</strong>. [cite: 37]
          </p>
          
          <p>
            <strong>WHEREAS</strong> GOVERNMENT OF <strong>{data.deathState}</strong>, has issued a Death Certificate in favour of <strong>{data.deceasedName}</strong>, Vide Registration No.<strong>{data.deathRegNo}</strong>, Dated:<strong>{data.deathDate}</strong>, issued by <strong>{data.deathCertIssuer}</strong>. [cite: 40] Legal Heir Certificate issued in favour of Vendors Vide Letter Bearing Dated:<strong>{data.heirCertLetterDate}</strong>, issued by <strong>{data.heirCertIssuer}</strong>. [cite: 41]
          </p>

          <p>
            <strong>AND WHEREAS</strong> the VENDORS have jointly offered to sell the above said property, free from all encumbrances, for a total consideration of Rs.<strong>{data.totalConsideration}</strong>/- and the VENDEE agreed to purchase the same for the said consideration. [cite: 42]
          </p>
          
          <p>
            <strong>WHEREAS</strong> the VENDORS have already received from the said VENDEE the said consideration of Rs.<strong>{data.totalConsideration}</strong>/- (Rupees <strong>{data.considerationWords}</strong> ONLY) the receipt of which the VENDORS hereby admits and acknowledged. [cite: 43]
          </p>

          <p style={contdStyle}>Contd..3-3-</p>
          <p>
            <strong>NOW THEREFORE</strong> this DEED OF SALE witnesses that in pursuance of the said agreement, and in consideration of the sum of Rs.<strong>{data.totalConsideration}</strong>/- already received by the VENDORS, the said VENDORS as absolute owner does hereby sell transfer and convey the property to the VENDEE. [cite: 44]
          </p>

          <p>The Property is free from all encumbrances, charges, mortgages, or court attachments and it is not subject to any other litigation. [cite: 49]</p>

          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '20px' }}>SCHEDULE OF THE PROPERTY</p>
          <p>
            All that the Open Plot bearing No.<strong>{data.plotNo}</strong>, in Sy.No.<strong>{data.surveyNo}</strong>, admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, Situated at <strong>{data.situation}</strong>. [cite: 56]
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH : <strong>{data.north}</strong>, SOUTH : <strong>{data.south}</strong>, EAST : <strong>{data.east}</strong>, WEST : <strong>{data.west}</strong>. [cite: 57]
          </p>

          <p style={contdStyle}>Contd..4-4-</p>
          <p style={{ fontWeight: 'bold' }}>STATEMENT REGARDING THE MARKET VALUE OF SCHEDULE PROPERTY</p>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={tdStyle}>Area in Sq.Yds</th>
                <th style={tdStyle}>Value per Sq. Yard</th>
                <th style={tdStyle}>Total Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}><strong>{data.areaSqYds}</strong></td>
                <td style={tdStyle}><strong>{data.valPerSqYd}</strong></td>
                <td style={tdStyle}><strong>{data.totalMarketValue}</strong></td>
              </tr>
            </tbody>
          </table>

          <div style={signatureSection}>
            <div style={{ flex: 1 }}>
              <p><strong>WITNESSES:</strong></p>
              <p style={{ marginTop: '20px' }}>1. ____________________</p>
              <p style={{ marginTop: '20px' }}>2. ____________________</p>
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <p style={{ marginBottom: '50px' }}><strong>(SIGNATURE OF THE VENDOR)</strong></p>
              <p><strong>(SIGNATURE OF THE VENDEE)</strong></p>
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
const contdStyle = { fontStyle: 'italic', fontSize: '13px', margin: '15px 0' };
const tableStyle = { width: '100%', border: '1px solid black', borderCollapse: 'collapse' as const, textAlign: 'center' as const, marginTop: '10px' };
const tdStyle = { border: '1px solid black', padding: '10px' };
const signatureSection = { marginTop: '50px', display: 'flex', justifyContent: 'space-between' };