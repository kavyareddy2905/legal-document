"use client";
import React, { useState, useEffect } from "react";
import { Volume2, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { translateText } from "../utils/translator";
import { translations } from "../constants/translations";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";
import DocumentPaper from "../components/ui/DocumentPaper";

export default function DraftPage() {
  const { t, lang } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [translatedText, setTranslatedText] = useState(t);

  useEffect(() => {
    async function performTranslation() {
      const keys = ["agreementTitle", "legalBody", "vendorPart", "vendeePart", "theoryHeading", "theoryBody"] as const;
      const localCopy = { ...t };

      for (const key of keys) {
        const original = translations.en[key];
        localCopy[key] = await translateText(original, lang);
      }
      setTranslatedText(localCopy);
    }
    performTranslation();
  }, [lang, t]);

  const handleListen = () => {
    const synth = window.speechSynthesis;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const content = document.getElementById("legal-doc")?.innerText;
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-US";
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <GovPage>
      <div className="gov-toolbar no-print">
        <Link href="/form" className="gov-btn gov-btn--secondary">
          <ArrowLeft size={18} /> {translatedText.backToSelection}
        </Link>
        <div className="gov-toolbar-actions">
          <GovButton variant={isSpeaking ? "danger" : "listen"} onClick={handleListen}>
            <Volume2 size={18} /> {isSpeaking ? "Stop" : translatedText.readAloud}
          </GovButton>
          <GovButton variant="success" onClick={() => window.print()}>
            <Download size={18} /> {translatedText.printPDF}
          </GovButton>
        </div>
      </div>

      <div id="legal-doc">
        <DocumentPaper title={translatedText.agreementTitle}>
          <p>{translatedText.legalBody}</p>
          <p><strong>VENDOR:</strong> {translatedText.vendorPart}</p>
          <p><strong>VENDEE:</strong> {translatedText.vendeePart}</p>
        </DocumentPaper>
      </div>
    </GovPage>
  );
}
