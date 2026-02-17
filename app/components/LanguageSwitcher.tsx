"use client";
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  // Ensure changeLanguage matches the function name in your Context
  const { lang, changeLanguage } = useLanguage();

  return (
    <div style={containerStyle}>
      <div style={wrapperStyle}>
        <span style={labelStyle}>🌐</span>
        <select 
          value={lang} 
          onChange={(e) => changeLanguage(e.target.value)} 
          style={selectStyle}
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी (Hindi)</option>
          <option value="te">తెలుగు (Telugu)</option>
        </select>
      </div>
    </div>
  );
}

// STYLES
const containerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  marginBottom: '15px'
};

const wrapperStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  backgroundColor: '#fff',
  padding: '4px 12px',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
};

const labelStyle: React.CSSProperties = {
  fontSize: '16px'
};

const selectStyle: React.CSSProperties = {
  border: 'none',
  backgroundColor: 'transparent',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  outline: 'none',
  color: '#334155'
};