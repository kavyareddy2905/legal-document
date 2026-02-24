"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function ExplorePage() {
  const router = useRouter();
  const { t, lang } = useLanguage();

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* --- BACKGROUND LOGIC --- */}
      <div style={{ 
        position: 'fixed', inset: 0, zIndex: -1, 
        backgroundImage: "url('/legal-bg.jpg')", 
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}></div>

      {/* TOP NAV BAR */}
      <nav style={{ padding: '20px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button 
            onClick={() => router.push('/welcome')} 
            style={backBtnStyle}
          >
            ← {t.back || "Back"}
          </button>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#1e293b', marginLeft: '20px', fontFamily: 'serif' }}>
            {lang === 'te' ? 'పత్రం రకాన్ని ఎంచుకోండి' : lang === 'hi' ? 'दस्तावेज़ प्रकार चुनें' : 'Select Category'}
          </div>
        </div>
        <LanguageSwitcher />
      </nav>

      {/* MAIN CONTENT AREA */}
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '50px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#1e293b', marginBottom: '8px' }}>
          {lang === 'te' ? 'మీరు ఏమి రిజిస్టర్ చేస్తున్నారు?' : lang === 'hi' ? 'आप क्या पंजीकृत कर रहे हैं?' : 'What are you registering?'}
        </h1>
        <p style={{ fontSize: '16px', color: '#475569', marginBottom: '40px' }}>
          {lang === 'te' ? 'మీ అవసరానికి సరిపోయే వర్గాన్ని ఎంచుకోండి.' : lang === 'hi' ? 'वह श्रेणी चुनें जो आपके लिए उपयुक्त है।' : 'Choose the category that fits your requirements.'}
        </p>

        {/* 💎 COMPACT FEATURE CARDS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', flexWrap: 'wrap', width: '90%', maxWidth: '1050px' }}>
          
          {/* House Selection Card */}
          <div onClick={() => router.push('/house-details')} style={mainCardStyle} className="hover-card blue-glow">
            <div style={iconBadgeStyle}>🏠</div>
            <h2 style={cardTextStyle}>{lang === 'te' ? 'ఇల్లు' : lang === 'hi' ? 'घर' : 'House'}</h2>
            <p style={cardSubTextStyle}>{lang === 'te' ? 'నివాస భవనాలు & విల్లాలు' : lang === 'hi' ? 'आवासीय भवन और विला' : 'Residential buildings & villas'}</p>
          </div>

          {/* Plot Selection Card */}
          <div onClick={() => router.push('/plot-details')} style={mainCardStyle} className="hover-card purple-glow">
            <div style={iconBadgeStyle}>📄</div>
            <h2 style={cardTextStyle}>{lang === 'te' ? 'ప్లాట్' : lang === 'hi' ? 'ప్లాట్' : 'Plot'}</h2>
            <p style={cardSubTextStyle}>{lang === 'te' ? 'ఓపెన్ ల్యాండ్ & వ్యవసాయ భూములు' : lang === 'hi' ? 'खुली भूमि और कृषि भूखंड' : 'Open land & agricultural plots'}</p>
          </div>

          {/* Employment Selection Card */}
          <div onClick={() => router.push('/employment-details')} style={mainCardStyle} className="hover-card green-glow">
            <div style={iconBadgeStyle}>💼</div>
            <h2 style={cardTextStyle}>{lang === 'te' ? 'ఉద్యోగం' : lang === 'hi' ? 'रोज़गार' : 'Employment'}</h2>
            <p style={cardSubTextStyle}>{lang === 'te' ? 'కాంట్రాక్టులు & ఆఫర్ లెటర్స్' : lang === 'hi' ? 'अनुबंध और प्रस्ताव पत्र' : 'Contracts, Offer Letters & Agreements'}</p>
          </div>
          
        </div>
      </main>

      {/* DYNAMIC HOVER EFFECTS */}
      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-5px);
          background-color: rgba(255, 255, 255, 1);
        }
        .blue-glow:hover {
          border-color: #3b82f6 !important;
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.2);
        }
        .purple-glow:hover {
          border-color: #8b5cf6 !important;
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.2);
        }
        .green-glow:hover {
          border-color: #10b981 !important;
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.2);
        }
      `}</style>
    </div>
  );
}

// 💎 REFINED COMPACT STYLES
const mainCardStyle = { 
  position: 'relative' as const,
  backgroundColor: 'rgba(255, 255, 255, 0.94)', 
  backdropFilter: 'blur(10px)', 
  padding: '30px 20px', 
  borderRadius: '25px', 
  width: '280px',
  cursor: 'pointer', 
  transition: 'all 0.3s ease', 
  border: '2px solid rgba(255, 255, 255, 0.5)',
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center' as const,
  boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
};

const iconBadgeStyle = { fontSize: '40px', marginBottom: '12px' }; // Icons made smaller
const cardTextStyle = { fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: 0 };
const cardSubTextStyle = { fontSize: '13px', color: '#64748b', marginTop: '8px', fontWeight: '500' };
const backBtnStyle = { padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: 'white', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' };