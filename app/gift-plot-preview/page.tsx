"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';

export default function GiftPlotPreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("GIFT DEED");

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    THIS DEED of GIFT is made and executed on this ____ day of _______, ______, by and between:-
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the DONOR) of the first party.
    
    IN FAVOUR OF
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the DONEE) of the Second part.
    
    WHEREAS the DONOR are the absolute Owner of the Open Plot bearing No.____, in Sy.No.____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    
    and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No._________/__________, at S.R.O._________, and since then the DONOR is in the possession and absolute enjoyment thereof.
    
    AND Whereas the DONEE is DONOR ___________. The DONOR have got great natural love and affection for the said DONEE and the Donor desirous of making a Deed of gift in favour of Donee.
    
    NOW THIS DEED OF GIFT WITNESSETH AS FOLLOWS:
    1. That is consideration of natural love and affection for the said DONEE the DONOR conveys unto the DONEE, the schedule mentioned property absolutely forever.
    2. That the DONOR further conveys and assigns unto the DONEE the schedule mentioned property with all rights, Title, Interest, Privileges, appurtenances, easements, ways and all other rights whatsoever there to have and to hold the same absolutely forever.
    3. That the DONOR have delivered physical possession of the schedule mentioned property to the DONEE.
    4. That the DONOR hereby declares that the schedule mentioned property is free from all encumbrances, charges, liens and equities etc.
    5. That the DONEE shall has full power to sell, Mortgage, charge lease or otherwise dispose all are any part of the property.
    6. That the DONEE shall has a right to get the property mutated in the municipal/ Revenue records by virtue of this GIFT of Deed.
    7. That the DONEE has accepted this Deed of GIFT and has entered into the possession of the Schedule mentioned property.
    
    SCHEDULE OF THE PROPERTY: ALL THAT THE Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    
    BOUNDRIES AS FOLLOWS: NORTH:________, SOUTH:________, EAST:________, WEST:________.
    
    MARKET VALUE STATEMENT: Area in Sq.Yds: ____, Value per Sq. Yard: ____, Total Value: ____.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("GIFT DEED", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        // Reset to English instantly without API call
        setTranslatedTitle("GIFT DEED");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  const backBtnStyle = { marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold' };
  const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        {/* 5. ADD THE LANGUAGE SWITCHER ICON */}
        <LanguageSwitcher />

        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
          ← {t.backToSelection || "Back to Selection"}
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '22px', marginBottom: '30px' }}>
          {translatedTitle}
        </h1>
        
        <div style={{ lineHeight: '2.0', color: '#1e293b', textAlign: 'justify', fontSize: '15px', whiteSpace: 'pre-line' }}>
          {/* 6. DYNAMIC CONTENT DISPLAY */}
          {translatedBody}
        </div>

        <button onClick={() => router.push('/gift-plot-form')} style={proceedBtnStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}