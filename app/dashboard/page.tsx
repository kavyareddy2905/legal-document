"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";

export default function PremiumDashboard() {
  const router = useRouter();

  const features = [
    { title: "Property Selection", icon: "01", desc: "Select House or Plot documents", link: "/explore" },
    { title: "Drafting Vault", icon: "02", desc: "Access your saved legal drafts", link: "/vault" },
    { title: "Step-by-Step Guide", icon: "03", desc: "Registration process walkthrough", link: "/guides" },
  ];

  return (
    <GovPage>
      <section className="gov-panel" style={{ marginBottom: 24 }}>
        <p className="gov-kicker">Counsel workspace</p>
        <h1 className="gov-title">Welcome, Counsel.</h1>
        <p className="gov-lede">Precision-driven legal document generation.</p>
      </section>
      <div className="gov-grid gov-grid-3">
        {features.map((item) => (
          <button key={item.title} type="button" className="gov-card" onClick={() => router.push(item.link)}>
            <div className="gov-card-icon" aria-hidden="true">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </button>
        ))}
      </div>
    </GovPage>
  );
}
