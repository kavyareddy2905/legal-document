"use client";
import React, { useState, useEffect, useRef } from "react";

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
    { role: "ai", text: "I am your Legal Specialist. I can explain clauses, document types, and terms like 'Vendor' or 'Indemnity'. How can I assist with your registration today?" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim() || busy) return;
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const explanation = getLegalExplanation(input);
    setInput("");
    setBusy(true);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: explanation }]);
      setBusy(false);
    }, 600);
  };

  return (
    <div className="gov-chat no-print">
      <button
        type="button"
        className="gov-chat__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="legal-assist-panel"
        aria-label={isOpen ? "Close legal assistance" : "Open legal assistance"}
      >
        {isOpen ? "Close" : "Legal help"}
      </button>

      {isOpen && (
        <section
          id="legal-assist-panel"
          className="gov-chat__panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="legal-assist-title"
        >
          <header>
            <div>
              <h2 id="legal-assist-title">Legal assistance</h2>
              <p>Clause and terminology guidance</p>
            </div>
            <button type="button" className="gov-btn gov-btn--ghost" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </header>

          <div ref={scrollRef} className="gov-chat__messages" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "is-user" : "is-ai"}>
                <span className="gov-sr-only">{m.role === "user" ? "You" : "Assistant"}: </span>
                {m.text}
              </div>
            ))}
            {busy && <div className="is-ai">Preparing a response…</div>}
          </div>

          <form
            className="gov-chat__input"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <label htmlFor="legal-assist-input" className="gov-sr-only">
              Ask a legal terminology question
            </label>
            <input
              id="legal-assist-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Sale Deed, witness, or indemnity"
            />
            <button type="submit" className="gov-btn gov-btn--primary" disabled={busy}>
              Send
            </button>
          </form>
        </section>
      )}

      <style jsx>{`
        .gov-chat {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 3000;
        }
        .gov-chat__toggle {
          min-height: 44px;
          padding: 10px 16px;
          background: #0b1f3a;
          color: #fff;
          border: 1px solid #0b1f3a;
          font-weight: 700;
        }
        .gov-chat__panel {
          position: absolute;
          bottom: 56px;
          right: 0;
          width: min(380px, calc(100vw - 32px));
          height: min(520px, 70vh);
          background: #fff;
          border: 1px solid #cfd6de;
          display: flex;
          flex-direction: column;
          box-shadow: 0 12px 32px rgba(11, 31, 58, 0.18);
        }
        header {
          background: #0b1f3a;
          color: #fff;
          padding: 12px 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }
        header h2 {
          margin: 0;
          font-size: 1rem;
        }
        header p {
          margin: 2px 0 0;
          font-size: 12px;
          color: #c5d0dc;
        }
        .gov-chat__messages {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #f7f9fb;
        }
        .gov-chat__messages div {
          max-width: 88%;
          padding: 10px 12px;
          font-size: 14px;
          line-height: 1.5;
          border: 1px solid #cfd6de;
        }
        .is-user {
          align-self: flex-end;
          background: #0f4c81;
          color: #fff;
          border-color: #0f4c81;
        }
        .is-ai {
          align-self: flex-start;
          background: #fff;
          color: #1a2332;
        }
        .gov-chat__input {
          padding: 12px;
          border-top: 1px solid #cfd6de;
          display: flex;
          gap: 8px;
        }
        .gov-chat__input input {
          flex: 1;
          min-height: 44px;
          border: 1px solid #8a9bb0;
          padding: 8px 12px;
        }
        @media print {
          .gov-chat { display: none; }
        }
      `}</style>
    </div>
  );
}
