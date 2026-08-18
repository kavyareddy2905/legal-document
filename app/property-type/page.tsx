"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";

export default function PropertyTypePage() {
  const router = useRouter();

  return (
    <GovPage title="Select Property Type" narrow>
      <div className="gov-panel" style={{ textAlign: "center" }}>
        <h1 className="gov-title">Select Property Type</h1>
        <p className="gov-lede" style={{ marginLeft: "auto", marginRight: "auto" }}>
          Choose the category for your legal documentation
        </p>
        <div className="gov-grid gov-grid-2">
          <button type="button" className="gov-card" onClick={() => router.push("/house-details")}>
            <div className="gov-card-icon" aria-hidden="true">H</div>
            <h2>House</h2>
          </button>
          <button type="button" className="gov-card" onClick={() => router.push("/plot-details")}>
            <div className="gov-card-icon" aria-hidden="true">P</div>
            <h2>Plot</h2>
          </button>
        </div>
      </div>
    </GovPage>
  );
}
