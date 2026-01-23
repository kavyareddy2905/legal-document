"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION & VOICE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';
import { Volume2 } from 'lucide-react';

export default function PartitionPlotPreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("PARTITION DEED");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    THIS DEED OF PARTITION is made and executed on this the ____ day of OCTOBER, 2025 at _________ by and between:
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (hereinafter called as the FIRST PARTY) of the First Part.
    
    AND
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the SECOND PARTY) of the Second Part.
    
    AND
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the THIRD PARTY) of the Third Part.
    
    The terms FIRST PARTY SECOND PARTY and THIRD PARTY unless the context otherwise provide shall mean and include their heirs and successors.
    
    AND WHEREAS the said Parties No.1, 2 and 3 had jointly purchased Open Plot bearing No._____, in Sy.No.____, admeasuring an extent of ____ Sq.yards., or equivalent to _______ Sq.Mtrs., Situated at ________________________________, Vide a Registered Sale Deed Doct.No._____/________, registered at S.R.O.Bhongir and since then the Parties are in the possession and absolute enjoyment thereof.
    
    Whereas above said First party and Second Party are the Undivided Share Holders. And whereas the above said Parties now partitioned the said Plot mentioned in Schedule A, B and C hereunder. That the Schedule A, B and C Properties Situated at __________________________________.
    
    And whereas differences and disputes have arisen between above said Parties and the Parties to this deed have mutually settled their disputes and differences and agreed to partition their jointly property into the schedule mentioned partition into the schedule mentioned A, B and C Properties in Three shares and allotted them to the respective parties on the following terms and conditions.
    
    NOW THIS DEED WITNESSETH AS FOLLOWS: That in pursuance of the said agreement and the above said parties have made schedule mentioned properties into Three shares and measured them and fixed the boundaries as per the measurements and shares.
    
    That the Present Market Value of the Properties mentioned in this deed are of the value of Rs.__________/- and the each separated 1st share of Rs.___________/- and 2nd share of Rs._____________/-, value of the separated share is Rs._______________/- for the purpose of Stamp duty and Registration.
    
    That the Schedule mentioned A and B Properties are allotted to the First Party and Second Party respectively. That the Properties shall heretofore belong absolutely to the respective parties. That the Value of the each share shown in the Schedule A and B are in view of their Market value, fertility and convenience.
    
    Hence none of the parties are at liberty to question the partition and also shall not ask for the reopening of the partition at any time. That the FIRST PARTY and SECOND PARTY mutually agreed that they shall cause and execute all such acts and deeds necessary for getting perfect right, title over their respective shares.
    
    That the FIRST PARTY and SECOND PARTY have taken possession of their respective schedule mentioned properties i.e. A Schedule Property by: Sri _________________, and B Schedule Property by: _______________________.
    
    SCHEDULES:
    A schedule Property belongs to FIRST PARTY: All that the Open Plot bearing No._____, in Sy.No._____, admeasuring an extent of ________ Sq.yards. BOUNDARIES: NORTH :: SOUTH :: EAST :: WEST.
    
    B schedule Property belongs to SECOND PARTY: All that the Open Plot bearing No._____, in Sy.No._____, admeasuring an extent of ________ Sq.yards. BOUNDARIES: NORTH :: SOUTH :: EAST :: WEST.
    
    C schedule Property belongs to THIRD PARTY: All that the Open Plot bearing No._____, in Sy.No._____, admeasuring an extent of ________ Sq.yards. BOUNDARIES: NORTH :: SOUTH :: EAST :: WEST.
    
    The Plot mentioned in the document is not assigned lands. The Property does not belongs to Mortgage to Govt.
    
    IN WITNESS WHEREOF the parties of this PARTITION DEED after having understood the contents Understood them well and signed this deed.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("PARTITION DEED", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        setTranslatedTitle("PARTITION DEED");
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
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      <div style={docSheetStyle}>
        {/* Navigation & Tools Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
            ← {t.backToSelection || "Back to Plot Details"}
          </button>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button 
              onClick={handleListen}
              style={{ ...backBtnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#f8fafc', color: isSpeaking ? 'white' : '#475569', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Volume2 size={18} /> {isSpeaking ? "STOP" : (t.readAloud || "Listen (TTS)")}
            </button>
            <LanguageSwitcher />
          </div>
        </div>

        <h1 style={headerStyle}>{translatedTitle}</h1>
        
        <div style={{ ...legalTextStyle, whiteSpace: 'pre-line' }}>
          {translatedBody}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <div>
              <p><strong>WITNESSESS:</strong></p>
              <p>1. __________________</p>
              <p>2. __________________</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p><strong>FIRST PARTY:</strong> </p>
              <p><strong>SECOND PARTY:</strong> </p>
              <p><strong>THIRD PARTY:</strong> </p>
            </div>
          </div>
        </div>

        <button onClick={() => router.push('/partition-plot-form')} style={proceedBtnStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}

// Styling Constants
const docSheetStyle: React.CSSProperties = { backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '60px', maxWidth: '900px', margin: '20px auto', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', Times, serif" };
const headerStyle: React.CSSProperties = { textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '40px' };
const legalTextStyle: React.CSSProperties = { lineHeight: '2.0', color: '#1e293b', textAlign: 'justify', fontSize: '15px' };
const backBtnStyle: React.CSSProperties = { padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold', color: '#475569' };
const proceedBtnStyle: React.CSSProperties = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '40px', fontSize: '16px' };