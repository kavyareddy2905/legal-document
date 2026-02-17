"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function HouseSaleDeedInfo() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const [content, setContent] = useState("");

  // 1. COMPLETE UNABRIDGED CONTENT FOR ALL LANGUAGES
  const templates: { [key: string]: string } = {
    en: `SALE DEED
    THIS SALE DEED is made and executed on this ___ day of _______, _______ by:- Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________.(VENDOR).
    
    IN FAVOUR OF Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (VENDEE).
    
    WHEREAS the VENDOR is the absolute Owner of House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C.Roof area of ______ Sft., Situated at _______________________________________, and more fully described schedule hereto.
    
    Having purchased the same Vide a Registered Sale Deed. Doct.No.______/______, Registered at S.R.O.Bhongir and since then the VENDOR is in the Possession and absolute enjoyment thereof. 
    
    NOW THEREFORE this DEED OF SALE witnesses that in consideration of the sum of Rs.____________/- (Rupees. ___________________________________________ ONLY) the receipt of which the Vendor hereby admits and acknowledges.
    
    The VENDOR has already given vacant, physical possession of the said house to the VENDEE. The Property is free from all encumbrances, charges, and mortgages.
    
    SCHEDULE OF THE PROPERTY:
    All That The House bearing No._____________, Assessment No. ______________, Situated at _______________________________________.
    BOUNDARIES: NORTH: _______, SOUTH: _______, EAST: _______, WEST: _______.`,

    te: `విక్రయ పత్రం (ఇల్లు)
    ఈ విక్రయ పత్రం ___ రోజున _______ నెల _______ సంవత్సరంలో వ్రాయబడింది.
    అమ్మకందారుడు: శ్రీ/శ్రీమతి ______________________ తండ్రి/భర్త _______________________, వయస్సు ___ సంవత్సరాలు, వృత్తి: ________________, నివాసం: __________________________. ఆధార్ నంబర్: __________________.
    
    కొనుగోలుదారుడు: శ్రీ/శ్రీమతి ______________________ తండ్రి/భర్త _______________________, వయస్సు ___ సంవత్సరాలు, నివాసం: __________________________. ఆధార్ నంబర్: __________________.
    
    విక్రేత హౌస్ నంబర్ _____________ యొక్క సంపూర్ణ యజమాని, దీని వైశాల్యం _______ గజములు, ఇది _______________________________________ వద్ద ఉంది. రిజిస్టర్డ్ సేల్ డీడ్ డాక్యుమెంట్ నంబర్ ______/______ ద్వారా దీనిని కొనుగోలు చేశారు.
    
    మొత్తం విక్రయ ధర రూ. __________/- (అక్షరాలా ___________________________________________ మాత్రమే). దీనిని విక్రేత అంగీకరించి స్వీకరించారు.
    
    విక్రేత ఇప్పటికే ఇంటి ఖాళీ మరియు భౌతిక స్వాధీనాన్ని కొనుగోలుదారుకు అప్పగించారు. ఈ ఆస్తిపై ఎటువంటి అప్పులు, తాకట్టులు లేవు.
    
    ఆస్తి వివరాలు (షెడ్యూల్):
    ఇంటి నంబర్ _____________, వైశాల్యం _______ గజములు, ప్రదేశం: _______________________________________.
    హద్దులు: తూర్పు: _______, పడమర: _______, ఉత్తరం: _______, దక్షిణం: _______.`,

    hi: `बिक्री विलेख (घर)
    यह बिक्री विलेख आज दिनांक ___ माह _______ वर्ष _______ को निष्पादित किया गया है।
    विक्रेता: श्री/श्रीमती ______________________ पिता/पति _______________________, आयु ___ वर्ष, व्यवसाय: ________________, निवासी: __________________________. आधार संख्या: __________________.
    
    क्रेता: श्री/श्रीमती ______________________ पिता/पति _______________________, आयु ___ वर्ष, निवासी: __________________________. आधार संख्या: __________________.
    
    विक्रेता हाउस नंबर _____________ का पूर्ण स्वामी है, जिसका क्षेत्रफल _______ वर्ग गज है, जो _______________________________________ पर स्थित है। उन्होंने इसे पंजीकृत बिक्री विलेख दस्तावेज़ संख्या ______/______ के माध्यम से खरीदा है।
    
    कुल बिक्री राशि रु. __________/- (रुपये ___________________________________________ मात्र) तय की गई है, जिसे विक्रेता ने स्वीकार किया है।
    
    विक्रेता ने घर का खाली और भौतिक कब्जा क्रेता को सौंप दिया है। संपत्ति सभी प्रकार के ऋणों और बंधकों से मुक्त है।
    
    संपत्ति का विवरण (अनुसूची):
    हाउस नंबर _____________, क्षेत्रफल _______ वर्ग गज, स्थान: _______________________________________.
    सीमाएं: उत्तर: _______, दक्षिण: _______, पूर्व: _______, पश्चिम: _______.`
  };

  // 2. INSTANT SWITCH LOGIC
  useEffect(() => {
    setContent(templates[lang] || templates.en);
  }, [lang]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '20px' }}>
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', padding: '40px', borderRadius: '24px', width: '95%', maxWidth: '1100px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <button onClick={() => router.push('/house-details')} style={btnBack}>
            ← {t.backToSelection || "Back"}
          </button>
          <LanguageSwitcher />
        </div>

        <h1 style={{ textAlign: 'center', color: '#1e293b', fontSize: '28px', marginBottom: '30px', fontWeight: '800' }}>
          {lang === 'te' ? 'విక్రయ పత్రం (ఇల్లు) - ప్రివ్యూ' : lang === 'hi' ? 'बिक्री विलेख (घर) - पूर्वावलोकन' : 'SALE DEED (HOUSE) - PREVIEW'}
        </h1>

        <div style={previewBox}>
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            {content}
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button onClick={() => router.push('/house-sale-deed-form')} style={btnContinue}>
            {t.proceedToForm || "Continue to Fill Details"} →
          </button>
        </div>
      </div>
    </div>
  );
}

const previewBox = { backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '60px', height: '550px', overflowY: 'auto' as const, borderRadius: '12px', lineHeight: '2.0', color: '#334155', fontSize: '17px', textAlign: 'justify' as const, fontFamily: 'serif', whiteSpace: 'pre-line' as const };
const btnBack = { padding: '10px 20px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' as const };
const btnContinue = { padding: '15px 40px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold' as const, cursor: 'pointer' };