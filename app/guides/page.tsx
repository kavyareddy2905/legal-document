"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function RegistrationGuides() {
  const router = useRouter();

  const requirements = [
    { id: "01", category: "Identity Proofs", items: ["Aadhar Card of all parties", "PAN Card (Mandatory)", "Passport size photographs"] },
    { id: "02", category: "Property Documents", items: ["Original Title Deed", "Encumbrance Certificate (EC)", "Latest Tax Receipts", "Property Sketch / Map & Boundaries"] },
    { id: "03", category: "Stamp Duty & Fees", items: ["Stamp Duty Receipt", "Registration Fee Receipt", "Challan / Online Payment Proof"] },
    { id: "04", category: "Ownership Proof", items: ["Previous Sale Deed", "Chain of Ownership (Possession Link)", "Survey / CTS Number Verification"] },
    { id: "05", category: "Approvals & NOC", items: ["Building Plan Approval (for Houses)", "Layout Approval (for Plots)", "No Objection Certificate (NOC)"] },
    { id: "06", category: "Witness Requirements", items: ["Two witnesses with ID proofs", "Physical presence during registration"] },
    { id: "07", category: "AI Legal Check", items: ["Missing Document Verification", "AI Risk Flagging for EC/Tax", "Automatic Required Doc Suggestions"] },
  ];

  return (
    <GovPage title="Registration Checklist">
      <div className="gov-toolbar">
        <GovButton variant="secondary" onClick={() => router.back()}>
          ← Back
        </GovButton>
      </div>
      <header className="gov-panel" style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 className="gov-title">Registration Checklist</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Ensure you have these documents ready before visiting the Sub-Registrar office.
        </p>
      </header>
      <div className="gov-grid gov-grid-3">
        {requirements.map((req) => (
          <article key={req.id} className="gov-panel">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <span className="gov-badge gov-badge--submitted">{req.id}</span>
              <h2 className="gov-title" style={{ fontSize: "1.1rem", margin: 0 }}>{req.category}</h2>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: "#4a5568", lineHeight: 1.9 }}>
              {req.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </GovPage>
  );
}
