"use client";

import React, { useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/welcome", label: "Home" },
  { href: "/explore", label: "Create a document" },
  { href: "/vault", label: "Saved documents" },
];

function getStoredUser() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("userFullName") || localStorage.getItem("userEmail") || "";
}

export default function GovHeader({
  onMenuClick,
  showMenu = false,
  title,
  rightSlot,
}: {
  onMenuClick?: () => void;
  showMenu?: boolean;
  title?: string;
  rightSlot?: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const userName = useSyncExternalStore(
    () => () => {},
    getStoredUser,
    () => ""
  );

  const isAuth = pathname === "/" || pathname === "/login" || pathname === "/signup";

  return (
    <header className="gov-header">
      <div className="gov-header__accent" aria-hidden="true" />
      <div className="gov-header__bar">
        <div className="gov-header__inner">
          <div className="gov-header__brand">
            {showMenu && (
              <button
                type="button"
                className="gov-header__menu"
                onClick={onMenuClick}
                aria-label="Open navigation menu"
              >
                <span />
                <span />
                <span />
              </button>
            )}
            <button
              type="button"
              className="gov-header__logo"
              onClick={() => router.push(isAuth ? "/" : "/welcome")}
              aria-label="LegalDoc Assist home"
            >
              <span className="gov-header__mark" aria-hidden="true">
                LD
              </span>
              <span>
                <strong>LegalDoc Assist</strong>
                <em>Digital legal documentation service</em>
              </span>
            </button>
          </div>

          {!isAuth && (
            <nav className="gov-header__nav" aria-label="Primary">
              {NAV.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  className={pathname === item.href ? "is-active" : ""}
                  onClick={() => router.push(item.href)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          <div className="gov-header__right">
            {rightSlot}
            {!isAuth && userName && (
              <span className="gov-header__user" title={userName}>
                Signed in
              </span>
            )}
            {!isAuth && (
              <button
                type="button"
                className="gov-header__logout"
                onClick={() => router.push("/")}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
      {title && (
        <div className="gov-header__titlebar">
          <div className="gov-header__inner">
            <p>{title}</p>
          </div>
        </div>
      )}
      <style jsx>{`
        .gov-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: #fff;
        }
        .gov-header__accent {
          height: 4px;
          background: linear-gradient(90deg, #c45c26 0 34%, #ffffff 34% 66%, #1b7a4e 66% 100%);
        }
        .gov-header__bar {
          background: #0b1f3a;
          color: #fff;
          border-bottom: 1px solid #071526;
        }
        .gov-header__inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 20px;
          min-height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .gov-header__brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .gov-header__menu {
          width: 44px;
          height: 44px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.35);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          color: #fff;
        }
        .gov-header__menu span {
          display: block;
          width: 18px;
          height: 2px;
          background: #fff;
        }
        .gov-header__logo {
          display: flex;
          align-items: center;
          gap: 12px;
          background: none;
          border: 0;
          color: #fff;
          padding: 0;
          text-align: left;
        }
        .gov-header__mark {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          letter-spacing: 0.04em;
          font-size: 13px;
          background: #0f4c81;
        }
        .gov-header__logo strong {
          display: block;
          font-size: 1.05rem;
          font-weight: 700;
        }
        .gov-header__logo em {
          display: block;
          font-style: normal;
          font-size: 12px;
          color: #c5d0dc;
          font-weight: 400;
        }
        .gov-header__nav {
          display: flex;
          gap: 4px;
        }
        .gov-header__nav button {
          background: transparent;
          border: 0;
          color: #d7e0ea;
          min-height: 44px;
          padding: 8px 12px;
          font-size: 0.9rem;
          border-bottom: 3px solid transparent;
        }
        .gov-header__nav button:hover,
        .gov-header__nav button.is-active {
          color: #fff;
          border-bottom-color: #c45c26;
        }
        .gov-header__right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .gov-header__user {
          font-size: 12px;
          color: #c5d0dc;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 6px 10px;
        }
        .gov-header__logout {
          background: transparent;
          color: #f8d0cd;
          border: 1px solid rgba(248, 208, 205, 0.45);
          min-height: 40px;
          padding: 6px 12px;
          font-size: 0.85rem;
        }
        .gov-header__logout:hover {
          background: rgba(180, 35, 24, 0.2);
        }
        .gov-header__titlebar {
          background: #fff;
          border-bottom: 1px solid #cfd6de;
        }
        .gov-header__titlebar p {
          margin: 0;
          padding: 10px 0;
          font-size: 0.92rem;
          font-weight: 600;
          color: #0b1f3a;
        }
        @media (max-width: 900px) {
          .gov-header__nav {
            display: none;
          }
          .gov-header__logo em {
            display: none;
          }
          .gov-header__user {
            display: none;
          }
        }
        @media print {
          .gov-header {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
