"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

// INTERFACE: Ensures all form data keys are recognized by TypeScript
interface GiftDeedData {
  day: string; month: string; year: string; place: string;
  donorName: string; donorRelation: string; donorFather: string;
  donorAge: string; donorOcc: string; donorAadhar: string; donorAddress: string;
  doneeName: string; doneeRelation: string; doneeFather: string;
  doneeAge: string; doneeOcc: string; doneeAadhar: string; doneeAddress: string;
  relationship: string; houseNo: string; consistOf: string; 
  areaSqYds: string; areaSqMtrs: string; roofSft: string; 
  situation: string; saleDeedNo: string; regYear: string; 
  sroOffice: string; marketValue: string;
  north: string; south: string; east: string; west: string;
}

export default function GiftDeedHouseDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<GiftDeedData | null>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('giftDeedData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]);

  const handleTranslation = async (formData: GiftDeedData) => {
    // COMPLETE UNABRIDGED LEGAL CONTENT FROM PREVIEW
    const fullEnglishDraft = `
      GIFT DEED (HOUSE PROPERTY)
      THIS GIFT DEED is made and executed on this ${formData.day} day of ${formData.month}, ${formData.year}, at ${formData.place} BY AND BETWEEN:-
      
      Mr/Mrs ${formData.donorName} ${formData.donorRelation} ${formData.donorFather}, AGED ABOUT ${formData.donorAge} YEARS, OCCUPATION: ${formData.donorOcc}, R/O ${formData.donorAddress}. AADHAR NO.${formData.donorAadhar}. (Hereinafter called the DONOR) of the one part.
      
      IN FAVOUR OF
      
      Mr/Mrs ${formData.doneeName} ${formData.doneeRelation} ${formData.doneeFather}, AGED ABOUT ${formData.doneeAge} YEARS, OCCUPATION: ${formData.doneeOcc}, R/O ${formData.doneeAddress}. AADHAR NO.${formData.doneeAadhar}. (Hereinafter called the DONEE) of the other part.
      
      WHEREAS the DONOR is the absolute Owner and in possession of the House Bearing No.${formData.houseNo}, Consisting of ${formData.consistOf}, in all admeasuring an area of ${formData.areaSqYds} Sq.Yards., or equivalent to ${formData.areaSqMtrs} Sq.Meters., With R.C.C.Roof area ${formData.roofSft} Sft., Situated at ${formData.situation} and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No.${formData.saleDeedNo}/${formData.regYear}, Regd. at S.R.O.${formData.sroOffice} and since then the DONOR is in the possession and absolute enjoyment thereof.
      
      WHEREAS the DONOR and DONEE are related to each other as ${formData.relationship}, and out of natural love and affection which the DONOR bears towards the DONEE, the DONOR has out of his own free will and pleasure decided to gift the schedule mentioned property to the DONEE.
      
      NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:
      1. That the DONOR hereby gifts, transfers and conveys the schedule mentioned property to the DONEE to hold and enjoy the same forever.
      2. The DONEE has accepted the gift and taken physical possession of the property this day.
      3. The DONOR assures the property is free from all encumbrances, charges, or court litigations.
      4. The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.
      5. The DONOR shall execute any further documents required for the effective mutation of the property.
      6. The DONEE shall henceforth pay all future taxes and levies to the concerned authorities.
      7. The DONOR has handed over all original link documents and title deeds to the DONEE.
      
      ANNEXURE 1-A (DESCRIPTION OF PROPERTY): All that the House Bearing No.${formData.houseNo}, Consisting of ${formData.consistOf}, With R.C.C.Roof area ${formData.roofSft} Sft., situated at ${formData.situation}. The Market Value of the property for the purpose of Stamp Duty is Rs.${formData.marketValue}/-.
      
      BOUNDARIES AS FOLLOWS: NORTH: ${formData.north}, SOUTH: ${formData.south}, EAST: ${formData.east}, WEST: ${formData.west}.
      
      IN WITNESS WHEREOF THE DONOR and THE DONEE have set their hands to this Gift Deed.
    `;

    if (lang === 'en') {
      setTranslatedBody(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedBody(translated);
    }
  };

  const handleListen = async () => {
    // STOP LOGIC: Clears audio immediately if button clicked again
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    
    // FETCH AUDIO FROM UTILITY
    const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
    
    if (audio instanceof HTMLAudioElement) {
      setCurrentAudio(audio);
      audio.play();
      audio.onended = () => {
        setIsSpeaking(false);
        setCurrentAudio(null);
      };
    } else {
      setIsSpeaking(false);
      alert("Audio service unavailable. Please check your Google Cloud connection.");
    }
  };

  if (!data) return <div style={{ padding: '100px', textAlign: 'center' }}>Loading Final Gift Deed Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div className="no-print" style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundColor: '#f8fafc' }}></div>

      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Back to Form</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...navBtnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Final PDF</button>
        </div>
      </div>

      <div style={documentSheetStyle}>
        <div style={{ lineHeight: '2.2', textAlign: 'justify', color: '#000', fontSize: '16px', whiteSpace: 'pre-line' }}>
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

const navWrapper = { maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', color: 'white', backgroundColor: '#1e293b', cursor: 'pointer', fontWeight: 'bold' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };