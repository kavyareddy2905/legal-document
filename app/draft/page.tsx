"use client";
import React, { useState, useEffect } from 'react';
import { Volume2, Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { translateText } from '../utils/translator';
import { translations } from '../constants/translations';

export default function DraftPage() {
  const { t, lang } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [translatedText, setTranslatedText] = useState(t);

  useEffect(() => {
    async function performTranslation() {
      const keys = ['agreementTitle', 'legalBody', 'vendorPart', 'vendeePart', 'theoryHeading', 'theoryBody'];
      let localCopy = { ...t };
      
      for (const key of keys) {
        // Correctly references the English base from the constants file
        const original = (translations.en as any)[key];
        localCopy[key] = await translateText(original, lang);
      }
      setTranslatedText(localCopy);
    }
    performTranslation();
  }, [lang, t]);

  const handleListen = () => {
    const synth = window.speechSynthesis;
    if (isSpeaking) { synth.cancel(); setIsSpeaking(false); return; }
    
    const content = document.getElementById('legal-doc')?.innerText;
    const utterance = new SpeechSynthesisUtterance(content);
    // Dynamic voice language based on selection
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between mb-6">
        <Link href="/form" className="flex items-center gap-2 font-bold text-slate-600">
          <ArrowLeft size={20}/> {translatedText.backToSelection}
        </Link>
        <div className="flex gap-4">
          <button onClick={handleListen} className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg font-bold">
            <Volume2 size={18}/> {isSpeaking ? "STOP" : translatedText.readAloud}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2B6CB0] text-white rounded-lg font-bold">
            <Download size={18}/> {translatedText.printPDF}
          </button>
        </div>
      </div>

      <div id="legal-doc" className="bg-white p-16 shadow-xl max-w-[800px] mx-auto min-h-[1000px]">
        <h1 className="text-center text-2xl font-black underline mb-12">{translatedText.agreementTitle}</h1>
        <div className="space-y-6 text-justify leading-loose">
          <p>{translatedText.legalBody}</p>
          <p><strong>VENDOR:</strong> {translatedText.vendorPart}</p>
          <p><strong>VENDEE:</strong> {translatedText.vendeePart}</p>
        </div>
      </div>
    </div>
  );
}