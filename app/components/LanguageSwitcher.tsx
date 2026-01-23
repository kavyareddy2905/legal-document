"use client";
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div style={containerStyle}>
      <select 
        value={lang} 
        onChange={(e) => changeLanguage(e.target.value)} 
        style={selectStyle}
      >
        <option value="en">🇺🇸 English</option>
        <option value="hi">🇮🇳 हिन्दी (Hindi)</option>
        <option value="te">🇮🇳 తెలుగు (Telugu)</option>
      </select>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  marginBottom: '15px'
};

const selectStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  backgroundColor: '#fff',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  outline: 'none',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};