"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function GovSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <>
      <aside
        className="gov-sidebar"
        style={{ transform: open ? "translateX(0)" : "translateX(-100%)" }}
        aria-hidden={!open}
        aria-label="Service menu"
      >
        <div className="gov-sidebar__head">
          <p>Workspace</p>
          <button type="button" className="gov-btn gov-btn--ghost" onClick={onClose} aria-label="Close menu">
            Close
          </button>
        </div>
        <nav>
          <button type="button" onClick={() => go("/welcome")}>Home dashboard</button>
          <button type="button" onClick={() => go("/explore")}>Create a document</button>
          <button type="button" onClick={() => go("/vault")}>View saved documents</button>
          <button type="button" onClick={() => go("/guides")}>Registration checklist</button>
          <button type="button" className="is-danger" onClick={() => go("/")}>Logout</button>
        </nav>
      </aside>
      {open && <div className="gov-overlay" onClick={onClose} />}
      <style jsx>{`
        .gov-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: min(320px, 92vw);
          height: 100vh;
          background: #0b1f3a;
          color: #fff;
          z-index: 2000;
          transition: transform 0.25s ease;
          padding: 20px 16px;
          box-shadow: 8px 0 24px rgba(0, 0, 0, 0.2);
        }
        .gov-sidebar__head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .gov-sidebar__head p {
          margin: 0;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c5d0dc;
        }
        nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        nav button {
          text-align: left;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #fff;
          padding: 14px 16px;
          min-height: 48px;
        }
        nav button:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        nav button.is-danger {
          margin-top: 18px;
          color: #f8d0cd;
          border-color: rgba(180, 35, 24, 0.4);
        }
        @media print {
          .gov-sidebar {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
