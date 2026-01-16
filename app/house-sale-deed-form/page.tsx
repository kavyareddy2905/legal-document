"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HouseSaleDeedForm() {
  const router = useRouter();
  const [lang, setLang] = useState('English');

  // Complete state for all 27+ blanks identified in the document 
  const [formData, setFormData] = useState({
    vName: '', vRel: 'S/O', vRelName: '', vAge: '', vOcc: '', vAdd: '', vAadhar: '',
    eName: '', eRel: 'S/O', eRelName: '', eAge: '', eOcc: '', eAdd: '', eAadhar: '',
    hNo: '', assessNo: '', sqYards: '', price: '',
    north: '', south: '', east: '', west: ''
  });

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) setLang(savedLang);
  }, []);

  // Comprehensive UI Translations
  const ui: any = {
    English: {
      title: "Complete All Document Blanks",
      vendor: "Vendor Details (Seller)",
      vendee: "Vendee Details (Buyer)",
      property: "Property Schedule & Boundaries",
      next: "Next: View Draft",
      name: "Full Name", relName: "Relation Name", age: "Age", occ: "Occupation", add: "Full Address", price: "Price (Rs)"
    },
    Hindi: {
      title: "दस्तावेज़ के सभी रिक्त स्थान भरें",
      vendor: "विक्रेता का विवरण (विक्रेता)",
      vendee: "क्रेता का विवरण (खरीदार)",
      property: "संपत्ति अनुसूची और सीमाएं",
      next: "अगला: ड्राफ्ट देखें",
      name: "पूरा नाम", relName: "संबंधी का नाम", age: "आयु", occ: "व्यवसाय", add: "पूरा पता", price: "कीमत (रुपये)"
    },
    Telugu: {
      title: "వివరాలను నింపండి",
      vendor: "విక్రయదారుని వివరాలు (Seller)",
      vendee: "కొనుగోలుదారుని వివరాలు (Buyer)",
      property: "ఆస్తి షెడ్యూల్ మరియు సరిహద్దులు",
      next: "తదుపరి: డ్రాఫ్ట్ చూడండి",
      name: "పూర్తి పేరు", relName: "సంబంధిత వ్యక్తి పేరు", age: "వయస్సు", occ: "వృత్తి", add: "పూర్తి చిరునామా", price: "ధర (రూ)"
    }
  };

  const t = ui[lang] || ui['English'];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('fullDocData', JSON.stringify(formData));
    router.push('/house-sale-deed-draft');
  };

  const aadharInput = (key: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', border: '1px solid #ccc', borderRadius: '6px', backgroundColor: 'white' }}>
      <span style={{ color: '#999', fontWeight: 'bold' }}>XXXX XXXX</span>
      <input type="text" maxLength={4} placeholder="0000" required onChange={(e) => setFormData({...formData, [key]: e.target.value})} style={{ flex: 1, border: 'none', outline: 'none', fontWeight: 'bold' }} />
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', padding: '50px 0', display: 'flex', justifyContent: 'center' }}>
      <div style={{ backgroundColor: 'white', width: '1000px', borderRadius: '15px', padding: '40px', boxShadow: '0 25px 60px rgba(0,0,0,0.3)' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#333' }}>{t.title}</h1>
        
        <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            
            {/* VENDOR */}
            <div style={{ backgroundColor: '#f9f9f9', padding: '25px', borderRadius: '10px', border: '1px solid #eee' }}>
              <h3 style={{ color: '#337ab7', marginBottom: '20px' }}>{t.vendor}</h3>
              <input placeholder={t.name} required onChange={(e)=>setFormData({...formData, vName: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}><option>S/O</option><option>D/O</option><option>W/O</option></select>
                <input placeholder={t.relName} required onChange={(e)=>setFormData({...formData, vRelName: e.target.value})} style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
              <input placeholder={t.add} required onChange={(e)=>setFormData({...formData, vAdd: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              {aadharInput('vAadhar')}
            </div>

            {/* VENDEE */}
            <div style={{ backgroundColor: '#f9f9f9', padding: '25px', borderRadius: '10px', border: '1px solid #eee' }}>
              <h3 style={{ color: '#337ab7', marginBottom: '20px' }}>{t.vendee}</h3>
              <input placeholder={t.name} required onChange={(e)=>setFormData({...formData, eName: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <select style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}><option>S/O</option><option>D/O</option><option>W/O</option></select>
                <input placeholder={t.relName} required onChange={(e)=>setFormData({...formData, eRelName: e.target.value})} style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </div>
              <input placeholder={t.add} required onChange={(e)=>setFormData({...formData, eAdd: e.target.value})} style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              {aadharInput('eAadhar')}
            </div>
          </div>

          {/* PROPERTY SCHEDULE */}
          <div style={{ backgroundColor: '#f0f7ff', padding: '25px', borderRadius: '10px', border: '1px solid #d0e3ff' }}>
            <h3 style={{ color: '#337ab7', marginBottom: '20px' }}>{t.property}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '15px' }}>
              <input placeholder="House No." required onChange={(e)=>setFormData({...formData, hNo: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <input placeholder="Assessment No." required onChange={(e)=>setFormData({...formData, assessNo: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <input placeholder="Sq.Yards" required onChange={(e)=>setFormData({...formData, sqYards: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              <input placeholder={t.price} required onChange={(e)=>setFormData({...formData, price: e.target.value})} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
            </div>
          </div>

          <button type="submit" style={{ alignSelf: 'center', width: '400px', padding: '18px', backgroundColor: '#337ab7', color: 'white', border: 'none', borderRadius: '10px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>
            {t.next}
          </button>
        </form>
      </div>
    </div>
  );
}