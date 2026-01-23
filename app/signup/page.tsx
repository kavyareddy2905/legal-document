"use client";
import React, { useState } from 'react'; // Added useState for capturing input
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();

  // --- LOGIC ADDED: State to capture the name ---
  const [fullName, setFullName] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    // --- LOGIC ADDED: Save the name so the Welcome Page can find it ---
    if (fullName) {
      localStorage.setItem('userFullName', fullName);
    }

    // Redirect to the login page after "signing up"
    router.push('/login');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. SHARED LEGAL BACKGROUND */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. SIGNUP CARD */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '450px', borderRadius: '12px', boxShadow: '0 25px 60px rgba(0,0,0,0.2)', padding: '50px 40px', boxSizing: 'border-box' }}>
        
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: '10px' }}>Create Account</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '14px' }}>Join the Legal Document Generator</p>

        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Full Name</label>
            {/* --- LOGIC ADDED: value and onChange to capture name --- */}
            <input 
              type="text" 
              placeholder="Enter your name" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' }} 
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email Address</label>
            <input type="email" placeholder="example@legal.com" required style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Password</label>
            <input type="password" placeholder="••••••••" required style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' }} />
          </div>

          <button type="submit" style={{ width: '100%', backgroundColor: '#337ab7', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px', transition: 'background 0.3s' }}>
            Sign Up
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '25px', fontSize: '14px', color: '#666' }}>
          Already have an account? <Link href="/login" style={{ color: '#337ab7', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}