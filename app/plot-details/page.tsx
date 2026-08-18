"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";

export default function PlotDetailsPage() {
  const router = useRouter();

  const plotDocuments = [
    { title: "Special Power of Attorney", desc: "Authorize a representative to manage plot legalities.", path: "/spa-plot-preview" },
    { title: "Cancellation Deed for Plot", desc: "Revoke a previously registered plot sale agreement.", path: "/cancellation-plot-preview" },
    { title: "Partition Deed for Plot", desc: "Legal division of plot property among joint owners.", path: "/partition-plot-preview" },
    { title: "Gift Deed for Plot", desc: "Transfer plot ownership as a gift to family members.", path: "/gift-plot-preview" },
    { title: "Agreement of Sale (Plot)", desc: "Foundational contract for plot purchase terms.", path: "/agreement-plot-preview" },
    { title: "Death Sale Deed (Plot)", desc: "Plot transfer specifically involving deceased owners.", path: "/death-sale-deed-preview" },
  ];

  return (
    <GovPage title="Plot Documents">
      <div className="gov-toolbar">
        <Link href="/explore">
          <GovButton variant="secondary">← Back</GovButton>
        </Link>
      </div>
      <section className="gov-panel" style={{ marginBottom: 24, textAlign: "center" }}>
        <h1 className="gov-title">Plot Documents</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Select the legal document you wish to generate for your plot property.
        </p>
      </section>
      <div className="gov-grid gov-grid-2">
        {plotDocuments.map((doc) => (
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
