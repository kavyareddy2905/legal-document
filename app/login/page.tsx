"use client";
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // After login, send user to the Property Selection (Explore) page
    router.push('/explore');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* 1. SHARED LEGAL BACKGROUND */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: "url('/legal-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(2px)' }}></div>
      </div>

      {/* 2. LOGIN CARD */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'white', width: '450px', borderRadius: '12px', boxShadow: '0 25px 60px rgba(0,0,0,0.2)', padding: '50px 40px', boxSizing: 'border-box' }}>
        
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: '10px' }}>Welcome Back</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '14px' }}>Please login to your account</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#333', fontWeight: '500' }}>Email Address</label>
            <input type="email" placeholder="Enter your email" required style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' }} />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Password</label>
              <Link href="#" style={{ fontSize: '12px', color: '#337ab7', textDecoration: 'none' }}>Forgot Password?</Link>
            </div>
            <input type="password" placeholder="••••••••" required style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', fontSize: '15px' }} />
          </div>

          <button type="submit" style={{ width: '100%', backgroundColor: '#337ab7', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
            Login
          </button>
        </form>

        {/* THE DEPTH: LINKING BACK TO SIGNUP */}
        <p style={{ textAlign: 'center', marginTop: '25px', fontSize: '14px', color: '#666' }}>
          Don't have an account? 
          <Link href="/signup" style={{ color: '#337ab7', textDecoration: 'none', fontWeight: 'bold', marginLeft: '5px' }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}