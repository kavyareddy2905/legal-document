"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORTING THE MISSING UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

interface PlotData {
  day: string; month: string; year: string; place: string;
  vendorName: string; vendorRelation: string; vendorFather: string;
  vendorAge: string; vendorOcc: string; vendorAddress: string;
  vendeeName: string; vendeeRelation: string; vendeeFather: string;
  vendeeAge: string; vendeeOcc: string; vendeeAddress: string;
  plotNo: string; surveyNo: string; areaSqYds: string;
  saleDeedNo: string; regYear: string; sroOffice: string;
  totalPrice: string; priceWords: string; advanceAmount: string;
  advanceDate: string; balanceDays: string;
  north: string; south: string; east: string; west: string;
}

export default function AgreementPlotDraft() {
  const router = useRouter();
  const { lang } = useLanguage(); // Feature: Language Context
  const [data, setData] = useState<PlotData | null>(null);
  const [translatedContent, setTranslatedContent] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('agreementPlotData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]);

  const handleTranslation = async (formData: PlotData) => {
    // THIS IS YOUR COMPLETE ORIGINAL CONTENT - UNCHANGED
    const fullEnglishDraft = `
      AGREEMENT OF SALE (PLOT)
      THIS AGREEMENT OF SALE is made and executed on this ${formData.day} day of ${formData.month}, ${formData.year}, at ${formData.place}, BY AND BETWEEN:
      
      ${formData.vendorName} ${formData.vendorRelation} ${formData.vendorFather}, AGED ${formData.vendorAge} YEARS, OCCUPATION: ${formData.vendorOcc}, R/O ${formData.vendorAddress}. (Hereinafter called the VENDOR) of the first part.
      
      IN FAVOUR OF
      
      ${formData.vendeeName} ${formData.vendeeRelation} ${formData.vendeeFather}, AGED ${formData.vendeeAge} YEARS, OCCUPATION: ${formData.vendeeOcc}, R/O ${formData.vendeeAddress}. (Hereinafter called the VENDEE) of the Second part.
      
      WHEREAS: The VENDOR is the absolute owner and possessor of Plot No ${formData.plotNo}, in Survey No ${formData.surveyNo}, admeasuring an area of ${formData.areaSqYds} Sq.Yards., Situated at ${formData.sroOffice}. Vide Regd. Sale Deed Doct.No. ${formData.saleDeedNo}/${formData.regYear}, Regd. at S.R.O. ${formData.sroOffice}.
      
      AND WHEREAS the VENDOR has agreed to sell the property for a total consideration of Rs. ${formData.totalPrice}/- (${formData.priceWords} ONLY).
      
      NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:
      
      1. SALE CONSIDERATION: The VENDEE has paid the advance amount of Rs. ${formData.advanceAmount}/- on ${formData.advanceDate}. The balance amount will be paid within ${formData.balanceDays} days.
      
      2. POSSESSION: The VENDOR agrees to deliver vacant physical possession upon final registration.
      
      3. STATUTORY DUES: All taxes and charges shall be cleared by the VENDOR up to the date of registration.
      
      SCHEDULE OF THE PROPERTY: Plot No ${formData.plotNo}, Survey No ${formData.surveyNo}, situated at ${formData.sroOffice}.
      
      BOUNDARIES: NORTH: ${formData.north}, SOUTH: ${formData.south}, EAST: ${formData.east}, WEST: ${formData.west}.
    `;

    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      // Feature: Translation API Integration
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  // Feature: High-Quality Text-to-Speech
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

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div className="no-print" style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>

      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtnStyle}>← Back to Form</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* Feature: Speak Button */}
          <button onClick={handleListen} style={{ ...navBtnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? 'Stop Listening' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtnStyle, backgroundColor: '#3b82f6' }}>Print Final Document</button>
        </div>
      </div>

      <div style={documentSheetStyle}>
        {/* The entire content now replaces itself with the translation */}
        <div style={legalBodyStyle}>
          {translatedContent || "Generating Draft..."}
        </div>

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDEE</strong></p></div>
        </div>
      </div>

      <style jsx global>{`
        @media print { .no-print { display: none !important; } }
      `}</style>
    </div>
  );
}

const navWrapper = { maxWidth: '900px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif", whiteSpace: 'pre-line' };
const legalBodyStyle = { lineHeight: '2.0', textAlign: 'justify' as const, color: '#000', fontSize: '15px' };
const navBtnStyle = { padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };