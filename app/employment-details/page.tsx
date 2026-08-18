"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function EmploymentDetails() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const docs = [
    {
      id: "offer",
      title: "Offer Letter",
      desc: "Formal selection document including full terms and conditions.",
      route: "/employment-offer-preview",
    },
    {
      id: "bond",
      title: "Service Bond Agreement",
      desc: "Agreement for minimum service period and training cost recovery.",
      route: "/employment-bond-preview",
    },
    {
      id: "nca",
      title: "Non-Compete Agreement (NCA)",
      desc: "Protects business interests from competitive activities.",
      route: "/employment-nca-preview",
    },
  ];

  const filteredDocs = docs.filter((doc) =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <GovPage title="Employment Documents">
      <section className="gov-panel" style={{ marginBottom: 24, textAlign: "center" }}>
        <h1 className="gov-title">Employment Documents</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Select a document to begin the generation process.
        </p>
        <div className="gov-search" style={{ maxWidth: 600, margin: "0 auto" }}>
          <label htmlFor="emp-search" className="gov-sr-only">Search employment documents</label>
          <input
            id="emp-search"
            placeholder="Search for a document (e.g., Bond, Offer)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>
      <div className="gov-grid gov-grid-2">
        {filteredDocs.map((doc) => (
          <article key={doc.id} className="gov-panel" style={{ display: "flex", gap: 16 }}>
            <div className="gov-card-icon" aria-hidden="true">Doc</div>
            <div>
              <h3 className="gov-title" style={{ fontSize: "1.15rem" }}>{doc.title}</h3>
              <p className="gov-lede">{doc.desc}</p>
              <GovButton variant="secondary" onClick={() => router.push(doc.route)}>
                Preview Now →
              </GovButton>
            </div>
          </article>
        ))}
      </div>
    </GovPage>
  );
}
