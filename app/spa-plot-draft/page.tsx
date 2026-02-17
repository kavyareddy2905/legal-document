"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION & VOICE UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

// UPDATED INTERFACE: Matches exactly with your SPAPlotForm field names
interface SPAData {
  execName?: string; execRelation?: string; execFather?: string; execAge?: string; 
  execOcc?: string; execAddress?: string; execAadhar?: string; execPresentAddress?: string;
  attName?: string; attRelation?: string; attFather?: string; attAge?: string; 
  attOcc?: string; attAddress?: string; attAadhar?: string;
  plotNo?: string; surveyNo?: string; areaSqYds?: string; areaSqMtrs?: string; situation?: string;
  saleDeedNo?: string; saleDeedYear?: string; sroOffice?: string;
  north?: string; south?: string; east?: string; west?: string;
  buyerName?: string; buyerRelation?: string; buyerFather?: string; 
  buyerAge?: string; buyerOcc?: string; buyerAddress?: string; buyerAadhar?: string;
  execDay?: string; execMonth?: string; execYear?: string;
}

export default function SPAPlotDraft() {
  const router = useRouter();
  const { lang } = useLanguage(); // 2. GET CURRENT LANGUAGE
  const [data, setData] = useState<SPAData | null>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('spaPlotData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]); // Re-translate if user changes language

  const handleTranslation = async (formData: SPAData) => {
    // 3. FULL UNABRIDGED CONTENT FROM PREVIEW WITH FILLED BLANKS
    const fullEnglishDraft = `
      SPECIAL POWER OF ATTORNEY
      
      Know all men by these presents that I, ${formData.execName || "________________"} ${formData.execRelation || "S/O"} ${formData.execFather || "________________"}, AGED ${formData.execAge || "___"} YEARS, OCCUPATION: ${formData.execOcc || "________________"}, R/O ${formData.execAddress || "________________"}. AADHAR NO.${formData.execAadhar || "________________"}. PRESENTLY RESIDING AT ${formData.execPresentAddress || "________________"}.

      Do hereby nominate, constitute and appoint: ${formData.attName || "________________"} ${formData.attRelation || "S/O"} ${formData.attFather || "________________"}, AGED ${formData.attAge || "___"} YEARS, OCCUPATION: ${formData.attOcc || "________________"}, R/O H.NO.${formData.attAddress || "________________"}. AADHAR NO.${formData.attAadhar || "________________"}.

      As my true and lawful attorney on my name and on my behalf to do the following acts.

      WHEREAS: the Executant i.e., the Principal is the absolute Owner of the ALL THAT THE Open Plot bearing No.${formData.plotNo || "____"}, in Sy.No.${formData.surveyNo || "____"}, admeasuring an area of ${formData.areaSqYds || "____"} Sq.Yards or equivalent to ${formData.areaSqMtrs || "____"} Sq.meters, Situated at ${formData.situation || "________________"}.

      and morefully described in the schedule hereto. Having Purchased the Same Vide a Regd.Sale Deed Doct.No.${formData.saleDeedNo || "____"}/${formData.saleDeedYear || "____"}, Regd.at..S.R.O. ${formData.sroOffice || "_________"} and since then the Executant i.e., the Principal is in the possession and absolute enjoyment thereof.

      WHEREAS: I am staying presently at ${formData.execPresentAddress || "________________"} and unable to come to Registration of transactions to the Registrars Office Bhongir.

      As such I am unable to go over to the Registration office Bhongir, whenever called for, for admission of any deed or deeds and as such I have appointed the above said attorney to act in my name and on my behalf as follows:-

      SCHEDULE OF THE PROPERTY: ALL THAT THE Open Plot bearing No.${formData.plotNo || "____"}, in Sy.No.${formData.surveyNo || "____"}, admeasuring an area of ${formData.areaSqYds || "____"} Sq.Yards or equivalent to ${formData.areaSqMtrs || "____"} Sq.meters, Situated at ${formData.situation || "________________"}.

      BOUNDARIES AS FOLLOWS: NORTH: ${formData.north || "________"}, SOUTH: ${formData.south || "________"}, EAST: ${formData.east || "________"}, WEST: ${formData.west || "________"}.

      To admit execution of Sale Deed which is executed by me or to be executed by Mr/Mrs ${formData.buyerName || "________________"} ${formData.buyerRelation || "S/O"} ${formData.buyerFather || "________________"}, AGED ${formData.buyerAge || "___"} YEARS, OCCUPATION: ${formData.buyerOcc || "________________"}, R/O H.NO.${formData.buyerAddress || "________________"}. AADHAR NO.${formData.buyerAadhar || "________________"} and to present the same for registration before the registering authority and to admit execution of the same on my behalf.

      In Witness Whereof I have signed this Power of Attorney on this the ${formData.execDay || "____"} day of ${formData.execMonth || "__________"}, ${formData.execYear || "2025"}, in the presence of the following witnesses:
    `;

    if (lang === 'en') {
      setTranslatedBody(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedBody(translated);
    }
  };

  // 4. TEXT TO SPEECH (STABLE IMPLEMENTATION)
  const handleListen = async () => {
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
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
    }
  };

  if (!data) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Final SPA Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Form</button>
        <div style={{ display: 'flex', gap: '10px' }}>
           <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981' }}>Print to PDF</button>
        </div>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>SPECIAL POWER OF ATTORNEY</h1>
        <div style={{ lineHeight: '2.0', textAlign: 'justify', fontSize: '18px', whiteSpace: 'pre-line' }}>
          {translatedBody || "Generating Draft..."}
        </div>
        
        <div style={signatureSection}>
          <div style={{ flex: 1 }}>
            <p><strong>WITNESSES:</strong></p>
            <p style={{ marginTop: '20px' }}>1. ____________________</p>
            <p style={{ marginTop: '20px' }}>2. ____________________</p>
          </div>
          <div style={{ flex: 1, textAlign: 'right' }}>
            <p style={{ marginTop: '40px' }}><strong>EXECUTANT / PRINCIPAL</strong></p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background-color: white !important; }
        }
      `}</style>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', fontFamily: "'Times New Roman', serif", boxShadow: '0 10px 40px rgba(0,0,0,0.1)', color: '#000' };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' };
const navWrapper = { maxWidth: '850px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: 'white', cursor: 'pointer', fontWeight: 'bold' as const };
const signatureSection = { marginTop: '60px', display: 'flex', justifyContent: 'space-between' };