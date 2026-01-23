"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC & UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

// INTERFACE: Clears the 33 "Property does not exist" errors
interface GiftDeedData {
  day: string; month: string; year: string; place: string;
  donorName: string; donorRelation: string; donorFather: string;
  donorAge: string; donorOcc: string; donorAadhar: string; donorAddress: string;
  doneeName: string; doneeRelation: string; doneeFather: string;
  doneeAge: string; doneeOcc: string; doneeAadhar: string; doneeAddress: string;
  relationship: string; houseNo: string; consistingOf: string; 
  areaSqYds: string; areaSqMtrs: string; roofSft: string; 
  situation: string; saleDeedNo: string; regYear: string; 
  sroOffice: string; marketValue: string;
  north: string; south: string; east: string; west: string;
}

export default function GiftDeedHouseDraft() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { lang } = useLanguage();
  const [data, setData] = useState<GiftDeedData | null>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // LOADS THE DATA SAVED FROM YOUR FORM
    const savedData = localStorage.getItem('giftDeedData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]); // Re-translate if language changes

  const handleTranslation = async (formData: GiftDeedData) => {
    // 3. YOUR COMPLETE ORIGINAL LEGAL CONTENT (STRICTLY PRESERVED)
    const fullEnglishDraft = `
      GIFT DEED (HOUSE PROPERTY)
      THIS GIFT DEED is executed on ${formData.day} ${formData.month}, ${formData.year} at ${formData.place}.
      DONOR: ${formData.donorName} ${formData.donorRelation} ${formData.donorFather}, Aged ${formData.donorAge} years, R/O ${formData.donorAddress}. Aadhar: ${formData.donorAadhar}.
      DONEE: ${formData.doneeName} ${formData.doneeRelation} ${formData.doneeFather}, Aged ${formData.doneeAge} years, R/O ${formData.doneeAddress}. Aadhar: ${formData.doneeAadhar}.
      WHEREAS the DONOR is the owner of House No. ${formData.houseNo}, Consisting of ${formData.consistingOf}, area ${formData.areaSqYds} Sq.Yards (${formData.areaSqMtrs} Sq.Meters), Roof area ${formData.roofSft} Sft, Situated at ${formData.situation}.
      Title: Regd Sale Deed No ${formData.saleDeedNo}/${formData.regYear}, SRO ${formData.sroOffice}.
      RELATIONSHIP: The parties are related as ${formData.relationship}. Out of natural love and affection, the DONOR gifts this property.
      NOW THIS GIFT DEED WITNESSETH: 1. Donor transfers property to Donee forever. 2. Donee accepted gift and took possession. 3. Property is free from encumbrances. 4. Taxes cleared to date. 5. Donor handed over all original deeds.
      ANNEXURE 1-A: House No ${formData.houseNo}, Market Value Rs. ${formData.marketValue}/-.
      BOUNDARIES: North: ${formData.north}, South: ${formData.south}, East: ${formData.east}, West: ${formData.west}.
    `;

    if (lang === 'en') {
      setTranslatedBody(fullEnglishDraft);
    } else {
      // Feature: Translation Integration
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedBody(translated);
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
    const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
    if (audio) {
      setCurrentAudio(audio);
      audio.onended = () => setIsSpeaking(false);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div className="no-print" style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>

      <div className="no-print" style={{ maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Edit Details</button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* NEW FEATURE: LISTEN BUTTON */}
          <button onClick={handleListen} style={{ ...navBtnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Final PDF</button>
        </div>
      </div>

      <div style={documentSheetStyle}>
        {/* DOCUMENT CONTENT UPDATES BASED ON LANGUAGE */}
        <div style={{ ...legalBodyStyle, whiteSpace: 'pre-line' }}>
          {translatedBody || "Generating Final Gift Deed..."}
        </div>

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF DONEE</strong></p></div>
        </div>
      </div>

      <style jsx global>{`
        @media print { .no-print { display: none !important; } }
      `}</style>
    </div>
  );
}

const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '15px' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };