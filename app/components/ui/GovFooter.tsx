import React from "react";

export default function GovFooter() {
  return (
    <footer className="gov-footer no-print">
      <div className="gov-footer__inner">
        <p>
          LegalDoc Assist is a professional drafting workspace. Generated documents are for
          administrative use and should be verified before registration or legal filing.
        </p>
        <p>Local processing · Original wording preserved · Print-ready drafts</p>
      </div>
      <style>{`
        .gov-footer {
          background: #0b1f3a;
          color: #c5d0dc;
          margin-top: auto;
        }
        .gov-footer__inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 18px 20px;
          font-size: 12px;
          line-height: 1.5;
        }
        .gov-footer p {
          margin: 0 0 4px;
        }
        @media print {
          .gov-footer { display: none; }
        }
      `}</style>
    </footer>
  );
}
