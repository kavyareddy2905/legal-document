"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import GovButton from "./components/ui/GovButton";
import { Notice } from "./components/ui/DocumentPaper";

export default function UnifiedAuthPage() {
  const router = useRouter();
  const [isLoginView, setIsLoginView] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    localStorage.setItem("userFullName", fullName);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setIsLoginView(true);
      setBusy(false);
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/welcome");
  };

  return (
    <div>
      {showSuccess && (
        <div className="gov-toast" role="status">
          Account created successfully. Please login.
        </div>
      )}
      <main className="gov-auth">
        <div className="gov-auth-brand">
          <p className="gov-kicker">Secure drafting workspace</p>
          <h1>LegalDoc Assist</h1>
          <p>Professional document management</p>
        </div>

        <div className="gov-panel" style={{ width: "100%", maxWidth: 440 }}>
          {!isLoginView ? (
            <>
              <h2 className="gov-title">Sign up</h2>
              <p className="gov-lede">Create an account to generate and save legal drafts.</p>
              <form onSubmit={handleSignUp}>
                <div className="gov-field">
                  <label htmlFor="fullName">Full name <span className="gov-req">*</span></label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Full name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="gov-field">
                  <label htmlFor="signupEmail">Email address <span className="gov-req">*</span></label>
                  <input id="signupEmail" type="email" placeholder="name@example.com" required autoComplete="email" />
                </div>
                <div className="gov-field">
                  <label htmlFor="signupPassword">Create password <span className="gov-req">*</span></label>
                  <input id="signupPassword" type="password" placeholder="••••••••" required autoComplete="new-password" />
                </div>
                <GovButton type="submit" variant="primary" block loading={busy}>
                  Sign up & join
                </GovButton>
              </form>
              <p style={{ textAlign: "center", marginTop: 18, color: "#4a5568" }}>
                Already have an account?{" "}
                <button type="button" className="gov-btn gov-btn--ghost" onClick={() => setIsLoginView(true)}>
                  Login
                </button>
              </p>
            </>
          ) : (
            <>
              <h2 className="gov-title">Login</h2>
              <p className="gov-lede">Access your drafting workspace.</p>
              <form onSubmit={handleLogin}>
                <div className="gov-field">
                  <label htmlFor="loginId">Email / username <span className="gov-req">*</span></label>
                  <input id="loginId" type="text" placeholder="your@email.com" required autoComplete="username" />
                </div>
                <div className="gov-field">
                  <label htmlFor="loginPassword">Password <span className="gov-req">*</span></label>
                  <input id="loginPassword" type="password" placeholder="••••••••" required autoComplete="current-password" />
                </div>
                <p style={{ textAlign: "right", margin: "0 0 16px" }}>
                  <button type="button" className="gov-btn gov-btn--ghost">Forgot password?</button>
                </p>
                <GovButton type="submit" variant="primary" block>
                  Login
                </GovButton>
              </form>
              <p style={{ textAlign: "center", marginTop: 18, color: "#4a5568" }}>
                Need an account?{" "}
                <button type="button" className="gov-btn gov-btn--ghost" onClick={() => setIsLoginView(false)}>
                  Sign up
                </button>
              </p>
            </>
          )}
          <Notice>
            Document data is processed in this workspace for drafting. Verify all particulars before registration.
          </Notice>
        </div>
      </main>
    </div>
  );
}
