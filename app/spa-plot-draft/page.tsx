"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PartitionPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('partitionPlotData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Partition Data...</div>;

  const paperStyle: React.CSSProperties = {
    backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm',
    margin: '0 auto', boxShadow: '0 0 10px rgba(0,0,0,0.5)', fontFamily: '"Times New Roman", Times, serif'
  };

  const actionBtn = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print Partition Deed</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px', marginBottom: '30px' }}>PARTITION DEED</h1>
        
        <div style={{ lineHeight: '1.8', textAlign: 'justify', fontSize: '25px' }}>
          <p>THIS DEED OF PARTITION is made and executed on this the **{data.execDay || "____"}** day of **{data.execMonth || "__________"}**, 2025 at **{data.execPlace || "_________"}** by and between:- [cite: 19]</p>
          
          <p>1. **{data.p1Name}** {data.p1RelType} **{data.p1RelName}**, AGED **{data.p1Age}** YEARS, OCCUPATION: **{data.p1Occ}**, R/O **{data.p1Add}**. AADHAR NO.**{data.p1Aadhar}**. (hereinafter called as the **FIRST PARTY**) [cite: 19, 20]</p>
          
          <p>2. **{data.p2Name}** {data.p2RelType} **{data.p2RelName}**, AGED **{data.p2Age}** YEARS, OCCUPATION: **{data.p2Occ}**, R/O **{data.p2Add}**. AADHAR NO.**{data.p2Aadhar}**. (hereinafter called the **SECOND PARTY**) [cite: 21, 22]</p>
          
          <p>3. **{data.p3Name}** {data.p3RelType} **{data.p3RelName}**, AGED **{data.p3Age}** YEARS, OCCUPATION: **{data.p3Occ}**, R/O **{data.p3Add}**. AADHAR NO.**{data.p3Aadhar}**. (hereinafter called the **THIRD PARTY**) [cite: 23, 24]</p>
          
          <p><strong>AND WHEREAS</strong> the said Parties had jointly purchased Open Plot bearing No.**{data.origPlotNo}**, in Sy.No.**{data.origSyNo}**, admeasuring an extent of **{data.origExt}** Sq.yards., Situated at **{data.situatedAt}**, Vide a Registered Sale Deed Doct.No.**{data.origDocNo}**/**{data.origDocYear}**, registered at S.R.O. Bhongir. </p>
          
          <p><strong>WHEREAS</strong> the Parties to this deed have mutually settled their disputes and agreed to partition their jointly property into the schedule mentioned A, B and C Properties. [cite: 30]</p>

          <p><strong>NOW THIS DEED WITNESSETH AS FOLLOWS:</strong></p>
          <p>That the Present Market Value of the Properties mentioned in this deed are of the value of Rs.**{data.totalMarketValue}**/- and the value of each separated share is Rs.**{data.shareMarketValue}**/- for the purpose of Stamp duty and Registration. </p>
          <p>That the Properties shall heretofore belong absolutely to the respective parties. </p>

          <p style={{ fontWeight: 'bold', marginTop: '20px' }}>SCHEDULES</p>
          
          <p><strong>A schedule Property belongs to FIRST PARTY:</strong> All that the Open Plot bearing No.**{data.aPlot}**, in Sy.No.**{data.aSy}**, admeasuring an extent of **{data.aExt}** Sq.yards., Situated at **{data.aLoc}**. BOUNDARIES: NORTH: **{data.aN}**, SOUTH: **{data.aS}**, EAST: **{data.aE}**, WEST: **{data.aW}**. [cite: 39, 40]</p>
          
          <p><strong>B schedule Property belongs to SECOND PARTY:</strong> All that the Open Plot bearing No.**{data.bPlot}**, in Sy.No.**{data.bSy}**, admeasuring an extent of **{data.bExt}** Sq.yards., Situated at **{data.bLoc}**. BOUNDARIES: NORTH: **{data.bN}**, SOUTH: **{data.bS}**, EAST: **{data.bE}**, WEST: **{data.bW}**. [cite: 41]</p>

          <p><strong>C schedule Property belongs to THIRD PARTY:</strong> All that the Open Plot bearing No.**{data.cPlot}**, in Sy.No.**{data.cSy}**, admeasuring an extent of **{data.cExt}** Sq.yards., Situated at **{data.cLoc}**. BOUNDARIES: NORTH: **{data.cN}**, SOUTH: **{data.cS}**, EAST: **{data.cE}**, WEST: **{data.cW}**. [cite: 42, 43]</p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '60px' }}>
            <p><strong>FIRST PARTY</strong></p>
            <p><strong>SECOND PARTY</strong></p>
            <p><strong>THIRD PARTY</strong></p>
          </div>
          <p style={{ marginTop: '30px' }}>**WITNESSES:** 1. __________________ 2. __________________ [cite: 46]</p>
        </div>
      </div>
    </div>
  );
}