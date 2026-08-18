"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function ExplorePage() {
  const router = useRouter();
  const { t, lang } = useLanguage();

  return (
    <GovPage
      title={lang === "te" ? "పత్రం రకాన్ని ఎంచుకోండి" : lang === "hi" ? "दस्तावेज़ प्रकार चुनें" : "Select Category"}
      rightSlot={<LanguageSwitcher />}
    >
      <div className="gov-toolbar">
        <GovButton variant="secondary" onClick={() => router.push("/welcome")}>
          ← {t.back || "Back"}
        </GovButton>
      </div>
      <section className="gov-panel" style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 className="gov-title">
          {lang === "te" ? "మీరు ఏమి రిజిస్టర్ చేస్తున్నారు?" : lang === "hi" ? "आप क्या पंजीकृत कर रहे हैं?" : "What are you registering?"}
        </h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          {lang === "te" ? "మీ అవసరానికి సరిపోయే వర్గాన్ని ఎంచుకోండి." : lang === "hi" ? "वह श्रेणी चुनें जो आपके लिए उपयुक्त है।" : "Choose the category that fits your requirements."}
        </p>
      </section>
      <div className="gov-grid gov-grid-3">
        <button type="button" className="gov-card" onClick={() => router.push("/house-details")}>
          <div className="gov-card-icon" aria-hidden="true">H</div>
          <h2>{lang === "te" ? "ఇల్లు" : lang === "hi" ? "घर" : "House"}</h2>
          <p>{lang === "te" ? "నివాస భవనాలు & విల్లాలు" : lang === "hi" ? "आवासीय भवन और विला" : "Residential buildings & villas"}</p>
        </button>
        <button type="button" className="gov-card" onClick={() => router.push("/plot-details")}>
          <div className="gov-card-icon" aria-hidden="true">P</div>
          <h2>{lang === "te" ? "ప్లాట్" : lang === "hi" ? "ప్లాట్" : "Plot"}</h2>
          <p>{lang === "te" ? "ఓపెన్ ల్యాండ్ & వ్యవసాయ భూములు" : lang === "hi" ? "खुली भूमि और कृषि भूखंड" : "Open land & agricultural plots"}</p>
        </button>
        <button type="button" className="gov-card" onClick={() => router.push("/employment-details")}>
          <div className="gov-card-icon" aria-hidden="true">E</div>
          <h2>{lang === "te" ? "ఉద్యోగం" : lang === "hi" ? "रोज़गार" : "Employment"}</h2>
          <p>{lang === "te" ? "కాంట్రాక్టులు & ఆఫర్ లెటర్స్" : lang === "hi" ? "अनुबंध और प्रस्ताव पत्र" : "Contracts, Offer Letters & Agreements"}</p>
        </button>
      </div>
    </GovPage>
  );
}
