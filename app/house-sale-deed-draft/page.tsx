"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT LANGUAGE LOGIC & UTILITIES
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText } from '../utils/translator';

export default function FinalDraftPage() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { lang } = useLanguage();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Retrieves all user-filled data from the form page
    const saved = localStorage.getItem('houseDeedData');
    if (saved) {
      const parsedData = JSON.parse(saved);
      setData(parsedData);
      handleTranslation(parsedData);
    }
  }, [lang]); // Trigger re-translation if language changes

  const handleTranslation = async (formData: any) => {
    // 3. YOUR COMPLETE ORIGINAL LEGAL CONTENT (STRICTLY PRESERVED)
    const fullEnglishDraft = `
      SALE DEED
      THIS SALE DEED is executed on ${formData.execDay || "___"} ${formData.execMonth || "_______"}, ${formData.execYear || "2026"} by Mr/Mrs ${formData.vName} S/O or D/O or W/O ${formData.vRelationName}, AGED ${formData.vAge} YEARS, OCCUPATION: ${formData.vOcc}, R/O H.NO.${formData.vAddress}. AADHAR NO.${formData.vAadhar}. (VENDOR)
      IN FAVOUR OF Mr/Mrs ${formData.pName} S/O or D/O or W/O ${formData.pRelationName}, AGED ${formData.pAge} YEARS, OCCUPATION: ${formData.pOcc}, R/O H.NO.${formData.pAddress}. AADHAR NO.${formData.pAadhar}. (VENDEE)
      WHEREAS the VENDOR is the absolute Owner of House bearing No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, admeasuring ${formData.sqYards} Sq.Yards (${formData.sqMtrs} Sq.Mtrs.), With ${formData.roofType} Roof area of ${formData.roofArea} Sft., Situated at ${formData.situatedAt}.
      Purchased Vide Registered Sale Deed Doct.No.${formData.docNo}/${formData.regYear}, Registered at S.R.O. ${formData.sroOffice}.
      Total consideration of Rs.${formData.price}/- (Rupees. ${formData.priceWords} ONLY).
      SCHEDULE OF THE PROPERTY: House No.${formData.hNo}, Assessment No. ${formData.assessNo}, Consisting of ${formData.consistOf}, Situated at ${formData.situatedAt}.
      BOUNDARIES: NORTH: ${formData.north}, SOUTH: ${formData.south}, EAST: ${formData.east}, WEST: ${formData.west}.
      Roof: ${formData.roofType}, Age: ${formData.buildAge} years, Tax: Rs.${formData.municipalTax}/-.
    `;

    if (lang === 'en') {
      setTranslatedContent(fullEnglishDraft);
    } else {
      // Feature: Translation Integration
      const translated = await translateText(fullEnglishDraft, lang);
      setTranslatedContent(translated);
    }
  };

  // 4. TEXT-TO-SPEECH FEATURE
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

  if (!data) return <div style={{ textAlign: 'center', padding: '100px', fontSize: '20px' }}>Loading Final Draft Data...</div>;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px' }}>
      {/* Action Header */}
      <div className="no-print" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button onClick={() => router.push('/house-sale-deed-form')} style={navBtn}>← Back to Form</button>
        <button onClick={() => window.print()} style={{ ...navBtn, backgroundColor: '#3b82f6', color: 'white' }}>🖨️ Print Document</button>
      </div>

      {/* --- PRINTABLE LEGAL DOCUMENT --- */}
      <div id="printable-deed" style={{ 
        backgroundColor: 'white', padding: '80px', boxShadow: '0 0 20px rgba(0,0,0,0.1)', 
        maxWidth: '900px', margin: '0 auto', fontFamily: 'serif', lineHeight: '2.0', 
        fontSize: '14px', textAlign: 'justify' 
      }}>
        
        <p style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '18px' }}>SALE DEED</p>
        
        {/* PAGE 1 CONTENT [cite: 1, 2, 3] */}
        <p>
          THIS SALE DEED is made and executed on this <strong>{data.execDay || "___"}</strong> day of <strong>{data.execMonth || "_______"}</strong>, <strong>{data.execYear || "2026"}</strong> by:- 
          Mr/Mrs <strong>{data.vName || "________________"}</strong> S/O or D/O or W/O <strong>{data.vRelationName || "________________"}</strong>, 
          AGED <strong>{data.vAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.vOcc || "________________"}</strong>, 
          R/O H.NO.<strong>{data.vAddress || "________________"}</strong>. 
          AADHAR NO.<strong>{data.vAadhar || "________________"}</strong>. (Hereinafter called the VENDOR) of the first part.
        </p>

        <p>
          IN FAVOUR OF Mr/Mrs <strong>{data.pName || "________________"}</strong> S/O or D/O or W/O <strong>{data.pRelationName || "________________"}</strong>, 
          AGED <strong>{data.pAge || "___"}</strong> YEARS, OCCUPATION: <strong>{data.pOcc || "________________"}</strong>, 
          R/O H.NO.<strong>{data.pAddress || "________________"}</strong>. 
          AADHAR NO.<strong>{data.pAadhar || "________________"}</strong>.
        </p>

        {/* PAGE 2 CONTENT [cite: 4, 5, 6, 7] */}
        <p>
          (Hereinafter called the VENDEE) of the Second part. <strong>Contd..2-2</strong> The terms The Vendor and Vendee herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., as the parties themselves.
        </p>

        <p>
          WHEREAS the VENDOR is the absolute Owner of the absolute Owner of House bearing No.<strong>{data.hNo || "__________"}</strong>, 
          Assessment No. <strong>{data.assessNo || "__________"}</strong>, Consisting of <strong>{data.consistOf || "________________"}</strong>, 
          admeasuring an area of <strong>{data.sqYards || "_______"}</strong> Sq.Yards, or equivalent to <strong>{data.sqMtrs || "_______"}</strong> Sq.Mtrs., 
          With R.C.C/Non R.C.C. Roof area of <strong>{data.roofArea || "_______"}</strong> Sft., Situated at <strong>{data.situatedAt || "________________"}</strong>, 
          and more fully described schedule hereto.
        </p>

        <p>
          Having purchased the same Vide a Registered Sale Deed. Doct.No.<strong>{data.docNo || "______"}</strong>/<strong>{data.regYear || "______"}</strong>, 
          Registered at S.R.O.<strong>{data.sroOffice || "Bhongir"}</strong> and since then the VENDOR is in the Possession and absolute enjoyment thereof. 
          The Property stands in municipal records on the name of VENDOR.
        </p>

        {/* PAGE 3 CONTENT [cite: 8, 11, 13] */}
        <p>
          AND WHEREAS the Vendor has offered to sell the above said Schedule mentioned property, free from all encumbrances, for a total consideration of 
          Rs.<strong>{data.price || "__________"}</strong>/- (Rupees. <strong>{data.priceWords || "___________________________________________"}</strong> ONLY) the receipt of which the Vendor hereby admits and acknowledges the same.
        </p>

        <p>
          <strong>NOW THEREFORE</strong> this DEED OF SALE witnesses that in pursuance of the said agreement, the said VENDOR as absolute owner does hereby sell transfer, convey and assign free from encumbrances all the said property to hold the same to the said VENDEE. <strong>Contd..3-3</strong>
        </p>

        <p>
          The VENDEE shall hold and enjoy the same as absolute owner. The said house shall be entered into and upon by the VENDEE without any interruption from the VENDOR or his/her legal heirs. 
          The VENDOR has already given vacant, physical possession of the said house to the VENDEE. The VENDOR has paid all taxes etc., payable on the said property up to date.
        </p>

        {/* PAGE 4: SCHEDULE & ANNEXURE [cite: 19, 20, 21, 22] */}
        <p style={{ fontWeight: 'bold', marginTop: '40px' }}>SCHEDULE OF THE PROPERTY</p>
        <p>
          All That The House bearing No.<strong>{data.hNo || "__________"}</strong>, Assessment No. <strong>{data.assessNo || "__________"}</strong>, 
          Consisting of <strong>{data.consistOf || "________________"}</strong>, admeasuring an area of <strong>{data.sqYards || "_______"}</strong> Sq.Yards, 
          Situated at <strong>{data.situatedAt || "________________"}</strong>.
        </p>

        <p>
          (And Plan Enclosed Herewith). BOUNDARIES AS FOLLOWS: <br />
          NORTH: <strong>{data.north || "________________"}</strong> <br />
          SOUTH: <strong>{data.south || "________________"}</strong> <br />
          EAST: <strong>{data.east || "________________"}</strong> <br />
          WEST: <strong>{data.west || "________________"}</strong>
        </p>

        <p><strong>Contd..4-4- ANNEXURE-IA</strong></p>
        <p>
          Description of the property: House bearing No.<strong>{data.hNo || "__________"}</strong>, Assessment No. <strong>{data.assessNo || "__________"}</strong>. <br />
          a) Nature of Roof: <strong>{data.roofType || "__________"}</strong> <br />
          b) Type of Structure: Pillars/Walls only. <br />
          c) Age of the Building: <strong>{data.buildAge || "____"}</strong> years <br />
          d) Municipal Tax per Annum: Rs.<strong>{data.municipalTax || "____"}</strong>/-
        </p>

        <p>
          The Market Value of the property Under Rule (3) Main Statement. I do hereby declare that above sated is true to the best of my knowledge and belief.
        </p>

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

      <style jsx global>{`
        @media print { .no-print { display: none !important; } }
      `}</style>
    </div>
  );
}

const navBtn = { padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: '#e2e8f0' };