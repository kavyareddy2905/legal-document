"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { speakText } from '../utils/translator';

export default function HouseSaleDeedDraft() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Persistent handle for the Stop button
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('houseDeedData');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  // Removed underscores: fallback to bold placeholders or N/A
  const generateDraft = (f: any) => {
    const getVal = (val: any) => val ? `**${val}**` : "N/A";

    return `SALE DEED
    THIS SALE DEED is made and executed on this ${getVal(f.execDay)} day of ${getVal(f.execMonth)}, ${getVal(f.execYear)} by:- Mr/Mrs ${getVal(f.vName)} S/O or D/O or W/O ${getVal(f.vRelationName)}, AGED ${getVal(f.vAge)} YEARS, OCCUPATION: ${getVal(f.vOcc)}, R/O H.NO.${getVal(f.vAddress)}. AADHAR NO.${getVal(f.vAadhar)}. (VENDOR).
    
    IN FAVOUR OF Mr/Mrs ${getVal(f.pName)} S/O or D/O or W/O ${getVal(f.pRelationName)}, AGED ${getVal(f.pAge)} YEARS, OCCUPATION: ${getVal(f.pOcc)}, R/O H.NO.${getVal(f.pAddress)}. AADHAR NO.${getVal(f.pAadhar)}. (VENDEE).
    
    WHEREAS the VENDOR is the absolute Owner of House bearing No.${getVal(f.hNo)}, Assessment No. ${getVal(f.assessNo)}, Consisting of ${getVal(f.consistOf)}, admeasuring an area of ${getVal(f.sqYds)} Sq.Yards, Situated at ${getVal(f.situatedAt)}.
    
    Having purchased the same Vide a Registered Sale Deed. Doct.No.${getVal(f.docNo)}/${getVal(f.regYear)}, Registered at S.R.O.Bhongir.
    
    NOW THEREFORE this DEED OF SALE witnesses that in consideration of the sum of Rs.${getVal(f.price)}/- (Rupees. ${getVal(f.priceWords)} ONLY) the receipt of which the Vendor hereby admits.
    
    The VENDOR has already given vacant, physical possession of the said house to the VENDEE. The Property is free from all encumbrances, charges, and mortgages.
    
    SCHEDULE OF THE PROPERTY:
    All That The House bearing No.${getVal(f.hNo)}, Assessment No. ${getVal(f.assessNo)}, Situated at ${getVal(f.situatedAt)}.
    BOUNDARIES: NORTH: ${getVal(f.north)}, SOUTH: ${getVal(f.south)}, EAST: ${getVal(f.east)}, WEST: ${getVal(f.west)}.`;
  };

  const handleToggleSpeech = async () => {
    if (isSpeaking) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    // Remove markdown bolding for speech synthesis
    const cleanText = generateDraft(data).replace(/\*\*/g, '');
    
    try {
      const audio = await speakText(cleanText, 'en-IN');
      if (audio instanceof HTMLAudioElement) {
        audioRef.current = audio;
        audio.play().catch(() => setIsSpeaking(false));
        audio.onended = () => {
          setIsSpeaking(false);
          audioRef.current = null;
        };
      }
    } catch (err) {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{textAlign: 'center', padding: '100px'}}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '900px', margin: '0 auto 20px' }}>
        <button onClick={() => router.back()} style={btnStyle}>← Back</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleToggleSpeech} style={{ ...btnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop Speaking' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...btnStyle, backgroundColor: '#10b981' }}>🖨️ Print PDF</button>
        </div>
      </div>

      <div style={docSheet}>
        <div style={{ whiteSpace: 'pre-line', textAlign: 'justify', fontSize: '18px', lineHeight: '2.2' }}>
          {generateDraft(data)}
        </div>
      </div>
    </div>
  );
}

const docSheet = { backgroundColor: 'white', padding: '80px', maxWidth: '900px', margin: '0 auto', boxShadow: '0 0 20px rgba(0,0,0,0.1)', fontFamily: 'serif' };
const btnStyle = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' as const, color: 'white', backgroundColor: '#1e293b' };