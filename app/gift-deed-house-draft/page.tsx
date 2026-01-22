"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GiftDeedHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('giftDeedData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Document Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      {/* TOOLBAR */}
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print Document</button>
      </div>

      {/* LEGAL PAPER */}
      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px', marginBottom: '40px' }}>GIFT DEED</h1>

        <div style={contentStyle}>
          <p>THIS GIFT DEED is made and executed on this **{new Date().getDate()}** day of **{new Date().toLocaleString('default', { month: 'long' })}**, **2026**, BY AND BETWEEN:-</p>
          
          <p>
            **{data.dName || "____________________"}**, {data.dRelType} **{data.dRelName || "____________________"}**, 
            Aged about **{data.dAge || "____"}** Years, Occupation: **{data.dOcc || "________________"}**, 
            R/o **{data.dAdd || "________________________________________________"}**. 
            (Hereinafter called the **DONOR**) of the one part.
          </p>

          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '20px 0' }}>IN FAVOUR OF</p>

          <p>
            **{data.dnName || "____________________"}**, {data.dnRelType} **{data.dnRelName || "____________________"}**, 
            Aged about **{data.dnAge || "____"}** Years, Occupation: **{data.dnOcc || "________________"}**, 
            R/o **{data.dnAdd || "________________________________________________"}**. 
            (Hereinafter called the **DONEE**) of the other part.
          </p>

          <p>
            **WHEREAS** the DONOR is the absolute Owner and in possession of the House Bearing No.**{data.hNo || "__________"}**, 
            Consisting of **{data.consistOf || "____________________"}**, in all admeasuring an area of **{data.sqYards || "____"}** Sq.Yards., 
            With R.C.C.Roof area **{data.roofArea || "______"}** Sft., Situated at **{data.situatedAt || "________________________________"}**.
          </p>
          
          <p>
            Vide Regd. Sale Deed Doct.No.**{data.prevDoc || "________"}** of **{data.prevYear || "________"}**, 
            Regd. at S.R.O.**{data.sroOffice || "__________"}** and since then the DONOR is in the possession and absolute enjoyment thereof.
          </p>

          <p>
            **WHEREAS** the DONOR and DONEE are related to each other as **{data.relationship || "________________"}**, 
            and out of **natural love and affection** which the DONOR bears towards the DONEE, the DONOR has out of his own free will 
            decided to gift the schedule mentioned property to the DONEE.
          </p>

          <p style={{ fontWeight: 'bold', marginTop: '20px' }}>NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:</p>
          <ol style={{ paddingLeft: '20px' }}>
            <li>That the DONOR hereby gifts, transfers and conveys the property to the DONEE to hold and enjoy the same forever.</li>
            <li>The DONEE has accepted the gift and taken physical possession of the property this day.</li>
            <li>The DONOR assures the property is free from all encumbrances, charges, or court litigations.</li>
            <li>The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.</li>
            <li>The DONOR shall execute any further documents required for the effective mutation of the property.</li>
            <li>The DONEE shall henceforth pay all future taxes and levies to the concerned authorities.</li>
            <li>The DONOR has handed over all original link documents and title deeds to the DONEE.</li>
          </ol>

          <p style={{ fontWeight: 'bold', marginTop: '30px' }}>ANNEXURE 1-A (DESCRIPTION OF PROPERTY):</p>
          <p>
            All that the House Bearing No.**{data.hNo}**, Consisting of **{data.consistOf}**, 
            With R.C.C.Roof area **{data.roofArea}** Sft., situated at **{data.situatedAt}**. 
            The Market Value of the property is Rs.**{data.marketValue || "___________"}**/-.
          </p>
          
          <p style={{ marginTop: '20px' }}>
            **BOUNDARIES:** NORTH: **{data.north}**, SOUTH: **{data.south}**, EAST: **{data.east}**, WEST: **{data.west}**.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '80px' }}>
            <div>
              <p>**WITNESSES:**</p>
              <p>1. ______________________</p>
              <p>2. ______________________</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ marginBottom: '60px' }}>**SIGNATURE OF THE DONOR**</p>
              <p>**SIGNATURE OF THE DONEE**</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const paperStyle: React.CSSProperties = {
  backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm',
  margin: '0 auto', boxShadow: '0 0 10px rgba(0,0,0,0.5)', fontFamily: '"Times New Roman", Times, serif'
};
const contentStyle = { lineHeight: '1.8', textAlign: 'justify' as const, fontSize: '14px' };
const actionBtn = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };