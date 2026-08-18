"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GovButton from "../components/ui/GovButton";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName) {
      localStorage.setItem("userFullName", fullName);
    }
    router.push("/login");
  };

  return (
    <main className="gov-auth">
      <div className="gov-panel" style={{ width: "100%", maxWidth: 440 }}>
        <p className="gov-kicker">Create workspace access</p>
        <h1 className="gov-title">Create account</h1>
        <p className="gov-lede">Join the Legal Document Generator</p>
        <form onSubmit={handleSignup}>
          <div className="gov-field">
            <label htmlFor="fullName">Full name <span className="gov-req">*</span></label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>
          <div className="gov-field">
            <label htmlFor="email">Email address <span className="gov-req">*</span></label>
            <input id="email" type="email" placeholder="example@legal.com" required autoComplete="email" />
          </div>
          <div className="gov-field">
            <label htmlFor="password">Password <span className="gov-req">*</span></label>
            <input id="password" type="password" placeholder="••••••••" required autoComplete="new-password" />
          </div>
          <GovButton type="submit" variant="primary" block>
            Sign up
          </GovButton>
        </form>
        <p style={{ textAlign: "center", marginTop: 20, color: "#4a5568" }}>
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}
