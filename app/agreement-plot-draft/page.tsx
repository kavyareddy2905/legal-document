"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// THE INTERFACE: Defines data structure to prevent TypeScript errors 
interface AgreementData {
  execDay?: string; execMonth?: string; execYear?: string;
  vName?: string; vFather?: string; vAge?: string; vOcc?: string; vAddress?: string; vAadhar?: string;
  veName?: string; veFather?: string; veAge?: string; veOcc?: string; veAddress?: string; veAadhar?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  linkDocNo?: string; linkDocYear?: string; sroOffice?: string;
  totalConsideration?: string; totalConsiderationWords?: string; ratePerYard?: string;
  advanceAmount?: string; advanceAmountWords?: string; advanceDate?: string;
  balanceAmount?: string; balanceAmountWords?: string; balanceTimeLimit?: string;
  north?: string; south?: string; east?: string; west?: string;
}

export default function AgreementPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<AgreementData | null>(null);

  useEffect(() => {
    // Retrieves 100% of data entered in the form 
    const saved = localStorage.getItem('agreementPlotData');
    if (saved) setData(JSON.parse(saved));
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Layer */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      {/* Navigation Controls */}
      <div style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>AGREEMENT OF SALE</h1>
        
        <div style={legalBody}>
          <p>
            This Agreement of Sale is made and Executed on this the <strong>{data.execDay}</strong> day of <strong>{data.execMonth}</strong>, <strong>{data.execYear}</strong>, By and Between:-
          </p>
          
          <p>
            <strong>{data.vName}</strong> S/O or D/O or W/O <strong>{data.vFather}</strong>, AGED <strong>{data.vAge}</strong> YEARS, OCCUPATION: <strong>{data.vOcc}</strong>, R/O H.NO.<strong>{data.vAddress}</strong>. AADHAR NO.<strong>{data.vAadhar}</strong>. (Hereinafter called as VENDOR) of the One Part.
          </p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>A N D</p>
          
          <p>
            <strong>{data.veName}</strong> S/O or D/O or W/O <strong>{data.veFather}</strong>, AGED <strong>{data.veAge}</strong> YEARS, OCCUPATION: <strong>{data.veOcc}</strong>, R/O H.NO.<strong>{data.veAddress}</strong>. AADHAR NO.<strong>{data.veAadhar}</strong>. (Hereinafter called as VENDEE) of the Other Part.
          </p>
          
          <p style={{ textAlign: 'right', fontWeight: 'bold' }}>Contd..2-2-</p>
          
          <p>
            <strong>WHEREAS</strong> the VENDOR is the absolute Owner of the Open Plot bearing No. <strong>{data.plotNo}</strong>, in Sy.No. <strong>{data.surveyNo}</strong>, admeasuring an area of <strong>{data.areaSqYds}</strong> Sq.Yards or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.meters, Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No. <strong>{data.linkDocNo}</strong>/<strong>{data.linkDocYear}</strong>, at S.R.O. <strong>{data.sroOffice}</strong> and since then the Vendor is in the possession and absolute enjoyment thereof.
          </p>
          
          <p>
            <strong>And Whereas</strong> the VENDOR has offered to sell from the schedule motioned property, to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. <strong>{data.totalConsideration}</strong>/- (Rs. <strong>{data.totalConsiderationWords}</strong> ONLY) an area of <strong>{data.areaSqYds}</strong> Sq.Yards., @ Rs. <strong>{data.ratePerYard}</strong>/- Per Yard.,
          </p>
          
          <p style={{ fontWeight: 'bold', textDecoration: 'underline' }}>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:</p>
          
          <p>
            That in pursuance of the said agreement the VENDEE has paid the Total amount of Rs. <strong>{data.advanceAmount}</strong>/- (Rs. <strong>{data.advanceAmountWords}</strong> ONLY) On: <strong>{data.advanceDate}</strong>.
          </p>
          
          <p>
            and the receipt of which the VENDOR hereby accept, admit and acknowledge and the VENDOR hereby agree to sell convey and transfer the schedule mentioned property in peaceful manner in favour of VENDEE...
          </p>

          <p>
            That the Balance amount of Rs. <strong>{data.balanceAmount}</strong>/- (Rs. <strong>{data.balanceAmountWords}</strong> ONLY) will be paid Within (_____) <strong>{data.balanceTimeLimit}</strong> and gets registration as per physical measurement of the property.
          </p>

          <p style={{ fontWeight: 'bold', textDecoration: 'underline', marginTop: '30px' }}>SCHEDULE OF THE PROPERTY</p>
          <p>
            ALL THAT THE Open Plot bearing No. <strong>{data.plotNo}</strong>, in Sy.No. <strong>{data.surveyNo}</strong>, admeasuring an extent of <strong>{data.areaSqYds}</strong> Sq.yards., or equivalent to <strong>{data.areaSqMtrs}</strong> Sq.Mtrs., Situated at <strong>{data.situation}</strong>.
          </p>
          
          <p>
            <strong>BOUNDARIES AS FOLLOWS:</strong><br />
            NORTH : <strong>{data.north}</strong>, SOUTH : <strong>{data.south}</strong>, EAST : <strong>{data.east}</strong>, WEST : <strong>{data.west}</strong>.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <div><p>Witnesses:<br/>1.<br/>2.</p></div>
            <div style={{ textAlign: 'right' }}><p>(SIG.OF THE VENDOR)<br/><br/>(SIG OF THE VENDEE)</p></div>
          </div>

          <hr style={{ border: '1px dashed #cbd5e1', margin: '60px 0' }} />

          <h2 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline' }}>RECEIPT</h2>
          <p>
            I, <strong>{data.vName}</strong> S/O or D/O or W/O <strong>{data.vFather}</strong>, AGED <strong>{data.vAge}</strong> YEARS, OCCUPATION: <strong>{data.vOcc}</strong>, R/O H.NO.<strong>{data.vAddress}</strong>. Received an amount of Rs. <strong>{data.advanceAmount}</strong>/- (Rupees <strong>{data.advanceAmountWords}</strong> Only), advance amount towards the sale Consideration of Plot No. <strong>{data.plotNo}</strong>...
          </p>
          
          <p>FROM: <strong>{data.veName}</strong> S/O or D/O or W/O <strong>{data.veFather}</strong>, R/O H.NO. <strong>{data.veAddress}</strong>.</p>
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