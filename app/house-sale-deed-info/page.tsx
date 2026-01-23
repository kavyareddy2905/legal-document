"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION & VOICE LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';
import { Volume2 } from 'lucide-react';

export default function HouseSaleDeedInfo() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    SALE DEED
    THIS SALE DEED is made and executed on this ___ day of _______, _______ by:- Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________.
    AADHAR NO.__________________.(Hereinafter called the VENDOR) of the first part.
    IN FAVOUR OF Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.
    (Hereinafter called the VENDEE) of the Second part. Contd..2-2- The terms The Vendor and Vendee herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., as the parties themselves.
    WHEREAS the VENDOR is the absolute Owner of the absolute Owner of House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C.Roof area of ______ Sft., Situated at _______________________________________, and more fully described schedule hereto.
    Having purchased the same Vide a Registered Sale Deed. Doct.No.______/______, Registered at S.R.O.Bhongir and since then the VENDOR is in the Possession and absolute enjoyment thereof. The Property stands in municipal records on the name of VENDOR.
    AND WHEREAS the Vendor has offered to sell the above said Schedule mentioned property, free from all encumbrances, for a total consideration of Rs.__________/- for his/her family necessities and Private affairs and the Purchaser agreed to purchase the same for the said consideration WHEREAS the VENDOR has already received from the said VENDEE the said consideration of Rs.___________/- (Rupees. ___________________________________________ ONLY) the receipt of which the Vendor hereby admits and acknowledges the same.
    NOW THEREFORE this DEED OF SALE witnesses that in pursuance of the said agreement, and in consideration of the sum of Rs.____________/- already received by the Vendor from the VENDEE the said VENDOR as absolute owner of the said property described in the schedule hereto does hereby sell transfer, convey and assign free from encumbrances all the said property to hold the same to the said VENDEE as absolute owner together with appurtenances belonging hereto and all the estate, right, title, interest and claim whatsoever of the VENDOR in or to the said property hereby conveyed.
    The VENDEE shall hold and enjoy the same as absolute owner. THE VENDOR hereby covenants with the VENDEE as follows: The said house shall be entered into and upon by the VENDEE who shall hold and enjoy the same as absolute owner without any interruption from the VENDOR or his/her legal heirs and any persons claiming through the VENDOR.
    The VENDOR has already given vacant, physical possession of the said house to the VENDEE. Contd..3-3- The VENDOR has paid all taxes etc., payable on the said property up to date and the VENDEE will have to pay such taxes etc., payable hereafter.
    The Property is free from all encumbrances, charges, mortgages, prior agreements of sale or lease hold or court attachments and it is not subject to any other litigation. The previous title deeds relating to the said property hereby handed over to the VENDEE.
    The VENDOR hereby agrees to co-operate with the VENDEE to get the title of the said property changed in the name of the VENDEE in Revenue/Grampanchayath/Municipal Records.
    The VENDOR does hereby further agree with the VENDEE at all times hereafter at the cost of the VENDEE to do and execute all such lawful acts deeds and things for further and more perfectly assuring the said property to the VENDEE according to the true intent and meaning of this Deed.
    The VENDOR does hereby agrees to keep indemnified the VENDEE from and against all losses, costs, damages and expenses which the VENDEE may sustain by reason of anybody claiming to the said property or due to any defect in title of VENDOR.
    The VENDOR further declares that the schedule Property is not attracted by the provisions of A.P.Plot Reforms (Ceiling on Agricultural Holdings) Act.No.1 of 1973.
    SCHEDULE OF THE PROPERTY
    All That The House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C.Roof area of ______ Sft., Situated at _______________________________________.
    BOUNDARIES AS FOLLOWS:
    NORTH :
    SOUTH :
    EAST :
    WEST : 
    IN WITNESS WHEREOF THE VENDOR and THE VENDEE hereunder unto has/have set his/her/their hand/s to this DEED OF SALE with free will and sound mind and after above contents having been the read over and explained in her language on the day, month and the year first above mentioned in the presence of the following witnesses.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const body = await translateText(englishBody, lang);
        setTranslatedBody(body);
      } else {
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
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', padding: '20px', position: 'relative' }}>
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '24px', width: '95%', maxWidth: '1100px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)', position: 'relative', zIndex: 1 }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <button onClick={() => router.push('/house-details')} style={{ padding: '10px 20px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
            ← {t.backToSelection || "Back to Selection"}
          </button>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <button 
              onClick={handleListen}
              style={{ padding: '10px 20px', backgroundColor: isSpeaking ? '#ef4444' : '#white', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: isSpeaking ? 'white' : '#475569' }}
            >
              <Volume2 size={18} /> {isSpeaking ? "STOP" : (t.readAloud || "Listen (TTS)")}
            </button>
            <LanguageSwitcher />
          </div>
        </div>

        <h1 style={{ textAlign: 'center', color: '#1e293b', fontSize: '28px', marginBottom: '30px', fontWeight: '800' }}>
          {lang === 'te' ? 'విక్రయ పత్రం (ఇల్లు) - ప్రివ్యూ' : lang === 'hi' ? 'बिक्री विलेख (घर) - पूर्वावलोकन' : 'SALE DEED (HOUSE) - PREVIEW'}
        </h1>

        <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '60px', height: '600px', overflowY: 'auto', borderRadius: '12px', lineHeight: '2.0', color: '#334155', fontSize: '15px', textAlign: 'justify', fontFamily: 'serif', whiteSpace: 'pre-line' }}>
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            {translatedBody}
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button onClick={() => router.push('/house-sale-deed-form')} style={{ padding: '15px 40px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>
            {t.proceedToForm || "Continue to Fill Details"} →
          </button>
        </div>
      </div>
    </div>
  );
}