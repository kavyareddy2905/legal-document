"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import GovHeader from "./components/ui/GovHeader";
import GovFooter from "./components/ui/GovFooter";
import GovSidebar from "./components/ui/GovSidebar";
import LegalChatbot from "../components/LegalChatbot";

const PAGE_TITLES: Record<string, string> = {
  "/": "Sign in",
  "/login": "Login",
  "/signup": "Create account",
  "/welcome": "Home dashboard",
  "/dashboard": "Dashboard",
  "/explore": "Select category",
  "/vault": "Saved documents",
  "/guides": "Registration checklist",
  "/house-details": "House documents",
  "/plot-details": "Plot documents",
  "/employment-details": "Employment documents",
  "/property-type": "Select property type",
  "/registration-info": "Registration documents",
  "/house-sale-deed-info": "Sale deed preview",
  "/house-sale-deed-form": "Sale deed details",
  "/house-sale-deed-draft": "Sale deed draft",
  "/house-sale-deed-download": "Sale deed download",
  "/preview": "Document preview",
  "/draft": "Document draft",
};

function titleFor(path: string) {
  if (PAGE_TITLES[path]) return PAGE_TITLES[path];
  if (path.includes("preview")) return "Document preview";
  if (path.includes("form")) return "Complete document details";
  if (path.includes("draft")) return "Generated draft";
  return "Legal documentation service";
}

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAuth = pathname === "/" || pathname === "/login" || pathname === "/signup";

  return (
    <div className="gov-page">
      <GovHeader
        title={isAuth ? undefined : titleFor(pathname)}
        showMenu={!isAuth}
        onMenuClick={() => setMenuOpen(true)}
      />
      <div className="gov-page-body">{children}</div>
      {!isAuth && <GovSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />}
      <GovFooter />
      {!isAuth && <LegalChatbot />}
    </div>
  );
}
