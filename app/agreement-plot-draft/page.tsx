"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AgreementPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('agreementPlotData');
    if (savedData) setData(JSON.parse(savedData));
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Agreement Data...</div>;

  const paperStyle: React.CSSProperties = {
    backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm',
    margin: '0 auto', boxShadow: '0 0 10px rgba(0,0,0,0.5)', fontFamily: '"Times New Roman", Times, serif'
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: 'none' }}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ padding: '10px 20px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Print Document</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '18px', marginBottom: '25px' }}>AGREEMENT OF SALE</h1>
        
        <div style={{ lineHeight: '1.8', textAlign: 'justify', fontSize: '13px' }}>
          <p>This Agreement of Sale is made and Executed on this the **{data.execDay}** day of **{data.execMonth}**, **{data.execYear}**, By and Between:- [cite: 108]</p>
          
          <p>**{data.vName}** {data.vRelType} **{data.vRelName}**, AGED **{data.vAge}** YEARS, OCCUPATION: **{data.vOcc}**, R/O **{data.vAdd}**. AADHAR NO.**{data.vAadhar}**. (Hereinafter called as VENDOR) [cite: 108-109].</p>
          
          <p style={{ textAlign: 'center', fontWeight: 'bold' }}>A N D</p>
          
          <p>**{data.vnName}** {data.vnRelType} **{data.vnRelName}**, AGED **{data.vnAge}** YEARS, OCCUPATION: **{data.vnOcc}**, R/O **{data.vnAdd}**. AADHAR NO.**{data.vnAadhar}**. (Hereinafter called as VENDEE) [cite: 110-111].</p>
          
          <p>**WHEREAS** the VENDOR is the absolute Owner of the Open Plot bearing No.**{data.plotNo}**, in Sy.No.**{data.syNo}**, admeasuring an area of **{data.sqYards}** Sq.Yards or equivalent to **{data.sqMeters}** Sq.meters, Situated at **{data.situatedAt}** [cite: 111-112]. Vide Regd. Sale deed Doct.No.**{data.prevDocNo}**/**{data.prevDocYear}**, at S.R.O.**{data.prevSro}** .</p>

          <p><strong>NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:</strong></p>
          <ol style={{ paddingLeft: '20px' }}>
            <li>That in pursuance of the said agreement the VENDEE has paid the Total amount of Rs.**{data.advanceAmount}**/- On:**{data.paidDate}**[cite: 115].</li>
            <li>The Balance amount of Rs.**{data.balanceAmount}**/- will be paid Within (**{data.balanceTime}**) and gets registration as per physical measurement[cite: 117].</li>
            <li>The VENDOR agreed to hand over all previous documents and receipts in original to the VENDEE at the time registration[cite: 118].</li>
            <li>The VENDOR hereby agreed to hand over the vacant, peaceful and physical possession of the property at the time of registration[cite: 119].</li>
            <li>The VENDOR shall pay all taxes, levies, and clear Bank loans before registration[cite: 120].</li>
            <li>The VENDOR shall sign all applications necessary for effective mutation and transfer in favor of VENDEE[cite: 121].</li>
            <li>The VENDOR shall be bound to indemnify and keep harmless the VENDEE against any loss by reason of defect in title[cite: 123].</li>
          </ol>

          <p style={{ fontWeight: 'bold', marginTop: '15px' }}>SCHEDULE OF THE PROPERTY</p>
          <p>All that the Open Plot bearing No.**{data.plotNo}**, in Sy.No.**{data.syNo}**, admeasuring an area of **{data.sqYards}** Sq.Yards, Situated at **{data.situatedAt}**[cite: 125].</p>
          <p>**BOUNDARIES:** NORTH: **{data.north}**, SOUTH: **{data.south}**, EAST: **{data.east}**, WEST: **{data.west}**.</p>

          <div style={{ border: '1px solid #000', padding: '15px', marginTop: '20px' }}>
            <p style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline' }}>RECEIPT</p>
            <p>I, **{data.vName}**, Received an amount of Rs.**{data.advanceAmount}**/- (Rupees **{data.advanceWords}** Only), advance amount towards the sale Consideration of Open Plot bearing No.**{data.plotNo}**, FROM: **{data.vnName}** On this the **{data.receiptDay}** day of **{data.receiptMonth}**, **{data.receiptYear}** .</p>
            <p style={{ marginTop: '20px', textAlign: 'right' }}>(SIG.OF THE VENDOR)</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <div>
              <p>**WITNESSES:**</p>
              <p>1. __________________</p>
              <p>2. __________________</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p>(SIG.OF THE VENDOR)</p>
              <p style={{ marginTop: '20px' }}>(SIG.OF THE VENDEE)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}