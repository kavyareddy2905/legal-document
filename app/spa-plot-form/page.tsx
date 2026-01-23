"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PartitionPlotForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    execPlace: '', execDay: '', execMonth: '',
    // Party 1 Details 
    p1Name: '', p1RelType: 'S/O', p1RelName: '', p1Age: '', p1Occ: '', p1Add: '', p1Aadhar: '',
    // Party 2 Details [cite: 21]
    p2Name: '', p2RelType: 'S/O', p2RelName: '', p2Age: '', p2Occ: '', p2Add: '', p2Aadhar: '',
    // Party 3 Details [cite: 23]
    p3Name: '', p3RelType: 'S/O', p3RelName: '', p3Age: '', p3Occ: '', p3Add: '', p3Aadhar: '',
    // Link Document 
    origPlotNo: '', origSyNo: '', origExt: '', origDocNo: '', origDocYear: '',
    // Market Values 
    totalMarketValue: '', shareMarketValue: '',
    // Schedule A [cite: 39, 40]
    aPlot: '', aSy: '', aExt: '', aLoc: '', aN: '', aS: '', aE: '', aW: '',
    // Schedule B [cite: 41]
    bPlot: '', bSy: '', bExt: '', bLoc: '', bN: '', bS: '', bE: '', bW: '',
    // Schedule C [cite: 42]
    cPlot: '', cSy: '', cExt: '', cLoc: '', cN: '', cS: '', cE: '', cW: ''
  });

  const handleChange = (e: any) => setFormData({...formData, [e.target.name]: e.target.value});

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <button onClick={() => router.back()} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer' }}>← Back</button>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: '800' }}>Partition Deed (Plot) - Comprehensive Blanks</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          {/* Party 1 */}
          <div style={sectionStyle}>
            <span style={labelStyle}>1. First Party </span>
            <input name="p1Name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <input name="p1RelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="p1Add" placeholder="Address" onChange={handleChange} style={inputStyle} />
          </div>

          {/* Party 2 */}
          <div style={sectionStyle}>
            <span style={labelStyle}>2. Second Party [cite: 21]</span>
            <input name="p2Name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <input name="p2RelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="p2Add" placeholder="Address" onChange={handleChange} style={inputStyle} />
          </div>

          {/* Party 3 */}
          <div style={sectionStyle}>
            <span style={labelStyle}>3. Third Party [cite: 23]</span>
            <input name="p3Name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
            <input name="p3RelName" placeholder="Father/Husband Name" onChange={handleChange} style={inputStyle} />
            <input name="p3Add" placeholder="Address" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          {/* Market Values */}
          <div style={sectionStyle}>
            <span style={labelStyle}>4. Market Value Statement </span>
            <input name="totalMarketValue" placeholder="Total Property Value (Rs.)" onChange={handleChange} style={inputStyle} />
            <input name="shareMarketValue" placeholder="Value of Each Share (Rs.)" onChange={handleChange} style={inputStyle} />
          </div>

          {/* Link Doc */}
          <div style={sectionStyle}>
            <span style={labelStyle}>5. Original Joint Document </span>
            <input name="origDocNo" placeholder="Joint Doc No." onChange={handleChange} style={inputStyle} />
            <input name="origDocYear" placeholder="Doc Year" onChange={handleChange} style={inputStyle} />
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h3 style={{color: '#3b82f6', marginBottom: '15px'}}>Partition Schedules </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
             <div style={subSection}>
               <span style={labelStyle}>Schedule A (1st Party)</span>
               <input name="aPlot" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
               <input name="aN" placeholder="North" onChange={handleChange} style={inputStyle} />
               <input name="aS" placeholder="South" onChange={handleChange} style={inputStyle} />
             </div>
             <div style={subSection}>
               <span style={labelStyle}>Schedule B (2nd Party)</span>
               <input name="bPlot" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
               <input name="bN" placeholder="North" onChange={handleChange} style={inputStyle} />
               <input name="bS" placeholder="South" onChange={handleChange} style={inputStyle} />
             </div>
             <div style={subSection}>
               <span style={labelStyle}>Schedule C (3rd Party)</span>
               <input name="cPlot" placeholder="Plot No." onChange={handleChange} style={inputStyle} />
               <input name="cN" placeholder="North" onChange={handleChange} style={inputStyle} />
               <input name="cS" placeholder="South" onChange={handleChange} style={inputStyle} />
             </div>
          </div>
        </div>

        <button onClick={() => {
          localStorage.setItem('partitionPlotData', JSON.stringify(formData));
          router.push('/partition-plot-draft');
        }} style={submitBtn}>Generate Partition Deed</button>
      </div>
    </div>
  );
}

const sectionStyle = { padding: '15px', border: '1px solid #e2e8f0', borderRadius: '12px' };
const subSection = { padding: '10px', backgroundColor: '#f8fafc', borderRadius: '10px' };
const inputStyle = { width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #cbd5e1' };
const labelStyle = { color: '#3b82f6', fontWeight: 'bold' as const, marginBottom: '10px', display: 'block' };
const submitBtn = { width: '100%', padding: '20px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '15px', fontWeight: 'bold' as const, marginTop: '30px', cursor: 'pointer' };