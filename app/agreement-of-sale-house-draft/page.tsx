"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function AgreementOfSaleHouseDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<any>(null);
  const [translatedContent, setTranslatedContent] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Retrieval key matches your form's saving logic
    const saved = localStorage.getItem('agreementDraft');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setData(parsedData);
      handleTranslation(parsedData);
    }
  }, [lang]);

  const handleTranslation = async (formData: any) => {
    // 1. NO BLANKS: Replaced "____" with empty strings if data is missing
    const fullEnglishDraft = `AGREEMENT OF SALE

    This AGREEMENT OF SALE is made and executed on this ${formData.day || ""} day of ${formData.month || ""}, ${formData.year || ""}, BY AND BETWEEN:-
    
    ${formData.vendorName || ""} ${formData.vendorRelation || "S/O"} ${formData.vendorFather || ""}, AGED ABOUT ${formData.vendorAge || ""} YEARS, OCCUPATION: ${formData.vendorOcc || ""}, R/O ${formData.vendorAddress || ""}.
    (Hereinafter called the VENDOR) of the first part IN FAVOUR OF
    
    ${formData.vendeeName || ""} ${formData.vendeeRelation || "S/O"} ${formData.vendeeFather || ""}, AGED ABOUT ${formData.vendeeAge || ""} YEARS, OCCUPATION: ${formData.vendeeOcc || ""}, R/O ${formData.vendeeAddress || ""}.
    (Hereinafter called the VENDEE) of the Second part.
    
    WHEREAS: The VENDOR is the absolute owner and possessor of House Bearing No.${formData.houseNo || ""}, Consisting of ${formData.consistingOf || ""}, in all admeasuring an area of ${formData.areaSqYds || ""} Sq.Yards., With R.C.C.Roof area ${formData.roofSft || ""} Sft., Situated at ${formData.place || ""} and morefully described in the schedule hereto. Vide Regd. Sale Deed Doct.No.${formData.saleDeedNo || ""}/${formData.regYear || ""}, Regd. at S.R.O.${formData.sroOffice || ""} and since then the VENDOR is in the possession and absolute enjoyment thereof.
    
    And Whereas the VENDOR has offered to sell the schedule mentioned property to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. ${formData.totalPrice || ""}/- (Rs. ${formData.priceWords || ""} ONLY).
    
    NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:
    1. SALE CONSIDERATION: That in pursuance of the said agreement the VENDEE has paid the advance amount of Rs.${formData.advanceAmount || ""}/- (Rs. ${formData.advanceAmount || ""} ONLY) Dt:${formData.advanceDate || ""}, and the receipt of which the VENDOR hereby accept, admit and acknowledge. And the Balance amount will be paid Within (${formData.balanceDays || ""}) Days.
    2. DOCUMENTS & POSSESSION: That the VENDOR has agreed to hand over all the previous documents and the vacant, peaceful and physical possession.
    3. STATUTORY DUES: VENDOR further agree to pay all the taxes, levies and Bank loans before registration.
    4. MUTATION: That the VENDOR further agree to sign and execute all papers documents for effective mutation.
    5. ENCUMBRANCE: That the VENDOR hereby assure and covenant with the VENDEE that the property is free from all kinds of encumbrances.
    6. INDEMNITY: The VENDOR shall indemnify the VENDEE against any loss arising from defects in title or any third-party claims.
    7. DEFAULT: If the VENDOR fails to complete the sale, they shall return double the advance; if the VENDEE fails, the advance shall be forfeited.
    
    SCHEDULE OF THE PROPERTY: All that the House Bearing No.${formData.houseNo || ""}, Consisting of ${formData.consistingOf || ""}, admeasuring an area of ${formData.areaSqYds || ""} Sq.Yards., Situated at ${formData.place || ""}.
    BOUNDARIES AS FOLLOWS: NORTH: ${formData.north || ""}, SOUTH: ${formData.south || ""}, EAST: ${formData.east || ""}, WEST: ${formData.west || ""}.
    
    IN WITNESS WHERE OF the VENDOR AND THE VENDEE have set their hands on this Agreement of Sale in the presence of following witnesses:`;
    
    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      // 2. TRIGGER TRANSLATION: Using restored utility
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  const handleListen = async () => {
    if (isSpeaking && currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    // 3. TTS VOICE MAPPING: Supports native Hindi/Telugu voices
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedContent, voiceMap[lang] || 'en-IN');
    
    if (audio instanceof HTMLAudioElement) {
      setCurrentAudio(audio);
      audio.play().catch(() => setIsSpeaking(false));
      audio.onended = () => setIsSpeaking(false);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{ textAlign: 'center', padding: '100px', fontFamily: 'serif' }}>Loading Document...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f1f5f9' }}>
      <div className="no-print" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.back()} style={navBtn}>← Edit Form</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1', color: 'white' }}>
            {isSpeaking ? '🛑 Stop Listening' : '🔊 Listen Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#10b981', color: 'white' }}>🖨️ Print to PDF</button>
        </div>
      </div>

      <div style={docSheet}>
        <h1 style={headerStyle}>AGREEMENT OF SALE</h1>
        <div style={{ whiteSpace: 'pre-line', fontSize: '18px', lineHeight: '2.0', textAlign: 'justify' }}>
          {translatedContent || "Generating Document..."}
        </div>
        
        <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDEE</strong></p></div>
        </div>
      </div>

      <style jsx global>{` @media print { .no-print { display: none !important; } } `}</style>
    </div>
  );
}

// STYLES
const docSheet: React.CSSProperties = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const headerStyle = { textAlign: 'center' as const, textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' as const };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '1.5px solid black', width: '200px', marginBottom: '10px' };