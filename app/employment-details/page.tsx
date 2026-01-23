"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EmploymentDetails() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const docs = [
    { 
      id: 'offer', 
      title: "Offer Letter", 
      desc: "Formal selection document including full terms and conditions.", 
      // Points to: app/employment-offer-preview/page.tsx
      route: "/employment-offer-preview" 
    },
    { 
      id: 'bond', 
      title: "Service Bond Agreement", 
      desc: "Agreement for minimum service period and training cost recovery.", 
      // Points to: app/employment-bond-preview/page.tsx
      route: "/employment-bond-preview" 
    },
    { 
      id: 'nca', 
      title: "Non-Compete Agreement (NCA)", 
      desc: "Protects business interests from competitive activities.", 
      // Points to: app/employment-nca-preview/page.tsx
      route: "/employment-nca-preview" 
    }
  ];

  const filteredDocs = docs.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '60px 20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#fdfdfd' }}>
      <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#1e293b', marginBottom: '10px' }}>
        Employment Documents
      </h1>
      <p style={{ color: '#64748b', marginBottom: '40px' }}>Select a document to begin the generation process.</p>
      
      <div style={{ maxWidth: '600px', margin: '0 auto 50px auto' }}>
        <input 
          placeholder="🔍 Search for a document (e.g., Bond, Offer)..." 
          onChange={(e) => setSearchTerm(e.target.value)} 
          style={searchS} 
        />
      </div>

      <div style={gridS}>
        {filteredDocs.map((doc) => (
          <div key={doc.id} style={cardS}>
            <div style={iconS}>📄</div>
            <div style={{ textAlign: 'left' }}>
              <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '8px', color: '#0f172a' }}>
                {doc.title}
              </h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
                {doc.desc}
              </p>
              <button 
                onClick={() => router.push(doc.route)} 
                style={previewLinkS}
              >
                Preview Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// STYLES - Using React.CSSProperties for full TypeScript support
const searchS: React.CSSProperties = { 
  width: '100%', 
  padding: '18px 30px', 
  borderRadius: '15px', 
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
  fontSize: '16px'
};

const gridS: React.CSSProperties = { 
  display: 'grid', 
  gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
  gap: '25px', 
  maxWidth: '1100px', 
  margin: '0 auto' 
};

const cardS: React.CSSProperties = { 
  backgroundColor: 'white', 
  padding: '30px', 
  borderRadius: '24px', 
  border: '1px solid #e2e8f0', 
  display: 'flex', 
  gap: '20px',
  transition: 'transform 0.2s, box-shadow 0.2s',
  cursor: 'pointer',
  boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
};

const iconS: React.CSSProperties = { 
  backgroundColor: '#eff6ff', 
  color: '#3b82f6', 
  minWidth: '60px', 
  height: '60px', 
  borderRadius: '16px', 
  display: 'flex', 
  alignItems: 'center', 
  justifyContent: 'center', 
  fontSize: '24px' 
};

const previewLinkS: React.CSSProperties = { 
  background: 'none', 
  border: 'none', 
  color: '#3b82f6', 
  fontWeight: 'bold', 
  cursor: 'pointer',
  fontSize: '16px',
  padding: '0'
};