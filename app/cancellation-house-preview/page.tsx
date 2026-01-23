"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';

export default function CancellationHousePreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("DEED OF REVOCATION");

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    This deed of REVOCATION is made and executed this ____ day of __________, 2025, By and between:-
    
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter Called the FIRST PARTY)
    
    IN FAVOUR OF
    
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter Called the SECOND PARTY)
    
    WHEREAS by a deed of sale dated ___ day of __________ executed between the same parties who are parties to this deed of REVOCATION and in the same order which was registered Doct.No.______/______ at S.R.O. Bhongir (hereinafter called the Principal Deed).
    
    WHEREAS the VENDEE did not actually pay the consideration amount the FIRST PARTY despite repeated request... hence as a lost resort the FIRST PARTY hereby decided to cancel the Doct.No.______/______________ forthwith.
    
    WHEREAS the property stands on the name of the FIRST PARTY in the Municipal records... it has been paying the taxes ever since. Original document in custody of FIRST PARTY.
    
    NOW THEREFORE THIS DEED OF REVOCATION WITNESSES AS FOLLOWS:
    
    The FIRST PARTY hereby cancel and null and Void the Principal deed... FIRST PARTY has not received any consideration for this REVOCATION... FIRST PARTY willingly agrees to cancel the sale deed.
    
    SCHEDULE OF THE PROPERTY: House No.____________, Consisting of _________________________________, area of ____ Sq.Yards., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.
    
    BOUNDARIES: NORTH:________, SOUTH:________, EAST:________, WEST:________.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("DEED OF REVOCATION", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        setTranslatedTitle("DEED OF REVOCATION");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  const proceedBtnStyle = { 
    width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', 
    border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', 
    cursor: 'pointer', marginTop: '30px' 
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        {/* 5. ADD THE LANGUAGE SWITCHER AT THE TOP */}
        <LanguageSwitcher />

        <button onClick={() => router.push('/house-details')} style={{ marginBottom: '20px', padding: '8px 15px', cursor: 'pointer', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#f8fafc', fontWeight: 'bold' }}>
          ← {t.backToSelection || "Back to Selection"}
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>
          {translatedTitle}
        </h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px', whiteSpace: 'pre-line' }}>
          {/* 6. DYNAMIC CONTENT DISPLAY */}
          {translatedBody}
        </div>

        <button onClick={() => router.push('/cancellation-house-form')} style={proceedBtnStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}