"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function HouseSaleDeedDraft() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('houseDeedData');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setData(parsedData);
      handleTranslation(parsedData);
    }
  }, [lang]);

  const handleTranslation = async (formData: any) => {
    // COMPLETE UNABRIDGED CONTENT FROM PREVIEW
    const fullEnglishDraft = `SALE DEED
THIS SALE DEED is made and executed on this ${formData.execDay || "___"} day of ${formData.execMonth || "_______"}, ${formData.execYear || "2026"} by:- Mr/Mrs ${formData.vName} S/O or D/O or W/O ${formData.vRelationName}, AGED ${formData.vAge} YEARS, OCCUPATION: ${formData.vOcc}, R/O H.NO.${formData.vAddress}. AADHAR NO.${formData.vAadhar}. (Hereinafter called the VENDOR) of the first part IN FAVOUR OF Mr/Mrs ${formData.pName} S/O or D/O or W/O ${formData.pRelationName}, AGED ${formData.pAge} YEARS, OCCUPATION: ${formData.pOcc}, R/O H.NO.${formData.pAddress}. AADHAR NO.${formData.pAadhar}. (Hereinafter called the VENDEE) of the Second part. 

The terms The Vendor and Vendee herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., as the parties themselves. WHEREAS the VENDOR is the absolute Owner of House bearing No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, admeasuring an area of ${formData.sqYards} Sq.Yards, or equivalent to ${formData.sqMtrs} Sq.Mtrs., With ${formData.roofType} Roof area of ${formData.roofArea} Sft., Situated at ${formData.situatedAt}, and more fully described schedule hereto. Having purchased the same Vide a Registered Sale Deed. Doct.No.${formData.docNo}/${formData.regYear}, Registered at S.R.O.${formData.sroOffice} and since then the VENDOR is in the Possession and absolute enjoyment thereof. 

AND WHEREAS the Vendor has offered to sell the above said Schedule mentioned property, free from all encumbrances, for a total consideration of Rs.${formData.price}/- (Rupees. ${formData.priceWords} ONLY) the receipt of which the Vendor hereby admits and acknowledges the same. NOW THEREFORE this DEED OF SALE witnesses that in pursuance of the said agreement, the said VENDOR as absolute owner does hereby sell transfer, convey and assign free from encumbrances all the said property to hold the same to the said VENDEE as absolute owner. 

The VENDEE shall hold and enjoy the same as absolute owner without any interruption from the VENDOR or his/her legal heirs. The VENDOR has already given vacant, physical possession of the said house to the VENDEE. The VENDOR has paid all taxes etc., payable on the said property up to date. The Property is free from all encumbrances, charges, mortgages, prior agreements of sale or lease hold or court attachments and it is not subject to any other litigation. The VENDOR hereby agrees to co-operate with the VENDEE to get the title changed in Revenue/Grampanchayath/Municipal Records. 

The VENDOR does hereby agrees to keep indemnified the VENDEE from and against all losses, costs, damages and expenses which the VENDEE may sustain by reason of anybody claiming to the said property or due to any defect in title of VENDOR. SCHEDULE OF THE PROPERTY: All That The House bearing No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, admeasuring ${formData.sqYards} Sq.Yards, Situated at ${formData.situatedAt}. BOUNDARIES: NORTH: ${formData.north}, SOUTH: ${formData.south}, EAST: ${formData.east}, WEST: ${formData.west}. 

IN WITNESS WHEREOF THE VENDOR and THE VENDEE hereunder unto has/have set his/her/their hand/s to this DEED OF SALE with free will and sound mind.`;

    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  const handleListen = async () => {
    if (isSpeaking) {
      currentAudio?.pause();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    const audio = await speakText(translatedContent, voiceMap[lang] || 'en-IN');
    if (audio) {
      setCurrentAudio(audio);
      audio.onended = () => setIsSpeaking(false);
    } else {
      setIsSpeaking(false);
    }
  };

  if (!data) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading Final Draft...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      {/* Action Header */}
      <div className="no-print" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.push('/house-sale-deed-form')} style={navBtn}>← Back to Form</button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* NEW FEATURE: LISTEN BUTTON */}
          <button onClick={handleListen} style={{ ...navBtn, backgroundColor: isSpeaking ? '#ef4444' : '#6366f1', color: 'white' }}>
            {isSpeaking ? '🛑 Stop' : '🔊 Listen to Draft'}
          </button>
          <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#3b82f6', color: 'white' }}>🖨️ Print Document</button>
        </div>
      </div>

      {/* --- PRINTABLE LEGAL DOCUMENT --- */}
      <div id="printable-deed" style={{ 
        backgroundColor: 'white', padding: '80px', boxShadow: '0 0 20px rgba(0,0,0,0.1)', 
        maxWidth: '900px', margin: '0 auto', fontFamily: 'serif', lineHeight: '2.0', 
        fontSize: '25px', textAlign: 'justify', whiteSpace: 'pre-line'
      }}>
        {/* THE CONTENT NOW REPLACES ITSELF BASED ON LANGUAGE CHOICE */}
        {translatedContent || "Generating Final Sale Deed..."}

        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ textAlign: 'center' }}>
            <p>__________________________</p>
            <p>(SIGNATURE OF THE VENDOR)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p>__________________________</p>
            <p>(SIGNATURE OF THE VENDEE)</p>
          </div>
        </div>
      </div>

      <style jsx global>{` @media print { .no-print { display: none !important; } } `}</style>
    </div>
  );
}

const navWrapper = { maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' };
const documentSheetStyle: React.CSSProperties = { backgroundColor: 'white', padding: '80px', boxShadow: '0 0 20px rgba(0,0,0,0.1)', maxWidth: '900px', margin: '0 auto', fontFamily: 'serif', lineHeight: '2.0', fontSize: '22px', textAlign: 'justify', whiteSpace: 'pre-line' };
const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: '#e2e8f0' };