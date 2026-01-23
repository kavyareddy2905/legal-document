"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator'; // Importing your API utility

export default function AgreementOfSaleHousePreview() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  
  // State to hold the dynamic legal content
  const [translatedContent, setTranslatedContent] = useState({
    title: "AGREEMENT OF SALE",
    body: ""
  });

  // Original English Text to be translated by API
  const englishBody = `
    This AGREEMENT OF SALE is made and executed on this ___ day of ____________, ____________, BY AND BETWEEN:-
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________.
    (Hereinafter called the VENDOR) of the first part IN FAVOUR OF
    ___________________________ S/O, W/O, D/O __________________________, AGED ABOUT ____ YEARS, OCCUPATION: ________________, R/O ____________________________________________.
    (Hereinafter called the VENDEE) of the Second part. Contd..2-2
    WHEREAS (THEORY PART): The VENDOR is the absolute owner and possessor of House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________ and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No._________/___________, Regd. at S.R.O._____________ and since then the VENDOR is in the possession and absolute enjoyment thereof.
    And Whereas the VENDOR has offered to sell the schedule mentioned property to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. ___________/- (Rs. ___________________________________ ONLY) an area of _______ Sq.Yards.
    NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER (7 CLAUSES):
    1. SALE CONSIDERATION: That in pursuance of the said agreement the VENDEE has paid the advance amount of Rs.______________/- (Rs. _____________________________________ ONLY) Dt:___________, and the receipt of which the VENDOR hereby accept, admit and acknowledge. And the Balance amount of Rs.____________/- (Rs. _________________________________________ ONLY) will be paid Within (____) Days gets registration as per physical measurement of the property.
    2. DOCUMENTS & POSSESSION: That the VENDOR has agreed to hand over all the previous documents, receipts etc.. That the VENDOR hereby agreed to hand over the vacant, peaceful and physical possession.
    3. STATUTORY DUES: VENDOR further agree to pay all the taxes, levies and Bank loans before registration. Contd..3-3
    4. MUTATION: That the VENDOR further agree to sign and execute all papers documents for effective mutation.
    5. ENCUMBRANCE: That the VENDOR hereby assure and covenant with the VENDEE that the property is free from all kinds of encumbrances.
    6. INDEMNITY: The VENDOR shall indemnify the VENDEE against any loss arising from defects in title or any third-party claims found thereafter.
    7. DEFAULT: If the VENDOR fails to complete the sale, they shall return double the advance; if the VENDEE fails, the advance shall be forfeited.
    SCHEDULE OF THE PROPERTY: All that the House Bearing No.____________, Consisting of _________________________________, in all admeasuring an area of ____ Sq.Yards., or equivalent to ______ Sq.Meters., With R.C.C.Roof area ______ Sft., Situated at _____________________________________________________________.
    BOUNDARIES AS FOLLOWS: NORTH:________, SOUTH:________, EAST:________, WEST:________. Contd..4-4
    IN WITNESS WHERE OF the VENDOR AND THE VENDEE have set their hands on this Agreement of Sale in the presence of following witnesses:
  `;

  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang === 'en') {
        setTranslatedContent({ title: "AGREEMENT OF SALE", body: englishBody });
      } else {
        // Calling your Google API Key to translate the whole document
        const translatedTitle = await translateText("AGREEMENT OF SALE", lang);
        const translatedBody = await translateText(englishBody, lang);
        setTranslatedContent({ title: translatedTitle, body: translatedBody });
      }
    }
    handleAutoTranslation();
  }, [lang]);

  const buttonStyle = { 
    width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', 
    border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', 
    cursor: 'pointer', marginTop: '30px' 
  };

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}></div>

      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '60px', maxWidth: '900px', margin: '0 auto', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" }}>
        
        <LanguageSwitcher />

        <button onClick={() => router.push('/house-details')} style={{ marginBottom: '20px', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#64748b', fontWeight: 'bold' }}>
          ← {t.backToSelection}
        </button>

        <h1 style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '30px' }}>
          {translatedContent.title}
        </h1>
        
        <div style={{ lineHeight: '2.2', color: '#1e293b', textAlign: 'justify', fontSize: '16px', whiteSpace: 'pre-line' }}>
          {translatedContent.body}
        </div>

        <div style={{ marginTop: '80px', borderTop: '1px solid #e2e8f0', paddingTop: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '60px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ borderBottom: '1.5px solid black', width: '200px', marginBottom: '10px' }}></div>
              <p><strong>{lang === 'te' ? 'విక్రేత సంతకం' : lang === 'hi' ? 'विक्रेता के हस्ताक्षर' : 'SIGNATURE OF VENDOR'}</strong><br/>(The Seller)</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ borderBottom: '1.5px solid black', width: '200px', marginBottom: '10px' }}></div>
              <p><strong>{lang === 'te' ? 'కొనుగోలుదారు సంతకం' : lang === 'hi' ? 'खरीदार के हस्ताक्षर' : 'SIGNATURE OF VENDEE'}</strong><br/>(The Buyer)</p>
            </div>
          </div>
        </div>

        <button onClick={() => router.push('/agreement-of-sale-house-form')} style={buttonStyle}>
          {t.proceedToForm} →
        </button>
      </div>
    </div>
  );
}