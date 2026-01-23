"use client";
import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translateText } from '../utils/translator';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function DocumentPreview() {
  const { lang, t } = useLanguage();
  
  // Define docSheet inside the component or as a constant to fix Ln 27 error
  const docSheet: React.CSSProperties = { 
    backgroundColor: 'white', 
    padding: '60px', 
    maxWidth: '850px', 
    margin: '0 auto', 
    fontFamily: "'Times New Roman', serif" 
  };

  return (
    <div style={{ minHeight: '100vh', padding: '40px' }}>
      <div style={docSheet}>
        <LanguageSwitcher />
        <h1 className="text-center font-bold underline mb-8">{t.agreementTitle}</h1>
        {/* Document Content */}
      </div>
    </div>
  );
}