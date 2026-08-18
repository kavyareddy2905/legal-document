"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function RegistrationInfo() {
  const router = useRouter();

  return (
    <GovPage title="Required Documents for Registration">
      <div className="gov-toolbar">
        <GovButton variant="secondary" onClick={() => router.push("/welcome")}>
          ← Back to Dashboard
        </GovButton>
      </div>
      <h1 className="gov-title" style={{ textAlign: "center" }}>Required Documents for Registration</h1>
      <div className="gov-grid gov-grid-2">
        <section className="gov-panel">
          <h2 className="gov-title" style={{ fontSize: "1.15rem" }}>Documents to Generate</h2>
          <div className="gov-toolbar">
            <span>Sale Agreement</span>
            <GovButton variant="secondary" onClick={() => router.push("/house-sale-deed-form")}>
              Generate Now
            </GovButton>
          </div>
          <div className="gov-toolbar">
            <span>Affidavit of Title</span>
            <GovButton variant="secondary">Generate Now</GovButton>
          </div>
          <div className="gov-toolbar">
            <span>No Objection Certificate (NOC)</span>
            <GovButton variant="secondary">Generate Now</GovButton>
          </div>
        </section>
        <section className="gov-panel">
          <h2 className="gov-title" style={{ fontSize: "1.15rem" }}>Required Attachments (to be uploaded)</h2>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 2, color: "#1a2332" }}>
            <li>PAN Card Copy</li>
            <li>Aadhaar Card Copy</li>
            <li>Latest Property Tax Receipt</li>
            <li>Passport Size Photographs</li>
          </ul>
        </section>
      </div>
    </GovPage>
  );
}
