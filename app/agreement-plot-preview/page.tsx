"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
// 1. IMPORT TRANSLATION LOGIC
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { translateText } from '../utils/translator';

export default function AgreementPlotPreview() {
  const router = useRouter();
  // 2. INITIALIZE HOOKS
  const { t, lang } = useLanguage();
  const [translatedBody, setTranslatedBody] = useState("");
  const [translatedTitle, setTranslatedTitle] = useState("AGREEMENT OF SALE");

  // 3. FULL ENGLISH CONTENT (PRESERVED)
  const englishBody = `
    This Agreement of Sale is made and Executed on this the ____ day of ____________, _________, By and Between:- 
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called as VENDOR) of the One Part.
    
    A N D
    
    Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called as VENDEE) of the Other Part.
    
    WHEREAS the VENDOR is the absolute Owner of the Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    
    and more fully described in the schedule hereto. Vide Regd. Sale deed Doct.No._________/__________, at S.R.O._________ and since then the Vendor is in the possession and absolute enjoyment thereof.
    
    And Whereas the VENDOR has offered to sell from the schedule motioned property, to the VENDEE and the VENDEE have agreed to purchase the above said property for a total sale consideration of Rs. ____________/- (Rs. ________________________________ ONLY) an area of ______ Sq.Yards., @ Rs._________/- Per Yard.,
    
    NOW THIS AGREEMENT OF SALE WITNESSETH AS UNDER:
    
    That in pursuance of the said agreement the VENDEE has paid the Total amount of Rs.________/- (Rs. __________________________ ONLY) On:_____________.
    
    and the receipt of which the VENDOR hereby accept, admit and acknowledge and the VENDOR hereby agree to sell convey and transfer the schedule mentioned property in peaceful manner in favour of VENDEE or his nominees together with all interest and right herein subject to following terms and conditions and also VENDOR hereby agree to register the schedule property to the VENDEE along with interested parties or at the desire of the VENDEE to the Nominees mentioned by the VENDEE.
    
    That the Balance amount of Rs._______/- (Rs. ___________________________ ONLY) will be paid Within (_____) ________ and gets registration as per physical measurement of the property.
    
    That the VENDOR has agreed to hand over all the previous documents, receipts etc., pertaining to the above mentioned property in original to the VENDEE at the time registration.
    
    That the VENDOR hereby agreed to hand over the vacant, peaceful and physical possession of the schedule mentioned property to the VENDEE at the time of registration.
    
    That the VENDOR further agree to pay all the taxes, i..e., property tax etc., levies and damages and changes etc., over the schedule mentioned property and also the taxes and Bank loans etc., have to be cleared by the VENDOR before registration.
    
    That the VENDOR further agree to sign and execute all papers documents, and applications necessary for effective mutation and transfer the schedule mentioned property in favour of VENDEE or their nominees on any concerned authorities.
    
    That the VENDOR hereby assure and covenant with the VENDEE that the schedule mentioned property is not sold or conveyed to anyone and the schedule mentioned property is free from all kinds of encumbrances, mortgages, whatsoever in favour of any one.
    
    That the VENDOR shall be bound to indemnify and keep harmless the VENDEE against any loss, damages or claim that the VENDEE may be put to be reason of any defect in the title or the possession of the VENDOR in schedule mentioned property.
    
    That the VENDOR hereby agree that the sale deed or any deeds to be executed in favour VENDEE or as per his choice.
    
    SCHEDULE OF THE PROPERTY:
    ALL THAT THE Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    BOUNDRIES AS FOLLOWS: NORTH: ______, SOUTH: ______, EAST: ______, WEST: ______.
    
    IN WITNESS WHERE OF the VENDOR AND THE VENDEE have set their hands to this AGREEMENT OF SALE on the day, month and year first above mentioned in the presence of the following witnesses.
    
    RECEIPT:
    I, Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. Received an amount of Rs.__________/- (Rupees ___________________________________ Only), advance amount towards the sale Consideration of Open Plot bearing No.____, in Sy.No._____, admeasuring an area of _____ Sq.Yards or equivalent to ________ Sq.meters, Situated at ________________________________________.
    FROM: Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.
  `;

  // 4. TRIGGER TRANSLATION (DEFAULTS TO ENGLISH)
  useEffect(() => {
    async function handleAutoTranslation() {
      if (lang !== 'en') {
        const title = await translateText("AGREEMENT OF SALE", lang);
        const body = await translateText(englishBody, lang);
        setTranslatedTitle(title);
        setTranslatedBody(body);
      } else {
        setTranslatedTitle("AGREEMENT OF SALE");
        setTranslatedBody(englishBody);
      }
    }
    handleAutoTranslation();
  }, [lang]);

  return (
    <div style={{ minHeight: '100vh', padding: '40px', position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

      <div style={docSheetStyle}>
        <LanguageSwitcher />

        <button onClick={() => router.push('/plot-details')} style={backBtnStyle}>
          ← {t.backToSelection || "Back to Plot Details"}
        </button>

        <h1 style={headerStyle}>{translatedTitle}</h1>
        
        <div style={legalTextStyle}>
          {/* Dynamic Content Display */}
          <div style={{ whiteSpace: 'pre-line' }}>
            {translatedBody}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', marginBottom: '40px' }}>
            <div><p>Witnesses:<br/>1.<br/>2.</p></div>
            <div style={{ textAlign: 'right' }}>
                <p><strong>(SIG.OF THE VENDOR)</strong><br/><br/><strong>(SIG OF THE VENDEE)</strong></p>
            </div>
          </div>
        </div>

        <button onClick={() => router.push('/agreement-plot-form')} style={proceedBtnStyle}>
          {t.proceedToForm || "Proceed to Fill All Blanks"} →
        </button>
      </div>
    </div>
  );
}

// STYLING PRESERVED
const docSheetStyle: React.CSSProperties = { backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '60px', maxWidth: '900px', margin: '20px auto', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontFamily: "'Times New Roman', Times, serif" };
const headerStyle: React.CSSProperties = { textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '24px', marginBottom: '40px' };
const legalTextStyle: React.CSSProperties = { lineHeight: '2.0', color: '#1e293b', textAlign: 'justify', fontSize: '15px' };
const backBtnStyle: React.CSSProperties = { marginBottom: '20px', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', fontWeight: 'bold', color: '#475569' };
const proceedBtnStyle: React.CSSProperties = { width: '100%', padding: '18px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '40px', fontSize: '16px' };