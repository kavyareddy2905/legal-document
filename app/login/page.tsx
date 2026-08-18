"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import GovButton from "../components/ui/GovButton";
import { Notice } from "../components/ui/DocumentPaper";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Logging in with:", email);
    localStorage.setItem("userEmail", email);
    router.push("/welcome");
  };

  return (
    <main className="gov-auth">
      <div className="gov-panel" style={{ width: "100%", maxWidth: 440 }}>
        <p className="gov-kicker">Workspace access</p>
        <h1 className="gov-title">LegalDoc Assist login</h1>
        <p className="gov-lede">Sign in to continue to your documentation dashboard.</p>
        <form onSubmit={handleLogin}>
          <div className="gov-field">
            <label htmlFor="email">Email address <span className="gov-req">*</span></label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="gov-field">
            <label htmlFor="password">Password <span className="gov-req">*</span></label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <GovButton type="submit" variant="primary" block>
            Login
          </GovButton>
        </form>
        <Notice>Use the email recorded for this workspace. Do not share login details.</Notice>
      </div>
    </main>
  );
}
