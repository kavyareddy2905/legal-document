"use client";
import React, { useEffect, useState, Suspense, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import { translateText, speakText, type SpeechController } from '../utils/translator';

function PreviewContent() {
  const router = useRouter();
  const { lang } = useLanguage();
  const [body, setBody] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<SpeechController | null>(null);

  useEffect(() => {
    const loadTemplate = async () => {
      // 100% WORD-TO-WORD FROM OFFER LETTER PDF 
      const template = `OFFER LETTER
Date: ___________

To,
Mr/Ms ______________________
Address: ________________________________________________

Dear Candidate, [cite: 6]
We are pleased to inform you that you have been selected for the position of ______________________ with ______________________ based on your performance in the selection process. [cite: 7-9]

1. Position: ______________________ [cite: 10]
2. Date of Joining: ___________ [cite: 11]
3. Work Location: ______________________ [cite: 12]
4. Employment Type: Full Time / Probationary [cite: 13]
5. Salary / Stipend: Rs. ___________ per month [cite: 14, 17]

Terms and Conditions: [cite: 15]
• You will be on probation for a period of ___________ months. [cite: 16, 18]
• You shall abide by all company rules, policies, and code of conduct. [cite: 20]
• You may be required to sign a Service Agreement / NDA if applicable. [cite: 21]
• Your employment may be terminated by either party with prior notice as per company policy. [cite: 22]

Please sign and return a copy of this letter as a token of acceptance. [cite: 23]
We welcome you to our organization and look forward to a successful association. [cite: 24]

Sincerely, [cite: 25]
Authorized Signatory [cite: 26]
Company Seal [cite: 27]

ACCEPTANCE [cite: 28]
I, ______________________, hereby accept the above offer and agree to the terms and conditions mentioned herein. [cite: 29-30, 33]

Signature of Candidate: ________________ [cite: 31]
Date: ________________ [cite: 32]`;
      
      const final = lang !== 'en' ? await translateText(template, lang) : template;
      setBody(final);
    };
    loadTemplate();
  }, [lang]);

  const handleListen = async () => {
    if (isSpeaking || !body) return;
    setIsSpeaking(true);
    // Remove underscores so TTS provides a clean reading
    const voiceCode = lang === 'hi' ? 'hi-IN' : lang === 'te' ? 'te-IN' : 'en-IN';
    const audio = await speakText(body.replace(/_/g, ""), voiceCode);
    if (audio) { 
      audioRef.current = audio; 
      audio.onended = () => setIsSpeaking(false); 
      audio.onerror = () => setIsSpeaking(false);
    } else { 
      setIsSpeaking(false); 
    }
  };

  const handleStop = () => { 
    if (audioRef.current) { 
      audioRef.current.pause(); 
      audioRef.current.currentTime = 0;
      setIsSpeaking(false); 
      audioRef.current = null;
    } 
  };

  return (
    <div className="gov-main">
      <div className="gov-panel">
        <div className="gov-toolbar">
          <button type="button" className="gov-btn gov-btn--secondary" onClick={() => router.back()}>← Back</button>
          <div className="gov-toolbar-actions">
            {!isSpeaking ? (
              <button type="button" className="gov-btn gov-btn--listen" onClick={handleListen}>Listen draft</button>
            ) : (
              <button type="button" className="gov-btn gov-btn--danger" onClick={handleStop}>Stop speaking</button>
            )}
          </div>
        </div>
        <h2 className="gov-title" style={{ textAlign: "center" }}>OFFER LETTER - PREVIEW</h2>
        <article className="gov-doc">{body || "Loading document…"}</article>
        <button
          type="button"
          className="gov-btn gov-btn--primary gov-btn--block"
          style={{ marginTop: 24 }}
          onClick={() => router.push("/employment-offer-form")}
        >
          Proceed to Fill Details →
        </button>
      </div>
    </div>
  );
}

export default function OfferPreview() { return <Suspense fallback={<div className="gov-loading" role="status"><div className="gov-spinner" aria-hidden="true" /><p>Loading document…</p></div>}><PreviewContent /></Suspense>; }
