"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <GovPage>
      <section className="gov-panel" style={{ textAlign: "center", marginBottom: 24 }}>
        <p className="gov-kicker">Documentation workspace</p>
        <h1 className="gov-title">Welcome to LegalDoc Assist</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Efficient, professional, and simplified legal documentation.
        </p>
      </section>

      <div className="gov-grid gov-grid-2">
        <button type="button" className="gov-card" onClick={() => router.push("/guides")}>
          <div className="gov-card-icon" aria-hidden="true">01</div>
          <h2>Required Documents for Registration</h2>
          <p>Checklist for all legal property filings</p>
        </button>
        <button type="button" className="gov-card" onClick={() => router.push("/explore")}>
          <div className="gov-card-icon" aria-hidden="true">02</div>
          <h2>Explore Template Vault</h2>
          <p>Professional Deeds, SPAs, and Agreements</p>
        </button>
      </div>
    </GovPage>
  );
}
