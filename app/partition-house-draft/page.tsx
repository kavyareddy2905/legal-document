"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PartitionHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('partitionHouseData');
    if (savedData) setData(JSON.parse(savedData));
  }, []);

  const actionBtn = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
  const paperStyle: React.CSSProperties = { backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm', margin: '0 auto', boxShadow: '0 0 10px rgba(0,0,0,0.5)', fontFamily: 'serif' };
  const contentStyle: React.CSSProperties = { lineHeight: '2.0', textAlign: 'justify', fontSize: '14px', marginTop: '30px' };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Partition Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print Partition Deed</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px' }}>DEED OF PARTITION</h1>
        <div style={contentStyle}>
          <p>THIS DEED OF PARTITION is made and executed on this day at **{data.execPlace}** by and between:-</p>
          <p>1. **{data.p1Name}**, {data.p1RelType} **{data.p1RelName}**, Aged **{data.p1Age}** Years, Occ: **{data.p1Occ}**, R/o **{data.p1Add}**. (FIRST PARTY)</p>
          <p>2. **{data.p2Name}**, {data.p2RelType} **{data.p2RelName}**, Aged **{data.p2Age}** Years, Occ: **{data.p2Occ}**, R/o **{data.p2Add}**. (SECOND PARTY)</p>
          <p>3. **{data.p3Name}**, {data.p3RelType} **{data.p3RelName}**, Aged **{data.p3Age}** Years, Occ: **{data.p3Occ}**, R/o **{data.p3Add}**. (THIRD PARTY)</p>
          
          <p><strong>WHEREAS</strong> the parties jointly owned House No.**{data.hNo}** at **{data.situatedAt}** and have mutually settled their disputes to partition the property into Schedule A, B, and C.</p>
          <p><strong>NOW THIS DEED WITNESSETH:</strong> That Party 1 is allotted Schedule A, Party 2 is allotted Schedule B, and Party 3 is allotted Schedule C.</p>
          
          <div style={{ marginTop: '80px' }}>
            <p>Signature 1: ________________ (First Party)</p>
            <p>Signature 2: ________________ (Second Party)</p>
            <p>Signature 3: ________________ (Third Party)</p>
          </div>
        </div>
      </div>
    </div>
  );
}