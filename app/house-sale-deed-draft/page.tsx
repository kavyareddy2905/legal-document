"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function FinalDraftPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [remarks, setRemarks] = useState("");

  useEffect(() => {
    // Retrieve all filled blanks and custom yellow edits
    const savedBlanks = localStorage.getItem('houseDeedData');
    const savedRemarks = localStorage.getItem('customYellowText');
    
    if (savedBlanks) setData(JSON.parse(savedBlanks));
    if (savedRemarks) setRemarks(savedRemarks);
  }, []);

  if (!data) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.push('/house-sale-deed-form')} style={navBtn}>← Edit Blanks</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#3b82f6', color: 'white' }}>🖨️ Print / Save PDF</button>
      </div>

      {/* --- PRINTABLE DOCUMENT START --- */}
      <div id="printable-deed" style={{ 
        backgroundColor: 'white', padding: '80px', boxShadow: '0 0 20px rgba(0,0,0,0.1)', 
        minHeight: '1100px', fontFamily: 'serif', lineHeight: '2.0', fontSize: '14px', textAlign: 'justify' 
      }}>
        <h2 style={{ textAlign: 'center', textDecoration: 'underline' }}>SALE DEED</h2>
        
        <p>
          THIS SALE DEED is made and executed on this ___ day of _______, _______ by:- 
          <strong> {data.vName || "__________"}</strong> {data.vRelation || "S/O"} <strong>{data.vRelationName || "__________"}</strong>, 
          AGED <strong>{data.vAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.vOcc || "__________"}</strong>, 
          R/O <strong>{data.vAddress || "____________________"}</strong>. 
          AADHAR NO.<strong>{data.vAadhar || "__________________"}</strong>. (Hereinafter called the VENDOR) of the first part.
        </p>

        {/* --- YELLOW CUSTOM REMARKS INSERTION --- */}
        {remarks && (
          <div style={{ color: '#eab308', fontWeight: 'bold', borderLeft: '4px solid #eab308', paddingLeft: '15px', margin: '20px 0' }}>
            {remarks}
          </div>
        )}

        <p>
          IN FAVOUR OF <strong>{data.pName || "__________"}</strong> {data.pRelation || "S/O"} <strong>{data.pRelationName || "__________"}</strong>, 
          AGED <strong>{data.pAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.pOcc || "__________"}</strong>, 
          R/O <strong>{data.pAddress || "____________________"}</strong>. 
          AADHAR NO.<strong>{data.pAadhar || "__________________"}</strong>. (Hereinafter called the VENDEE) of the Second part.
        </p>

        <p>
          WHEREAS the VENDOR is the absolute Owner of House bearing No.<strong>{data.hNo || "______"}</strong>, 
          Assessment No. <strong>{data.assessNo || "______"}</strong>, Consisting of <strong>{data.consistOf || "________________"}</strong>, 
          admeasuring an area of <strong>{data.sqYards || "___"}</strong> Sq.Yards, for a total consideration 
          of Rs.<strong>{data.price || "__________"}</strong>/- (Rupees. <strong>{data.priceWords || "____________________"}</strong> ONLY).
        </p>

        <p style={{ fontWeight: 'bold', marginTop: '40px' }}>SCHEDULE OF THE PROPERTY</p>
        <p>
          All That The House bearing No.<strong>{data.hNo}</strong>. <br />
          BOUNDARIES: <br />
          NORTH: <strong>{data.north || "__________"}</strong> <br />
          SOUTH: <strong>{data.south || "__________"}</strong> <br />
          EAST: <strong>{data.east || "__________"}</strong> <br />
          WEST: <strong>{data.west || "__________"}</strong>
        </p>

        <div style={{ marginTop: '100px', display: 'flex', justifyContent: 'space-between' }}>
          <p>(SIGNATURE OF THE VENDOR)</p>
          <p>(SIGNATURE OF THE VENDEE)</p>
        </div>
      </div>
    </div>
  );
}

const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' };