"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION & VOICE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';
import { Volume2 } from 'lucide-react';

export default function SPAHousePreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("SPECIAL POWER OF ATTORNEY");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    Know all men by these presents that I, Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. PRESENTLY RESIDING AT _______________________________.

    Do hereby nominate, constitute and appoint: Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.

    As my true and lawful attorney on my name and on my behalf to do the following acts. Contd..2-2

    WHEREAS the Executant i.e., the Principal is the absolute Owner of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.

    Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________ and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.

    Whereas I am staying presently at _______________________________________________ and unable to come to Registration of transactions to the Registrars Office Bhongir.

    As such I have appointed the above said attorney to act in my name and on my behalf to admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.

    and to present the same for registration before the registering authority and to admit execution of the same on my behalf. Contd..3-3
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("SPECIAL POWER OF ATTORNEY", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        setTranslatedTitle("SPECIAL POWER OF ATTORNEY");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  // 5. TEXT TO SPEECH LOGIC
  const handleListen = () => {
    const synth = window.speechSynthesis;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(translatedBody);
    // Dynamic voice language based on selection
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  const buttonStyle = { 
    width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', 
    border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', 
    cursor: 'pointer', marginTop: '30px' 
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        {/* Navigation & Tools Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.push('/house-details')} style={{ padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#64748b' }}>
            ← {t.backToSelection || "Back to Selection"}
          </button>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button 
              onClick={handleListen}
              style={{ padding: '8px 15px', borderRadius: '8px', border: '1px solid #cbd5e1', cursor: 'pointer', backgroundColor: isSpeaking ? '#ef4444' : '#f8fafc', color: isSpeaking ? 'white' : '#64748b', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}
            >
              <Volume2 size={18} /> {isSpeaking ? "STOP" : (t.readAloud || "Listen (TTS)")}
            </button>
            <LanguageSwitcher />
          </div>
        </div>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>
          {translatedTitle}
        </h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px', whiteSpace: 'pre-line' }}>
          {/* Dynamic Translated Body */}
          {translatedBody}
        </div>

        <button onClick={() => router.push('/spa-house-form')} style={buttonStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}