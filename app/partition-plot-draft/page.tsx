"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

interface PartitionData {
  execDay?: string; execPlace?: string;
  p1Name?: string; p1Father?: string; p1Age?: string; p1Occ?: string; p1Address?: string; p1Aadhar?: string;
  p2Name?: string; p2Father?: string; p2Age?: string; p2Occ?: string; p2Address?: string; p2Aadhar?: string;
  p3Name?: string; p3Father?: string; p3Age?: string; p3Occ?: string; p3Address?: string; p3Aadhar?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  docNo?: string; docYear?: string; sroOffice?: string;
  totalMarketValue?: string; share1Value?: string; share2Value?: string; share3Value?: string;
  aNorth?: string; aSouth?: string; aEast?: string; aWest?: string;
  bNorth?: string; bSouth?: string; bEast?: string; bWest?: string;
  cNorth?: string; cSouth?: string; cEast?: string; cWest?: string;
}

export default function PartitionPlotDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<PartitionData | null>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('partitionPlotData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]);

  const handleTranslation = async (formData: PartitionData) => {
    // REMOVED BLANKS: Replaced all underscores with empty strings or default text
    const fullEnglishDraft = `
      PARTITION DEED
      THIS DEED OF PARTITION is made and executed on this the ${formData.execDay || ""} day of OCTOBER, 2025 at ${formData.execPlace || ""} by and between:
      
      Mr/Mrs ${formData.p1Name || ""} S/O ${formData.p1Father || ""}, AGED ${formData.p1Age || ""} YEARS, OCCUPATION: ${formData.p1Occ || ""}, R/O ${formData.p1Address || ""}. AADHAR NO.${formData.p1Aadhar || ""}. (FIRST PARTY).
      
      AND
      
      Mr/Mrs ${formData.p2Name || ""} S/O ${formData.p2Father || ""}, AGED ${formData.p2Age || ""} YEARS, OCCUPATION: ${formData.p2Occ || ""}, R/O ${formData.p2Address || ""}. AADHAR NO.${formData.p2Aadhar || ""}. (SECOND PARTY).
      
      AND
      
      Mr/Mrs ${formData.p3Name || ""} S/O ${formData.p3Father || ""}, AGED ${formData.p3Age || ""} YEARS, OCCUPATION: ${formData.p3Occ || ""}, R/O ${formData.p3Address || ""}. AADHAR NO.${formData.p3Aadhar || ""}. (THIRD PARTY).
      
      WHEREAS the said Parties jointly purchased Open Plot bearing No.${formData.plotNo || ""}, in Sy.No.${formData.surveyNo || ""}, admeasuring ${formData.areaSqYds || ""} Sq.yards, Situated at ${formData.situation || ""}, Vide Registered Sale Deed Doct.No.${formData.docNo || ""}/${formData.docYear || ""}, registered at S.R.O. ${formData.sroOffice || ""}.
      
      WHEREAS the parties have mutually agreed to partition their joint property into Schedule A, B and C. 
      
      NOW THIS DEED WITNESSETH:
      The Present Market Value of the Properties mentioned in this deed is Rs.${formData.totalMarketValue || ""}/-. The value of the separated shares is fixed for the purpose of Stamp duty and Registration.
      
      Schedules:
      A schedule (FIRST PARTY): Plot No.${formData.plotNo || ""}, Sy.No.${formData.surveyNo || ""}, admeasuring ${formData.areaSqYds || ""} Sq.yards. BOUNDARIES: NORTH: ${formData.aNorth || ""}, SOUTH: ${formData.aSouth || ""}, EAST: ${formData.aEast || ""}, WEST: ${formData.aWest || ""}.
      
      B schedule (SECOND PARTY): Plot No.${formData.plotNo || ""}, Sy.No.${formData.surveyNo || ""}, admeasuring ${formData.areaSqYds || ""} Sq.yards. BOUNDARIES: NORTH: ${formData.bNorth || ""}, SOUTH: ${formData.bSouth || ""}, EAST: ${formData.aEast || ""}, WEST: ${formData.aWest || ""}.
      
      C schedule (THIRD PARTY): Plot No.${formData.plotNo || ""}, Sy.No.${formData.surveyNo || ""}, admeasuring ${formData.areaSqYds || ""} Sq.yards. BOUNDARIES: NORTH: ${formData.cNorth || ""}, SOUTH: ${formData.cSouth || ""}, EAST: ${formData.cEast || ""}, WEST: ${formData.cWest || ""}.
      
      IN WITNESS WHEREOF the parties have signed this partition deed after understanding the contents.
    `;

    if (lang === 'en') {
      setTranslatedBody(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedBody(translated);
    }
  };

  const handleListen = async () => {
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    // Maps state to official Google voice codes
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
    
    // STABLE FIX: Strict check ensures audio works correctly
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

  if (!data) return <div style={{ padding: '100px', textAlign: 'center' }}>Loading Partition Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px' }}>
      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Details</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
        </div>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>PARTITION DEED</h1>
        <div style={{ lineHeight: '2.0', textAlign: 'justify', fontSize: '18px', whiteSpace: 'pre-line', color: '#000' }}>
          {translatedBody || "Generating Document..."}
        </div>
        
        <div style={signatureSection}>
          <div style={{ flex: 1 }}>
            <p><strong>WITNESSES:</strong></p>
            <p style={{ marginTop: '40px' }}>1. ____________________</p>
            <p style={{ marginTop: '40px' }}>2. ____________________</p>
          </div>
          <div style={{ flex: 1, textAlign: 'right' }}>
            <p style={{ marginBottom: '30px' }}><strong>FIRST PARTY</strong></p>
            <p style={{ marginBottom: '30px' }}><strong>SECOND PARTY</strong></p>
            <p><strong>THIRD PARTY</strong></p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print { .no-print { display: none !important; } body { background-color: white !important; } }
      `}</style>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '26px', marginBottom: '40px' };
const navWrapper = { maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '12px 24px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' as const };
const signatureSection = { marginTop: '80px', display: 'flex', justifyContent: 'space-between' };