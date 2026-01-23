"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';

export default function GiftDeedHousePreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("GIFT DEED (HOUSE PROPERTY)");

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    THIS GIFT DEED is made and executed on this ___ day of ____________, ____________, BY AND BETWEEN:-
    
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter called the DONOR) of the one part.
    
    IN FAVOUR OF
    
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________. AADHAR NO.__________________. (Hereinafter called the DONEE) of the other part.
    
    WHEREAS the DONOR is the absolute Owner and in possession of the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.
    
    and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________.
    
    WHEREAS the DONOR and DONEE are related to each other as ____________________, and out of natural love and affection which the DONOR bears towards the DONEE, the DONOR has out of his own free will and pleasure decided to gift the schedule mentioned property to the DONEE.
    
    NOW THIS GIFT DEED WITNESSETH AS FOLLOWS:
    1. That the DONOR hereby gifts, transfers and conveys the schedule mentioned property to the DONEE to hold and enjoy the same forever.
    2. The DONEE has accepted the gift and taken physical possession of the property this day.
    3. The DONOR assures the property is free from all encumbrances, charges, or court litigations.
    4. The DONOR agrees to pay all taxes, cesses, and electricity dues up to the date of registration.
    5. The DONOR shall execute any further documents required for the effective mutation of the property.
    6. The DONEE shall henceforth pay all future taxes and levies to the concerned authorities.
    7. The DONOR has handed over all original link documents and title deeds to the DONEE.
    
    ANNEXURE 1-A (DESCRIPTION OF PROPERTY): All that the House Bearing No.____________, Consisting of _________________________________, With R.C.C.Roof area ______ Sft., situated at ____________________________________. The Market Value of the property for the purpose of Stamp Duty is Rs.___________/-.
    
    BOUNDARIES AS FOLLOWS: NORTH:________, SOUTH:________, EAST:________, WEST:________.
    
    WITNESSES: 1.________________ 2.________________. SIGNATURE OF THE DONOR.
  `;

  // 4. TRIGGER TRANSLATION (ONLY IF NOT ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("GIFT DEED (HOUSE PROPERTY)", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        // Default back to English
        setTranslatedTitle("GIFT DEED (HOUSE PROPERTY)");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: 'serif' }}>
        
        {/* 5. ADD THE LANGUAGE SWITCHER */}
        <LanguageSwitcher />

        <button onClick={() => router.push('/house-details')} style={backBtnStyle}>
          ← {t.backToSelection || "Back to Selection"}
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>
          {translatedTitle}
        </h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px', whiteSpace: 'pre-line' }}>
          {/* 6. DYNAMIC CONTENT DISPLAY */}
          {translatedBody}
        </div>

        <button onClick={() => router.push('/gift-deed-house-form')} style={proceedBtnStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}

const backBtnStyle = { marginBottom: '20px', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' };
const proceedBtnStyle = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '30px' };