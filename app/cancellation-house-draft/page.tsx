"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('cancellationData');
    if (savedData) setData(JSON.parse(savedData));
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Revocation Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print Revocation</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px', marginBottom: '40px' }}>DEED OF REVOCATION</h1>

        <div style={contentStyle}>
          <p>This deed of REVOCATION is made and executed this **{data.execDay || "__"}** day of **{data.execMonth || "__________"}**, 2026, By and between:-</p>
          
          <p>
            **{data.fName}**, {data.fRelType} **{data.fRelName}**, Aged **{data.fAge}** Years, Occ: **{data.fOcc}**, 
            R/o **{data.fAdd}**. Aadhar: **{data.fAadhar}**. (Hereinafter Called the **FIRST PARTY**)
          </p>

          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '15px 0' }}>IN FAVOUR OF</p>

          <p>
            **{data.sName}**, {data.sRelType} **{data.sRelName}**, Aged **{data.sAge}** Years, Occ: **{data.sOcc}**, 
            R/o **{data.sAdd}**. Aadhar: **{data.sAadhar}**. (Hereinafter Called the **SECOND PARTY**)
          </p>

          <p><strong>WHEREAS</strong> by a deed of sale dated **{data.pSaleDate}** registered as Doct.No.**{data.pDocNo}**/**{data.pRegYear}** at S.R.O. **{data.sroOffice}** (Principal Deed).</p>
          
          <p><strong>WHEREAS the VENDEE did not actually pay the consideration amount</strong> despite repeated requests, hence the FIRST PARTY hereby cancels the document forthwith and possession was never given.</p>
          
          <p><strong>NOW THEREFORE THIS DEED OF REVOCATION WITNESSES:</strong> The FIRST PARTY hereby cancels and declares the Principal deed as null and void. No consideration was received for this revocation.</p>

          <p><strong>SCHEDULE:</strong> House No.**{data.hNo}**, Area **{data.sqYards}** Sq.Yards, Situated at **{data.situatedAt}**.</p>
          <p><strong>BOUNDARIES:</strong> NORTH: **{data.north}**, SOUTH: **{data.south}**, EAST: **{data.east}**, WEST: **{data.west}**.</p>
        </div>
      </div>
    </div>
  );
}

const paperStyle = { backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm', margin: '0 auto', fontFamily: 'serif' };
const contentStyle = { lineHeight: '1.8', textAlign: 'justify' as const, fontSize: '14px' };
const actionBtn = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' };