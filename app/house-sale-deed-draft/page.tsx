"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC & UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function FinalDraftPage() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { lang } = useLanguage();
  const [data, setData] = useState<any>(null);
  const [translatedContent, setTranslatedContent] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Retrieves all user-filled data from the form page
    const saved = localStorage.getItem('houseDeedData');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setData(parsedData);
      handleTranslation(parsedData);
    }
  }, [lang]); // Trigger re-translation if language changes

  const handleTranslation = async (formData: any) => {
    // 3. YOUR COMPLETE ORIGINAL LEGAL CONTENT (STRICTLY PRESERVED)
    const fullEnglishDraft = `
      SALE DEED
      THIS SALE DEED is executed on ${formData.execDay || "___"} ${formData.execMonth || "_______"}, ${formData.execYear || "2026"} by Mr/Mrs ${formData.vName} S/O or D/O or W/O ${formData.vRelationName}, AGED ${formData.vAge} YEARS, OCCUPATION: ${formData.vOcc}, R/O H.NO.${formData.vAddress}. AADHAR NO.${formData.vAadhar}. (VENDOR)
      IN FAVOUR OF Mr/Mrs ${formData.pName} S/O or D/O or W/O ${formData.pRelationName}, AGED ${formData.pAge} YEARS, OCCUPATION: ${formData.pOcc}, R/O H.NO.${formData.pAddress}. AADHAR NO.${formData.pAadhar}. (VENDEE)
      WHEREAS the VENDOR is the absolute Owner of House bearing No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, admeasuring ${formData.sqYards} Sq.Yards (${formData.sqMtrs} Sq.Mtrs.), With ${formData.roofType} Roof area of ${formData.roofArea} Sft., Situated at ${formData.situatedAt}.
      Purchased Vide Registered Sale Deed Doct.No.${formData.docNo}/${formData.regYear}, Registered at S.R.O. ${formData.sroOffice}.
      Total consideration of Rs.${formData.price}/- (Rupees. ${formData.priceWords} ONLY).
      SCHEDULE OF THE PROPERTY: House No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, Situated at ${formData.situatedAt}.
      BOUNDARIES: NORTH: ${formData.north}, SOUTH: ${formData.south}, EAST: ${formData.east}, WEST: ${formData.west}.
      Roof: ${formData.roofType}, Age: ${formData.buildAge} years, Tax: Rs.${formData.municipalTax}/-.
    `;

    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      // Feature: Translation Integration
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  // 4. TEXT-TO-SPEECH FEATURE
  const handleListen = async () => {
    if (isSpeaking) {
      currentAudio?.pause();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedContent, voiceMap[lang] || 'en-IN');
    if (audio) {
      setCurrentAudio(audio);
      audio.onended = () => setIsSpeaking(false);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{ textAlign: 'center', padding: '100px', fontSize: '20px' }}>Loading Final Draft Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      {/* Action Header */}
      <div className="no-print" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.push('/house-sale-deed-form')} style={navBtn}>← Back to Form</button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* NEW FEATURE: LISTEN BUTTON */}
          <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1', color: 'white' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#3b82f6', color: 'white' }}>🖨️ Print Document</button>
        </div>
      </div>

      {/* --- PRINTABLE LEGAL DOCUMENT --- */}
      <div id="printable-deed" style={{ 
        backgroundColor: 'white', padding: '80px', boxShadow: '0 0 20px rgba(0,0,0,0.1)', 
        maxWidth: '900px', margin: '0 auto', fontFamily: 'serif', lineHeight: '2.0', 
        fontSize: '25px', textAlign: 'justify', whiteSpace: 'pre-line'
      }}>
        {/* THE CONTENT NOW REPLACES ITSELF BASED ON LANGUAGE CHOICE */}
        {translatedContent || "Generating Final Sale Deed..."}

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ textAlign: 'center' }}>
            <p>__________________________</p>
            <p>(SIGNATURE OF THE VENDOR)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p>__________________________</p>
            <p>(SIGNATURE OF THE VENDEE)</p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print { .no-print { display: none !important; } }
      `}</style>
    </div>
  );
}

const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: '#e2e8f0' };