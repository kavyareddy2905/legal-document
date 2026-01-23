"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SPAHouseDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('spaHouseData');
    if (savedData) setData(JSON.parse(savedData));
  }, []);

  // Define the missing styles to fix your errors
  const actionBtn = { 
    padding: '10px 20px', 
    backgroundColor: '#3b82f6', 
    color: 'white', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontWeight: 'bold' 
  };

  const paperStyle: React.CSSProperties = {
    backgroundColor: 'white', 
    width: '210mm', 
    minHeight: '297mm', 
    padding: '25mm',
    margin: '0 auto', 
    boxShadow: '0 0 10px rgba(0,0,0,0.5)', 
    fontFamily: '"Times New Roman", Times, serif'
  };

  const contentStyle: React.CSSProperties = { 
    lineHeight: '2.2', 
    textAlign: 'justify', 
    fontSize: '16px',
    marginTop: '40px'
  };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading SPA Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print SPA</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px' }}>SPECIAL POWER OF ATTORNEY</h1>
        
        <div style={contentStyle}>
          {/* Word-for-word legal theory from source */}
          <p>
            Know all men by these presents that I, **{data.eName}**, {data.eRelType} **{data.eRelName}**, 
            Aged about **{data.eAge}** years, Occupation: **{data.eOcc}**, 
            R/o **{data.eAdd}**, presently residing at **{data.eCurrentAdd}**.
          </p>

          <p>
            Do hereby nominate, constitute and appoint: **{data.aName}**, {data.aRelType} **{data.aRelName}**, 
            Aged about **{data.aAge}** years, Occupation: **{data.aOcc}**, 
            R/o **{data.aAdd}**.
          </p>

          <p>As my true and lawful attorney on my name and on my behalf to do the following acts:</p>

          <p>
            To admit execution of the Sale Deed for the property: House Bearing No.**{data.hNo}**, 
            consisting of **{data.consistOf}**, admeasuring **{data.sqYards}** Sq. Yards, 
            Situated at **{data.situatedAt}** before S.R.O. **{data.sroOffice}**.
          </p>

          <p style={{ marginTop: '30px' }}>
            And to present the same for registration before the registering authority and to admit 
            execution of the same on my behalf.
          </p>

          <p style={{ marginTop: '100px' }}><strong>SIGNATURE OF PRINCIPAL:</strong> ______________________</p>
          <p style={{ marginTop: '40px' }}><strong>WITNESSES:</strong></p>
          <p>1. ______________________</p>
          <p>2. ______________________</p>
        </div>
      </div>
    </div>
  );
}