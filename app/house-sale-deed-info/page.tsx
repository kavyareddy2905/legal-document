"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HouseSaleDeedInfo() {
  const router = useRouter();
  const [lang, setLang] = useState('English');

  const translations: any = {
    English: {
      title: "SALE DEED (HOUSE) - PREVIEW",
      btn: "Fill Details in English",
      text: `SALE DEED
      THIS SALE DEED is made and executed on this ___ day of _______, _______ by:- Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the VENDOR) of the first part. [cite: 1, 2]

      IN FAVOUR OF Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. (Hereinafter called the VENDEE) of the Second part. [cite: 3, 4]

      The terms The Vendor and Vendee herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., as the parties themselves. [cite: 4]

      WHEREAS the VENDOR is the absolute Owner of House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C. Roof area of ______ Sft., Situated at _______________________________________, and more fully described schedule hereto. [cite: 5]

      Having purchased the same Vide a Registered Sale Deed. Doct.No.______/______, Registered at S.R.O.Bhongir and since then the VENDOR is in the Possession and absolute enjoyment thereof. The Property stands in municipal records on the name of VENDOR. [cite: 6, 7]

      AND WHEREAS the Vendor has offered to sell the above said Schedule mentioned property, free from all encumbrances, for a total consideration of Rs.__________/- for his/her family necessities and Private affairs and the Purchaser agreed to purchase the same for the said consideration WHEREAS the VENDOR has already received from the said VENDEE the said consideration of Rs.___________/- (Rupees. ___________________________________________ ONLY) the receipt of which the Vendor hereby admits and acknowledges the same. [cite: 8]

      NOW THEREFORE this DEED OF SALE witnesses that in pursuance of the said agreement, and in consideration of the sum of Rs.____________/- already received by the Vendor from the VENDEE the said VENDOR as absolute owner of the said property described in the schedule hereto does hereby sell transfer, convey and assign free from encumbrances all the said property to hold the same to the said VENDEE as absolute owner together with appurtenances belonging hereto and all the estate, right, title, interest and claim whatsoever of the VENDOR in or to the said property hereby conveyed. [cite: 9]

      The VENDEE shall hold and enjoy the same as absolute owner. [cite: 10]

      THE VENDOR hereby covenants with the VENDEE as follows:
      1. The said house shall be entered into and upon by the VENDEE who shall hold and enjoy the same as absolute owner without any interruption from the VENDOR or his/her legal heirs and any persons claiming through the VENDOR. [cite: 11]
      2. The VENDOR has already given vacant, physical possession of the said house to the VENDEE. [cite: 12]
      3. The VENDOR has paid all taxes etc., payable on the said property up to date and the VENDEE will have to pay such taxes etc., payable hereafter. [cite: 13]
      4. The Property is free from all encumbrances, charges, mortgages, prior agreements of sale or lease hold or court attachments and it is not subject to any other litigation. [cite: 14]
      5. The previous title deeds relating to the said property hereby handed over to the VENDEE. [cite: 15]
      6. The VENDOR hereby agrees to co-operate with the VENDEE to get the title of the said property changed in the name of the VENDEE in Revenue/Grampanchayath/Municipal Records. [cite: 16]
      7. The VENDOR does hereby further agree with the VENDEE at all times hereafter at the cost of the VENDEE to do and execute all such lawful acts deeds and things for further and more perfectly assuring the said property to the VENDEE according to the true intent and meaning of this Deed. [cite: 17]
      8. The VENDOR does hereby agrees to keep indemnified the VENDEE from and against all losses, costs, damages and expenses which the VENDEE may sustain by reason of anybody claiming to the said property or due to any defect in title of VENDOR. [cite: 18]

      9. The VENDOR further declares that the schedule Property is not attracted by the provisions of A.P.Plot Reforms (Ceiling on Agricultural Holdings) Act.No.1 of 1973. [cite: 19]

      SCHEDULE OF THE PROPERTY: All That The House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C. Roof area of ______ Sft., Situated at _______________________________________. [cite: 19]

      BOUNDARIES AS FOLLOWS: NORTH: __________ | SOUTH: __________ | EAST: __________ | WEST: __________ [cite: 20]

      ANNEXURE-IA: Description of the property: House bearing No._________________, Assessment No. ______________, Situated at ________________________________________. [cite: 20]
      a) Nature of Roof: R.C.C/Non Roof [cite: 21] | b) Type of Structure: Pillars/Walls only [cite: 21] | c) Age of the Building: (____ years) [cite: 22] | d) Municipal Tax per Annum: Rs.____/- [cite: 22]

      IN WITNESS WHEREOF THE VENDOR and THE VENDEE hereunder unto has/have set his/her/their hand/s to this DEED OF SALE with free will and sound mind and after above contents having been the read over and explained in her language on the day, month and the year first above mentioned in the presence of the following witnesses. [cite: 23]

      WITNESSES: 1. __________________ | 2. __________________ [cite: 23]`
    },
    Telugu: {
      title: "విక్రయ ఒప్పంద పత్రం - ప్రివ్యూ",
      btn: "తెలుగులో వివరాలను నింపండి",
      text: `విక్రయ ఒప్పంద పత్రం (SALE DEED)
      ఈ విక్రయ ఒప్పందం ___ రోజున, _______ నెల, _______ సంవత్సరంలో వ్రాయబడినది. [cite: 1]
      విక్రయదారుడు: శ్రీ/శ్రీమతి ______________________, తండ్రి/భర్త పేరు ______________________, వయస్సు ___ సంవత్సరాలు, వృత్తి: ________________, నివాసం: ఇంటి నంబర్ __________________________. ఆధార్ నంబర్ __________________. [cite: 1, 2]

      ఎవరికి అనుకూలంగా అంటే (కొనుగోలుదారు): శ్రీ/శ్రీమతి ______________________, తండ్రి/భర్త పేరు ______________________, వయస్సు ___ సంవత్సరాలు, నివాసం: ఇంటి నంబర్ __________________________. ఆధార్ నంబర్ __________________. [cite: 3, 4]

      విక్రయదారుడు తన ఇంటి నంబర్ _____________, అసెస్మెంట్ నంబర్ ______________, వైశాల్యం _______ చదరపు గజాల ఆస్తిని మొత్తం రూ. __________/- లకు విక్రయించారు. [cite: 5, 8] విక్రయదారుడు ఇప్పటికే సదరు మొత్తాన్ని స్వీకరించి, ఆస్తిని కొనుగోలుదారుడికి అప్పగించారు. [cite: 8, 12]

      నియమ నిబంధనలు:
      1. కొనుగోలుదారుడు ఈ ఆస్తిని ఎటువంటి అభ్యంతరాలు లేకుండా అనుభవించవచ్చు. [cite: 11]
      2. ఈ ఆస్తిపై ఎటువంటి కోర్టు అటాచ్‌మెంట్‌లు లేదా వివాదాలు లేవు. [cite: 14]
      3. విక్రయదారుడు మున్సిపల్ రికార్డులలో పేరు మార్పుకు సహకరిస్తారు. [cite: 16]

      ఆస్తి షెడ్యూల్: ఇంటి నంబర్ _____________, అసెస్మెంట్ నంబర్ ______________, వైశాల్యం _______ చదరపు గజాలు, ఉన్న ప్రాంతం _______________________________________. [cite: 19, 20]
      సరిహద్దులు: ఉత్తరం: __________, దక్షిణం: __________, తూర్పు: __________, పడమర: __________. [cite: 20]

      సాక్షుల సమక్షంలో ఈ పత్రంపై విక్రయదారుడు మరియు కొనుగోలుదారుడు సంతకాలు చేశారు. [cite: 23]`
    },
    Hindi: {
      title: "विक्रय विलेख - पूर्वावलोकन",
      btn: "हिंदी में विवरण भरें",
      text: `विक्रय विलेख (SALE DEED)
      यह विक्रय विलेख आज दिनांक ___ को निष्पादित किया गया है। [cite: 1]
      विक्रेता: श्री/श्रीमती ______________________, पिता/पति ______________________, आयु ___ वर्ष, व्यवसाय: ________________, निवासी: मकान नंबर __________________________. आधार नंबर __________________. [cite: 1, 2]

      खरीदार: श्री/श्रीमती ______________________, पिता/पति ______________________, आयु ___ वर्ष, निवासी: मकान नंबर __________________________. आधार नंबर __________________. [cite: 3, 4]

      विक्रेता ने अपनी संपत्ति घर नंबर _____________, मूल्यांकन नंबर _____________ को कुल रु. __________/- में बेच दिया है। [cite: 5, 8] विक्रेता ने पहले ही उक्त राशि प्राप्त कर ली है और संपत्ति का कब्जा खरीदार को सौंप दिया है। [cite: 8, 12]

      शर्तें:
      1. खरीदार इस संपत्ति का पूर्ण मालिक होगा। [cite: 10]
      2. संपत्ति सभी ऋणों और कानूनी विवादों से मुक्त है। [cite: 14]
      3. विक्रेता रिकॉर्ड में नाम बदलने में खरीदार का सहयोग करेगा। [cite: 16]

      संपत्ति अनुसूची: घर नंबर _____________, मूल्यांकन नंबर _____________, क्षेत्रफल _______ वर्ग गज, स्थित _______________________________________। [cite: 19, 20]
      सीमाएं: उत्तर: __________, दक्षिण: __________, पूर्व: __________, पश्चिम: __________। [cite: 20]

      गवाहों की उपस्थिति में विक्रेता और खरीदार ने इस विलेख पर हस्ताक्षर किए हैं। [cite: 23]`
    }
  };

  const handleStart = () => {
    localStorage.setItem('selectedLanguage', lang);
    router.push('/house-sale-deed-form');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '40px' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.3)', backdropFilter: 'blur(3px)' }}></div>
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '950px', borderRadius: '15px', padding: '50px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #337ab7', paddingBottom: '15px' }}>
          <h1 style={{ color: '#333', fontSize: '26px', fontWeight: 'bold' }}>{translations[lang].title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #337ab7', borderRadius: '20px', padding: '5px 15px', color: '#337ab7' }}>
            <span style={{ fontSize: '18px' }}>🌐</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)} style={{ border: 'none', background: 'none', fontWeight: 'bold', outline: 'none', cursor: 'pointer' }}>
              <option>English</option>
              <option>Telugu</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        <div style={{ maxHeight: '550px', overflowY: 'auto', border: '1px solid #eee', padding: '40px', borderRadius: '10px', backgroundColor: '#fafafa', lineHeight: '2.2', whiteSpace: 'pre-line', fontSize: '15px', color: '#000', fontFamily: 'serif', textAlign: 'justify' }}>
          {translations[lang].text}
        </div>

        <button onClick={handleStart} style={{ display: 'block', margin: '30px auto 0', padding: '16px 60px', backgroundColor: '#337ab7', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}>
          {translations[lang].btn}
        </button>
      </div>
    </div>
  );
}