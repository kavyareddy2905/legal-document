"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

interface GiftData {
  execDay?: string; execMonth?: string; execYear?: string;
  donorName?: string; donorRelation?: string; donorFather?: string; donorAge?: string; donorOcc?: string; donorAddress?: string; donorAadhar?: string;
  doneeName?: string; doneeRelation?: string; doneeFather?: string; doneeAge?: string; doneeFatherName?: string; doneeAgeNum?: string; doneeOcc?: string; doneeAddress?: string; doneeAadhar?: string;
  relationship?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  docNo?: string; docYear?: string; sroOffice?: string;
  north?: string; south?: string; east?: string; west?: string;
  valPerSqYd?: string; totalValue?: string;
}

export default function GiftPlotDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<GiftData | null>(null);
  const [translatedContent, setTranslatedContent] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 2. RETRIEVE DATA
    const saved = localStorage.getItem('giftPlotData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]);

  const handleTranslation = async (formData: GiftData) => {
    // 3. FULL CONTENT WITHOUT BLANKS
    const fullEnglishDraft = `GIFT DEED
    THIS DEED of GIFT is made and executed on this ${formData.execDay || ""} day of ${formData.execMonth || ""}, ${formData.execYear || ""}, by and between:-
    
    Mr/Mrs ${formData.donorName || ""} ${formData.donorRelation || "S/O"} ${formData.donorFather || ""}, AGED ${formData.donorAge || ""} YEARS, OCCUPATION: ${formData.donorOcc || ""}, R/O H.NO.${formData.donorAddress || ""}. AADHAR NO.${formData.donorAadhar || ""}. (Hereinafter called the DONOR) of the first part.
    
    IN FAVOUR OF
    
    Mr/Mrs ${formData.doneeName || ""} ${formData.doneeRelation || "S/O"} ${formData.doneeFather || ""}, AGED ${formData.doneeAge || ""} YEARS, OCCUPATION: ${formData.doneeOcc || ""}, R/O H.NO.${formData.doneeAddress || ""}. AADHAR NO.${formData.doneeAadhar || ""}. (Hereinafter called the DONEE) of the Second part.
    
    WHEREAS the DONOR is the absolute Owner of the Open Plot bearing No.${formData.plotNo || ""}, in Sy.No.${formData.surveyNo || ""}, admeasuring an area of ${formData.areaSqYds || ""} Sq.Yards, Situated at ${formData.situation || ""}.
    
    And more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No.${formData.docNo || ""}/${formData.docYear || ""}, at S.R.O.${formData.sroOffice || ""}.
    
    AND Whereas the DONEE is DONOR'S ${formData.relationship || ""}. The DONOR have got great natural love and affection for the said DONEE.
    
    NOW THIS DEED OF GIFT WITNESSETH AS FOLLOWS:
    1. That is consideration of natural love and affection for the said DONEE the DONOR conveys unto the DONEE, the schedule mentioned property absolutely forever.
    2. That the DONOR further conveys and assigns unto the DONEE the schedule mentioned property with all rights, Title, Interest, Privileges, appurtenances, easements, ways and all other rights.
    3. That the DONOR have delivered physical possession of the schedule mentioned property to the DONEE.
    4. That the DONOR hereby declares that the schedule mentioned property is free from all encumbrances.
    5. That the DONEE shall has full power to sell, Mortgage, charge lease or otherwise dispose all are any part of the property.
    
    SCHEDULE OF THE PROPERTY: Plot No.${formData.plotNo || ""}, in Sy.No.${formData.surveyNo || ""}, area of ${formData.areaSqYds || ""} Sq.Yards, Situated at ${formData.situation || ""}.
    BOUNDARIES: NORTH: ${formData.north || ""}, SOUTH: ${formData.south || ""}, EAST: ${formData.east || ""}, WEST: ${formData.west || ""}.
    MARKET VALUE: Total Value: ${formData.totalValue || ""}.`;

    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  const handleListen = async () => {
    // 4. STABLE TTS TRIGGER
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedContent, voiceMap[lang] || 'en-IN');
    
    if (audio instanceof HTMLAudioElement) {
      setCurrentAudio(audio);
      audio.play().catch(() => setIsSpeaking(false));
      audio.onended = () => {
        setIsSpeaking(false);
        setCurrentAudio(null);
      };
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final Gift Deed Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f1f5f9' }}>
      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Details</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print PDF</button>
        </div>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>GIFT DEED</h1>
        <div style={{ whiteSpace: 'pre-line', lineHeight: '2.0', fontSize: '18px', textAlign: 'justify' }}>
          {translatedContent || "Generating Document..."}
        </div>
        
        <div style={signatureSection}>
          <div style={{ flex: 1 }}><p><strong>WITNESSES:</strong></p><p>1. ________</p><p>2. ________</p></div>
          <div style={{ flex: 1, textAlign: 'right' }}><p><strong>DONOR</strong></p><p style={{ marginTop: '40px' }}><strong>DONEE</strong></p></div>
        </div>
      </div>
      <style jsx global>{` @media print { .no-print { display: none !important; } } `}</style>
    </div>
  );
}

const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' };
const navWrapper = { maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', color: 'white', backgroundColor: '#1e293b', cursor: 'pointer', fontWeight: 'bold' as const };
const signatureSection = { marginTop: '60px', display: 'flex', justifyContent: 'space-between' };