"use client";
import React, { useState, useEffect, useRef } from 'react';

// 🧠 LEGAL LOGIC ENGINE
const getLegalExplanation = (query: string) => {
  const q = query.toLowerCase();

  if (q.includes("vendor")) return "VENDOR: The person selling the property. In your Sale Deed, this is the 'First Part'.";
  if (q.includes("vendee")) return "VENDEE: The person buying the property. In your Sale Deed, this is the 'Second Part'.";
  if (q.includes("witness")) return "WITNESS: Two neutral individuals required to sign the deed to attest that the parties signed voluntarily. They must provide ID proof.";
  if (q.includes("consideration")) return "CONSIDERATION: The total amount of money paid for the property. It must be mentioned in both figures and words.";
  if (q.includes("execution")) return "EXECUTION: The act of signing the legal document by the parties involved.";
  
  if (q.includes("indemnity")) return "INDEMNITY CLAUSE: A promise by the Seller to compensate the Buyer for any future legal disputes or losses regarding the property title.";
  if (q.includes("possession")) return "POSSESSION CLAUSE: Confirms that physical control and the 'vacant possession' of the property have been handed over to the Buyer.";
  if (q.includes("encumbrance")) return "ENCUMBRANCE CLAUSE: Assures the buyer that the property is free from mortgages, liens, or legal dues.";

  if (q.includes("sale deed")) return "SALE DEED: The main document that transfers ownership. It is the proof of title once registered at the SRO.";
  if (q.includes("ec") || q.includes("encumbrance certificate")) return "EC (Encumbrance Certificate): A document showing all registered transactions on a property over a period (usually 30 years). It proves the property is debt-free.";
  if (q.includes("spa") || q.includes("power of attorney")) return "SPA (Special Power of Attorney): Allows a specific person to act on your behalf for a single transaction, like signing a deed if you are absent.";

  return "That is an important legal detail. Could you specify which clause or document part you'd like me to explain further?";
};

export default function LegalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "I am your Legal Specialist. I can explain clauses, document types, and terms like 'Vendor' or 'Indemnity'. How can I assist with your registration today?" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    
    const explanation = getLegalExplanation(input);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: explanation }]);
    }, 600);
    setInput("");
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 3000 }}>
      
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        style={toggleBtnStyle}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
      >
        {isOpen ? '✕' : '🔨'}
      </button>

      {isOpen && (
        <div style={chatWindowStyle}>
          <div style={headerStyle}>
            <button onClick={() => setIsOpen(false)} style={backBtnStyle}>← Back</button>
            <span style={{ marginLeft: '12px' }}>Legal AI Expert</span>
          </div>

          <div ref={scrollRef} style={messageContainerStyle}>
            {messages.map((m, i) => (
              <div key={i} style={{ 
                ...msgStyle, 
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                backgroundColor: m.role === 'user' ? '#3b82f6' : '#f1f5f9',
                color: m.role === 'user' ? 'white' : '#1e293b'
              }}>
                {m.text}
              </div>
            ))}
          </div>

          <div style={inputAreaStyle}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about 'Sale Deed' or 'Witness'..." 
              style={inputStyle} 
            />
            <button onClick={handleSend} style={sendBtnStyle}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

// 💎 FIXED STYLES WITH PROPER TYPES
const toggleBtnStyle: React.CSSProperties = { 
  width: '65px', height: '65px', borderRadius: '50%', 
  backgroundColor: '#1e293b', color: 'white', border: 'none', 
  cursor: 'pointer', fontSize: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.3s transform ease'
};

const chatWindowStyle: React.CSSProperties = { 
  position: 'absolute', bottom: '85px', right: '0', 
  width: '380px', height: '550px', backgroundColor: 'white', 
  borderRadius: '24px', display: 'flex', flexDirection: 'column', 
  overflow: 'hidden', boxShadow: '0 25px 70px rgba(0,0,0,0.2)', border: '1px solid #e2e8f0' 
};

const headerStyle: React.CSSProperties = { 
  backgroundColor: '#0f172a', color: 'white', padding: '15px 20px', 
  display: 'flex', alignItems: 'center', fontWeight: 'bold' 
};

const backBtnStyle: React.CSSProperties = { 
  background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', 
  padding: '6px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' 
};

const messageContainerStyle: React.CSSProperties = { 
  flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', 
  flexDirection: 'column', gap: '15px', backgroundColor: '#fdfdfd' 
};

const msgStyle: React.CSSProperties = { 
  padding: '12px 16px', borderRadius: '18px', maxWidth: '85%', 
  fontSize: '14px', lineHeight: '1.6', boxShadow: '0 2px 5px rgba(0,0,0,0.03)' 
};

const inputAreaStyle: React.CSSProperties = { 
  padding: '15px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '10px' 
};

const inputStyle: React.CSSProperties = { 
  flex: 1, border: '1px solid #e2e8f0', padding: '12px', 
  borderRadius: '12px', outline: 'none', fontSize: '14px' 
};

const sendBtnStyle: React.CSSProperties = { 
  backgroundColor: '#3b82f6', color: 'white', border: 'none', 
  padding: '10px 18px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' 
};