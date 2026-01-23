"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';

export default function DeathSaleDeedPreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("DEATH SALE DEED");

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    THIS SALE DEED is made and executed on this ___ day of _______, _______ by:-
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the VENDOR) of the first part.
    
    IN FAVOUR OF
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the VENDEE) of the Second part.
    
    The terms the VENDORS and THE VENDEE herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc.
    
    WHEREAS the VENDOR is the absolute Owner of the Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________ and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No._________/__________, at S.R.O._________ and since then the Vendor is in the possession and absolute enjoyment thereof.
    
    WHEREAS GOVERNMENT OF ______________, has issued a Death Certificate in favour of __________________, Vide Registration No.______, Dated:___________, issued by ________________________. Legal Heir Certificate issued in favour of Vendors Vide Letter Bearing Dated:___________, issued by ____________________.
    
    AND WHEREAS the VENDORS have jointly offered to sell the above said property, free from all encumbrances, for a total consideration of Rs.______________/- for his/her family necessities and private affairs and the VENDEE agreed to purchase the same for the said consideration.
    
    SCHEDULE OF THE PROPERTY
    All that the Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    
    BOUNDED AS FOLLOWS: NORTH: ________, SOUTH: ________, EAST: ________, WEST: ________.
    
    IN WITNESS WHERE OF the VENDOR AND THE VENDEE have set their hands on this Sale Deed in the presence of following witnesses.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("DEATH SALE DEED", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        setTranslatedTitle("DEATH SALE DEED");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      {/* Background Image Layer */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center' 
      }}></div>

      <div style={docSheetStyle}>
        {/* Language Selection Icon */}
        <LanguageSwitcher />

        <button 
          onClick={() => router.push('/plot-details')} 
          style={backBtnStyle}
        >
          ← {t.backToSelection || "Back to Selection"}
        </button>

        <h1 style={headerStyle}>{translatedTitle}</h1>
        
        <div style={legalTextStyle}>
          {/* Dynamic Translated Body */}
          <div style={{ whiteSpace: 'pre-line' }}>
            {translatedBody}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <div>
              <p><strong>WITNESSES:</strong></p>
              <p>1. __________________</p>
              <p>2. __________________</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ marginBottom: '50px' }}><strong>(SIGNATURE OF THE VENDORS)</strong></p>
              <p><strong>(SIGNATURE OF THE VENDEE)</strong></p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => router.push('/death-sale-deed-form')} 
          style={proceedBtnStyle}
        >
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}

// Styling Constants
const docSheetStyle: React.CSSProperties = { backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '60px', maxWidth: '900px', margin: '20px auto', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', Times, serif" };
const headerStyle: React.CSSProperties = { textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '20px' };
const legalTextStyle: React.CSSProperties = { lineHeight: '1.8', color: '#000', textAlign: 'justify', fontSize: '15px' };
const backBtnStyle: React.CSSProperties = { marginBottom: '20px', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold', color: '#64748b' };
const proceedBtnStyle: React.CSSProperties = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '40px' };