"use client";
import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function AgreementPlotDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<any>(null);
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // FIXED: Using a ref to ensure the STOP button always has the audio handle
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('agreementPlotData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(parsed);
      handleTranslation(parsed);
    }
  }, [lang]);

  const handleTranslation = async (f: any) => {
    // UPDATED: Full Legal Content from Preview without changing logic
    const englishDraft = `AGREEMENT OF SALE
    This Agreement of Sale is made and Executed on this the ${f.execDay || ""} day of ${f.execMonth || ""}, ${f.execYear || ""}, By and Between:- 
    
    Mr/Mrs ${f.vName || ""} S/O or D/O or W/O ${f.vFather || ""}, AGED ${f.vAge || ""} YEARS, OCCUPATION: ${f.vOcc || ""}, R/O H.NO.${f.vAddress || ""}. AADHAR NO.${f.vAadhar || ""}. (Hereinafter called as VENDOR) of the One Part.
    
    A N D
    
    Mr/Mrs ${f.veName || ""} S/O or D/O or W/O ${f.veFather || ""}, AGED ${f.veAge || ""} YEARS, OCCUPATION: ${f.veOcc || ""}, R/O H.NO.${f.veAddress || ""}. AADHAR NO.${f.veAadhar || ""}. (Hereinafter called as VENDEE) of the Other Part.
    
    WHEREAS the VENDOR is the absolute Owner of the Open Plot bearing No.${f.plotNo || ""}, in Sy.No.${f.surveyNo || ""}, admeasuring an area of ${f.areaSqYds || ""} Sq.Yards or equivalent to ${f.areaSqMtrs || ""} Sq.meters, Situated at ${f.situation || ""}.
    
    and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No.${f.linkDocNo || ""}/${f.linkDocYear || ""}, at S.R.O. ${f.sroOffice || ""} and since then the Vendor is in the possession and absolute enjoyment thereof.
    
    And Whereas the VENDOR has offered to sell the schedule property to the VENDEE for a total sale consideration of Rs. ${f.totalConsideration || ""}/- (Rs. ${f.totalConsiderationWords || ""} ONLY) an area of ${f.areaSqYds || ""} Sq.Yards., @ Rs.${f.ratePerYard || ""}/- Per Yard.,
    
    NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:
    
    That in pursuance of the said agreement the VENDEE has paid the Total amount of Rs.${f.advanceAmount || ""}/- (Rs. ${f.advanceAmountWords || ""} ONLY) On: ${f.advanceDate || ""} and the receipt of which the VENDOR hereby accept, admit and acknowledge.
    
    VENDOR hereby agree to register the schedule property to the VENDEE along with interested parties or at the desire of the VENDEE to the Nominees mentioned by the VENDEE.
    
    That the Balance amount of Rs.${f.balanceAmount || ""} (Rs. ${f.balanceAmountWords || ""} ONLY) will be paid Within ${f.balanceTimeLimit || ""} and gets registration as per physical measurement of the property.
    
    That the VENDOR has agreed to hand over all the previous documents in original and vacant, peaceful physical possession of the schedule mentioned property to the VENDEE at the time of registration.
    
    That the VENDOR further agree to pay all the taxes, Bank loans etc., before registration.
    
    That the VENDOR hereby assure and covenant with the VENDEE that the schedule mentioned property is free from all kinds of encumbrances.
    
    SCHEDULE OF THE PROPERTY:
    ALL THAT THE Open Plot bearing No.${f.plotNo || ""}, in Sy.No.${f.surveyNo || ""}, admeasuring ${f.areaSqYds || ""} Sq.Yards, Situated at ${f.situation || ""}.
    BOUNDARIES AS FOLLOWS: NORTH: ${f.north || ""}, SOUTH: ${f.south || ""}, EAST: ${f.east || ""}, WEST: ${f.west || ""}.
    
    RECEIPT:
    I, Mr/Mrs ${f.vName || ""} received an amount of Rs.${f.advanceAmount || ""}/- (Rupees ${f.advanceAmountWords || ""} Only), advance amount towards the sale Consideration of Open Plot bearing No.${f.plotNo || ""}, in Sy.No.${f.surveyNo || ""} FROM: Mr/Mrs ${f.veName || ""}.`;

    if (lang === 'en') {
      setTranslatedBody(englishDraft);
    } else {
      const translated = await translateText(englishDraft, lang);
      setTranslatedBody(translated);
    }
  };

  // LOGIC PRESERVED EXACTLY AS REQUESTED
  const handleListen = async () => {
    if (isSpeaking && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    
    try {
      const audio = await speakText(translatedBody, voiceMap[lang] || 'en-IN');
      if (audio instanceof HTMLAudioElement) {
        audioRef.current = audio;
        audio.play();
        audio.onended = () => {
          setIsSpeaking(false);
          audioRef.current = null;
        };
      }
    } catch (err) {
      console.error("Audio Failed", err);
      setIsSpeaking(false);
    }
  };

  const handleSave = () => {
    const blob = new Blob([translatedBody], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "Agreement_of_Sale.txt";
    link.click();
  };

  if (!data) return <div style={{textAlign: 'center', padding: '50px'}}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '40px', backgroundColor: '#f1f5f9' }}>
      <div className="no-print" style={navWrapper}>
        <button onClick={() => router.back()} style={btnStyle}>← Edit</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleSave} style={{ ...btnStyle, backgroundColor: '#10b981' }}>💾 Save Text</button>
          <button onClick={handleListen} style={{ ...btnStyle, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen'}
          </button>
          <button onClick={() => window.print()} style={{ ...btnStyle, backgroundColor: '#3b82f6' }}>🖨️ Print</button>
        </div>
      </div>

      <div style={docSheet}>
        <h1 style={{ textAlign: 'center', textDecoration: 'underline', fontWeight: 'bold', fontSize: '24px', marginBottom: '40px' }}>AGREEMENT OF SALE</h1>
        <div style={{ whiteSpace: 'pre-line', lineHeight: '2.2', fontSize: '18px', textAlign: 'justify' }}>
          {translatedBody || "Processing Draft..."}
        </div>
        
        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDOR</strong></p></div>
          <div style={sigBlock}><div style={sigLine}></div><p><strong>VENDEE</strong></p></div>
        </div>
      </div>
      <style jsx global>{` @media print { .no-print { display: none !important; } } `}</style>
    </div>
  );
}

const navWrapper = { maxWidth: '850px', margin: '0 auto 20px', display: 'flex', justifyContent: 'space-between' };
const docSheet = { backgroundColor: 'white', padding: '80px 60px', maxWidth: '850px', margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', serif" };
const btnStyle = { padding: '10px 20px', borderRadius: '8px', border: 'none', color: 'white', backgroundColor: '#1e293b', cursor: 'pointer', fontWeight: 'bold' as const };
const sigBlock = { textAlign: 'center' as const };
const sigLine = { borderBottom: '2px solid black', width: '200px', marginBottom: '10px' };