"use client";
import React from "react";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";
import GovPage from "../components/ui/GovPage";
import DocumentPaper from "../components/ui/DocumentPaper";

export default function DocumentPreview() {
  const { t } = useLanguage();

  return (
    <GovPage>
      <div className="gov-toolbar">
        <LanguageSwitcher />
      </div>
      <DocumentPaper title={t.agreementTitle} />
    </GovPage>
  );
}
