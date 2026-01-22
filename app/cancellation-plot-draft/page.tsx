"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationPlotDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('cancellationPlotData');
    if (savedData) {
      setData(JSON.parse(savedData));
    }
  }, []);

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Revocation Data...</div>;

  const paperStyle: React.CSSProperties = {
    backgroundColor: 'white', width: '210mm', minHeight: '297mm', padding: '25mm',
    margin: '0 auto', boxShadow: '0 0 10px rgba(0,0,0,0.5)', fontFamily: '"Times New Roman", Times, serif'
  };

  const actionBtn = { padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#525659', padding: '40px 20px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={actionBtn}>← Edit Details</button>
        <button onClick={() => window.print()} style={{ ...actionBtn, backgroundColor: '#22c55e' }}>Print Document</button>
      </div>

      <div id="print-area" style={paperStyle}>
        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '20px', marginBottom: '30px' }}>DEED OF REVOCATION</h1>
        
        <div style={{ lineHeight: '1.8', textAlign: 'justify', fontSize: '14px' }}>
          <p>This deed of REVOCATION is made and executed this **{data.execDay}** day of **{data.execMonth}**, 2025, By and between:- [cite: 52]</p>
          
          <p>
            **{data.fName}**, {data.fRelType} **{data.fRelName}**, AGED **{data.fAge}** YEARS, OCCUPATION: **{data.fOcc}**, 
            R/O **{data.fAdd}**. AADHAR NO.**{data.fAadhar}**. (Hereinafter Called the **FIRST PARTY**) of The First Part [cite: 52-53].
          </p>

          <p style={{ textAlign: 'center', fontWeight: 'bold', margin: '15px 0' }}>IN FAVOUR OF</p>

          <p>
            **{data.sName}**, {data.sRelType} **{data.sRelName}**, AGED **{data.sAge}** YEARS, OCCUPATION: **{data.sOcc}**, 
            R/O **{data.sAdd}**. AADHAR NO.**{data.sAadhar}**. (Hereinafter Called the **SECOND PARTY**) of the Second Part [cite: 54-55].
          </p>

          <p>
            **WHEREAS** by a deed of sale dated **{data.pSaleDay}** day of **{data.pSaleMonth}**, **{data.pSaleYear}** executed between the same parties which was registered Doct.No.**{data.pDocNo}**/**{data.pRegYear}** at S.R.O. **{data.sroOffice}**, (hereinafter called the Principal Deed)[cite: 56].
          </p>
          
          <p>
            **WHEREAS the VENDEE did not actually pay the consideration amount** the FIRST PARTY despite repeated request 
            to pay the consideration and the VENDEE did not comply the request of the FIRST PARTY, hence as a lost resort 
            the FIRST PARTY hereby decided to cancel the Doct.No.**{data.pDocNo}**/**{data.pRegYear}**, forthwith 
            and the **possession of the said property was not given** to the VENDEE[cite: 57].
          </p>

          <p>
            **WHEREAS** the property stands on the name of the FIRST PARTY in the Municipal records and it has been 
            paying the taxes ever since. The original document as today in the custody of FIRST PARTY Only [cite: 58-59].
          </p>

          <p>
            **WHEREAS** Under the above mentioned circumstances it is found necessary to cancel the Principal deed since 
            VENDEE did not comply with the provisions of **Indian contract Act**[cite: 60].
          </p>

          <p><strong>NOW THEREFORE THIS DEED OF REVOCATION WITNESSES AS FOLLOWS:</strong></p>
          <p>
            The FIRST PARTY hereby cancel and null and Void the Principal deed which is hereby declared as null and void 
            and of no effect. The FIRST PARTY has not received any consideration for the registration of this deed of 
            REVOCATION [cite: 61-62].
          </p>

          <p style={{ fontWeight: 'bold', marginTop: '20px' }}>SCHEDULE OF THE PROPERTY:</p>
          <p>
            ALL THAT THE Open Plot bearing No.**{data.plotNo}**, in Sy.No.**{data.syNo}**, admeasuring an area of 
            **{data.sqYards}** Sq.Yards or equivalent to **{data.sqMeters}** Sq.meters, Situated at **{data.situatedAt}**[cite: 65].
          </p>
          
          <p>
            **BOUNDARIES:** NORTH: **{data.north}**, SOUTH: **{data.south}**, EAST: **{data.east}**, WEST: **{data.west}**.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '60px' }}>
            <div>
              <p>**WITNESSES:**</p>
              <p>1. __________________</p>
              <p>2. __________________</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ marginBottom: '60px' }}>**SIG. OF THE FIRST PARTY** </p>
              <p>**SIG. OF THE SECOND PARTY** </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}