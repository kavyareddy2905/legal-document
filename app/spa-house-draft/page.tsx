"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC & UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

// 1. INTERFACE: Strictly defines all expected form data keys
interface SPAHouseData {
  eName?: string; eRelType?: string; eRelName?: string; eAge?: string; eOcc?: string; 
  eAdd?: string; eAadhar?: string; eCurrentAdd?: string;
  aName?: string; aRelType?: string; aRelName?: string; aAge?: string; aOcc?: string; 
  aAdd?: string; aAadhar?: string;
  hNo?: string; consistOf?: string; roofArea?: string; situatedAt?: string; 
  sqYards?: string; sroOffice?: string;
  prevDoc?: string; prevYear?: string;
  tName?: string; tRelType?: string; tRelName?: string; tAge?: string; tOcc?: string; 
  tAdd?: string; tAadhar?: string;
}

export default function SPAHouseDraft() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { lang } = useLanguage();
  const [data, setData] = useState<SPAHouseData | null>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 2. DATA RETRIEVAL: Pulls data from the form session
    const savedData = localStorage.getItem('spaHouseData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setData(parsedData);
      handleTranslation(parsedData);
    }
  }, [lang]);

  const handleTranslation = async (formData: SPAHouseData) => {
    // 3. COMPLETE UNABRIDGED LEGAL CONTENT (MATCHES PREVIEW EXACTLY)
    const fullEnglishDraft = `
      SPECIAL POWER OF ATTORNEY
      
      Know all men by these presents that I, Mr/Mrs ${formData.eName || "[NAME]"} ${formData.eRelType || "S/O"} ${formData.eRelName || "[RELATION NAME]"}, AGED ${formData.eAge || "[AGE]"} YEARS, OCCUPATION: ${formData.eOcc || "[OCCUPATION]"}, R/O H.NO. ${formData.eAdd || "[PERMANENT ADDRESS]"}, AADHAR NO. ${formData.eAadhar || "[AADHAR NUMBER]"}. PRESENTLY RESIDING AT ${formData.eCurrentAdd || "[CURRENT ADDRESS]"}.
      
      Do hereby nominate, constitute and appoint: Mr/Mrs ${formData.aName || "[ATTORNEY NAME]"} ${formData.aRelType || "S/O"} ${formData.aRelName || "[ATTORNEY RELATION]"}, AGED ${formData.aAge || "[AGE]"} YEARS, OCCUPATION: ${formData.aOcc || "[OCCUPATION]"}, R/O H.NO. ${formData.aAdd || "[ATTORNEY ADDRESS]"}. AADHAR NO. ${formData.aAadhar || "[ATTORNEY AADHAR]"}.
      
      As my true and lawful attorney on my name and on my behalf to do the following acts. Contd..2-2
      
      WHEREAS the Executant i.e., the Principal is the absolute Owner of the House Bearing No. ${formData.hNo || "[HOUSE NUMBER]"}, Consisting of ${formData.consistOf || "[BUILDING DETAILS]"}, in all admeasuring an area of ${formData.sqYards || "[AREA]"} Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C. Roof area ${formData.roofArea || "[ROOF AREA]"} Sft., Situated at ${formData.situatedAt || "[LOCATION]"}.
      
      Vide Regd. Sale Deed Doct.No. ${formData.prevDoc || "[DOC NO]"}/${formData.prevYear || "[YEAR]"}, Regd. at S.R.O. ${formData.sroOffice || "[SRO OFFICE]"} and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.
      
      Whereas I am staying presently at ${formData.eCurrentAdd || "[PRESENT LOCATION]"} and unable to come to Registration of transactions to the Registrars Office ${formData.sroOffice || "[OFFICE]"}.
      
      As such I have appointed the above said attorney to act in my name and on my behalf to admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs ${formData.tName || "[PARTY NAME]"} ${formData.tRelType || "S/O"} ${formData.tRelName || "[PARTY RELATION]"}, AGED ${formData.tAge || "[AGE]"} YEARS, OCCUPATION: ${formData.tOcc || "[OCCUPATION]"}, R/O H.NO. ${formData.tAdd || "[PARTY ADDRESS]"}. AADHAR NO. ${formData.tAadhar || "[PARTY AADHAR]"}.
      
      and to present the same for registration before the registering authority and to admit execution of the same on my behalf. Contd..3-3
    `;

    if (lang === 'en') {
      setTranslatedBody(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedBody(translated);
    }
  };

  // 4. TEXT-TO-SPEECH FEATURE (STABLE FIX)
  const handleListen = async () => {
    // STOP LOGIC: Pauses and resets if button is clicked while playing
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    
    // FETCH AUDIO FROM GOOGLE CLOUD
    const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
    
    // INSTANCE CHECK: Fixes "trace" errors and ensures stability
    if (audio instanceof HTMLAudioElement) {
      setCurrentAudio(audio);
      audio.play();
      audio.onended = () => {
        setIsSpeaking(false);
        setCurrentAudio(null);
      };
    } else {
      setIsSpeaking(false);
      alert("Voice service not active. Check API and Billing settings.");
    }
  };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading SPA Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      
      <div className="no-print" style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Back to Form</button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...navBtnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop Listening' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#10b981' }}>Print Document</button>
        </div>
      </div>

      <div style={documentSheetStyle}>
        <div style={{ ...legalBodyStyle, whiteSpace: 'pre-line' }}>
            {translatedBody || "Processing Legal Draft..."}
        </div>

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>WITNESS</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>SIGNATURE OF PRINCIPAL</strong></p></div>
        </div>
      </div>

      <style jsx global>{`
        @media print { .no-print { display: none !important; } }
      `}</style>
    </div>
  );
}

// STYLES
const navWrapper = { maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '20px' };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', color: 'white', backgroundColor: '#1e293b', cursor: 'pointer', fontWeight: 'bold' as const };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };