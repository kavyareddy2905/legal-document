"use client";
import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div className="lang-switcher">
      <label htmlFor="language-select">Language</label>
      <select
        id="language-select"
        value={lang}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Select document language"
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी (Hindi)</option>
        <option value="te">తెలుగు (Telugu)</option>
      </select>
      <style jsx>{`
        .lang-switcher {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          border: 1px solid #8a9bb0;
          padding: 4px 10px;
          min-height: 44px;
        }
        label {
          font-size: 12px;
          font-weight: 700;
          color: #0b1f3a;
          white-space: nowrap;
        }
        select {
          border: 0;
          background: transparent;
          font-size: 14px;
          font-weight: 600;
          color: #1a2332;
          min-height: 36px;
        }
      `}</style>
    </div>
  );
}
