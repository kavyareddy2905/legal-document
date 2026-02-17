"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function CancellationHouseDraft() {
  const router = useRouter();
  const { lang } = useLanguage(); // This comes from your LanguageContext
  const [data, setData] = useState<any>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  // 1. WATCH THE LANGUAGE STATE
  useEffect(() => {
    const saved = localStorage.getItem('cancellationHouseData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      // Trigger translation every time 'lang' changes
      runTranslation(parsed, lang); 
    }
  }, [lang]); // CRITICAL: This MUST include lang

  const runTranslation = async (formData: any, targetLang: string) => {
    setIsTranslating(true);
    
    // The Template (No Blanks)
    const englishDraft = `DEED OF REVOCATION
    This deed is executed on ${formData.execDay || ""} ${formData.execMonth || ""} ${formData.execYear || ""}.
    FIRST PARTY: ${formData.pName || ""} ${formData.pRelType || ""} ${formData.pRelName || ""}, R/O ${formData.pAdd || ""}.
    SECOND PARTY: ${formData.aName || ""} ${formData.aRelType || ""} ${formData.aRelName || ""}, R/O ${formData.aAdd || ""}.
    
    The Principal Deed No: ${formData.prevDocNo || ""} / ${formData.prevYear || ""} registered at SRO ${formData.sroOffice || ""} is hereby cancelled.
    The FIRST PARTY remains the owner of House No: ${formData.hNo || ""} situated at ${formData.situatedAt || ""}.`;

    if (targetLang === 'en') {
      setTranslatedBody(englishDraft);
    } else {
      // 2. CALL TRANSLATION UTILITY
      const result = await translateText(englishDraft, targetLang);
      setTranslatedBody(result);
    }
    setIsTranslating(false);
  };

  const handleListen = async () => {
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const voiceMap: any = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
    
    if (audio instanceof HTMLAudioElement) {
      setCurrentAudio(audio);
      audio.play().catch(() => setIsSpeaking(false));
      audio.onended = () => setIsSpeaking(false);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{textAlign:'center', padding:'50px'}}>Loading Data...</div>;

  return (
    <div style={{ padding: '40px', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.back()} style={btnStyle}>← Back</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...btnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1', color: 'white' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen'}
          </button>
          <button onClick={() => window.print()} style={{ ...btnStyle, backgroundColor: '#3b82f6', color: 'white' }}>🖨️ Print</button>
        </div>
      </div>

      <div style={docStyle}>
        <h2 style={{ textAlign: 'center', textDecoration: 'underline' }}>DEED OF REVOCATION</h2>
        <div style={{ whiteSpace: 'pre-line', marginTop: '30px' }}>
          {isTranslating ? "Translating to " + lang.toUpperCase() + "..." : translatedBody}
        </div>
      </div>
    </div>
  );
}

const btnStyle = { padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', border: '1px solid #ddd', fontWeight: 'bold' as const };
const docStyle = { backgroundColor: 'white', padding: '60px', maxWidth: '800px', margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '18px', lineHeight: '2' };