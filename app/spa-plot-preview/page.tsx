"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION & VOICE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';
import { Volume2 } from 'lucide-react';

export default function SPAPlotPreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("SPECIAL POWER OF ATTORNEY");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    Know all men by these presents that I, ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. PRESENTLY RESIDING AT _______________________________.

    Do hereby nominate, constitute and appoint: ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.

    As my true and lawful attorney on my name and on my behalf to do the following acts.

    WHEREAS: the Executant i.e., the Principal is the absolute Owner of the ALL THAT THE Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.

    and morefully described in the schedule hereto. Having Purchased the Same Vide a Regd.Sale Deed Doct.No.________/________, Regd.at..S.R.O. _______ and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.

    WHEREAS: I am staying presently at _______________________________________________ and unable to come to Registration of transactions to the Registrars Office Bhongir.

    As such I am unable to go over to the Registration office Bhongir, whenever called for, for admission of any deed or deeds and as such I have appointed the above said attorney to act in my name and on my behalf as follows:-

    SCHEDULE OF THE PROPERTY: ALL THAT THE Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.

    BOUNDARIES AS FOLLOWS: NORTH:________, SOUTH:________, EAST:________, WEST:________.

    To admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________ and to present the same for registration before the registering authority and to admit execution of the same on my behalf.

    In Witness Whereof I have signed this Power of Attorney on this the ____ day of ___________, _________, in the presence of the following witnesses:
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
    // Voice selection based on global language
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover' }}></div>
      <div style={previewSheet}>
        
        {/* Navigation & Tools Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.push('/plot-details')} style={backBtn}>
             ← {t.backToSelection || "Back to Selection"}
          </button>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button 
              onClick={handleListen}
              style={{ ...backBtn, backgroundColor: isSpeaking ? '#ef4444' : '#f8fafc', color: isSpeaking ? 'white' : '#475569', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Volume2 size={18} /> {isSpeaking ? "STOP" : (t.readAloud || "Listen (TTS)")}
            </button>
            <LanguageSwitcher />
          </div>
        </div>

        <h1 style={headerStyle}>{translatedTitle}</h1>
        
        <div style={{ ...legalBody, whiteSpace: 'pre-line' }}>
          {/* Dynamic Translated Content */}
          {translatedBody}
        </div>
        
        <button onClick={() => router.push('/spa-plot-form')} style={proceedBtn}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}

const previewSheet = { backgroundColor: 'white', padding: '60px', maxWidth: '850px', margin: '0 auto', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '30px' };
const legalBody = { lineHeight: '2.0', textAlign: 'justify' as const, fontSize: '15px' };
const backBtn = { padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold', color: '#475569' };
const proceedBtn = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };