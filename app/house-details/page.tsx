"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function HouseDocumentsPage() {
  const router = useRouter();

  const documents = [
    { title: "House Sale Deed", desc: "Primary legal instrument for the absolute transfer of house ownership.", path: "/house-sale-deed-info" },
    { title: "Agreement of Sale", desc: "The foundational contract outlining terms before the final registration.", path: "/agreement-of-sale-house-preview" },
    { title: "Gift Sale Deed", desc: "Legal document for the transfer of house property as a gift to family or others.", path: "/gift-deed-house-preview" },
    { title: "Special Power of Attorney", desc: "Authorizes a specific person to act on your behalf for house-related legalities.", path: "/spa-house-preview" },
    { title: "Cancellation House Deed", desc: "A legal document used to nullify or cancel a previously registered house deed.", path: "/cancellation-house-preview" },
  ];

  return (
    <GovPage title="House Documents">
      <div className="gov-toolbar">
        <Link href="/explore">
          <GovButton variant="secondary">← Back</GovButton>
        </Link>
      </div>
      <section className="gov-panel" style={{ marginBottom: 24, textAlign: "center" }}>
        <h1 className="gov-title">House Documents</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Select the legal document you wish to generate or review.
        </p>
        <div className="gov-search" style={{ maxWidth: 720, margin: "0 auto" }}>
          <label htmlFor="house-search" className="gov-sr-only">Search house documents</label>
          <input
            id="house-search"
            type="search"
            placeholder="Search House Documents (e.g., Sale Deed, Agreement of Sale)..."
          />
        </div>
      </section>
      <div className="gov-grid gov-grid-2">
        {documents.map((doc) => (
          <button key={doc.path} type="button" className="gov-card" onClick={() => router.push(doc.path)}>
            <div className="gov-card-icon" aria-hidden="true">Doc</div>
            <h3>{doc.title}</h3>
            <p>{doc.desc}</p>
            <span style={{ display: "inline-block", marginTop: 10, color: "#0f4c81", fontWeight: 700, fontSize: 13 }}>
              Preview Now →
            </span>
          </button>
        ))}
      </div>
    </GovPage>
  );
}
