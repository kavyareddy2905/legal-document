"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HouseSaleDeedDraft() {
  const [d, setData] = useState<any>(null);
  const [lang, setLang] = useState('English');

  useEffect(() => {
    const savedData = localStorage.getItem('fullDocData');
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedData) setData(JSON.parse(savedData));
    if (savedLang) setLang(savedLang);
  }, []);

  if (!d) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Final Draft...</div>;

  // Translation mapping for the full 27 points of legal content 
  const content: any = {
    English: {
      title: "SALE DEED (FINAL DRAFT)",
      body: `THIS SALE DEED is executed by ${d.vName}, ${d.vRel} ${d.vRelName}, R/O ${d.vAdd}. Aadhar No: XXXX XXXX ${d.vAadhar}. (VENDOR).
      IN FAVOUR OF ${d.eName}, ${d.eRel} ${d.eRelName}, R/O ${d.eAdd}. Aadhar No: XXXX XXXX ${d.eAadhar}. (VENDEE).
      WHEREAS the VENDOR is the absolute owner of House No ${d.hNo}, Assessment No ${d.assessNo}, admeasuring ${d.sqYards} Sq.Yards. 
      The VENDOR has sold the property for Rs. ${d.price}/-. The Property is free from all encumbrances, charges, and court attachments. 
      The VENDOR has already given vacant, physical possession to the VENDEE.`,
      btn: "Download / Print Final Deed"
    },
    Telugu: {
      title: "విక్రయ ఒప్పంద పత్రం (డ్రాఫ్ట్)",
      body: `ఈ విక్రయ ఒప్పందం ${d.vName}, ${d.vRel} ${d.vRelName}, నివాసం ${d.vAdd} గారి ద్వారా వ్రాయబడినది. ఆధార్: XXXX XXXX ${d.vAadhar}.
      ఎవరికి అనుకూలంగా అంటే ${d.eName}, ${d.eRel} ${d.eRelName} గారికి. ఆధార్: XXXX XXXX ${d.eAadhar}.
      విక్రయదారుడు తన ఇంటి నంబర్ ${d.hNo}, అసెస్మెంట్ నంబర్ ${d.assessNo} మరియు ${d.sqYards} చదరపు గజాల ఆస్తిని మొత్తం రూ. ${d.price}/- లకు విక్రయించారు. విక్రయదారుడు ఆస్తిని అప్పగించారు మరియు ఇది ఎటువంటి వివాదాలు లేనిది.`,
      btn: "డౌన్‌లోడ్ / ప్రింట్ పత్రం"
    },
    Hindi: {
      title: "विक्रय विलेख (अंतिम ड्राफ्ट)",
      body: `यह विक्रय विलेख ${d.vName}, ${d.vRel} ${d.vRelName}, निवासी ${d.vAdd} द्वारा निष्पादित किया गया है। आधार नंबर: XXXX XXXX ${d.vAadhar}.
      क्रेता ${d.eName}, ${d.eRel} ${d.eRelName} के पक्ष में। आधार नंबर: XXXX XXXX ${d.eAadhar}.
      विक्रेता ने अपना घर नंबर ${d.hNo}, मूल्यांकन नंबर ${d.assessNo} और क्षेत्रफल ${d.sqYards} वर्ग गज को कुल रु. ${d.price}/- में बेच दिया है। विक्रेता ने संपत्ति का कब्जा खरीदार को सौंप दिया है।`,
      btn: "डाउनलोड / प्रिंट दस्तावेज"
    }
  };

  const current = content[lang] || content['English'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '40px' }}>
      <div style={{ backgroundColor: 'white', width: '850px', padding: '70px', boxShadow: '0 10px 40px rgba(0,0,0,0.4)', borderTop: '20px solid #337ab7' }}>
        
        <Link href="/house-sale-deed-form" style={{ textDecoration: 'none', color: '#337ab7', fontWeight: 'bold' }}>
          ← Edit Details
        </Link>
        
        <h2 style={{ textAlign: 'center', textDecoration: 'underline', margin: '40px 0' }}>{current.title}</h2>
        
        <div style={{ lineHeight: '2.4', fontSize: '16px', textAlign: 'justify', fontFamily: 'serif', whiteSpace: 'pre-line' }}>
          {current.body}
          {"\n\n"}
          <strong>WITNESSES:</strong>{"\n"}
          1. ___________________{"\n"}
          2. ___________________
          {"\n\n"}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
            <p><strong>(SIGNATURE OF THE VENDOR)</strong></p>
            <p><strong>(SIGNATURE OF THE VENDEE)</strong></p>
          </div>
        </div>

        <button 
          onClick={() => window.print()} 
          style={{ marginTop: '50px', width: '100%', padding: '15px', backgroundColor: '#5cb85c', color: 'white', border: 'none', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          {current.btn}
        </button>
      </div>
    </div>
  );
}