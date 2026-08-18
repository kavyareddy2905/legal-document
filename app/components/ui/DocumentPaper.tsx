import React from "react";

export default function DocumentPaper({
  children,
  title,
}: {
  children?: React.ReactNode;
  title?: string;
}) {
  return (
    <article className="gov-doc" aria-label="Legal document">
      {title && <h1 className="gov-doc-title">{title}</h1>}
      {children}
    </article>
  );
}

export function LoadingState({ message = "Loading document…" }: { message?: string }) {
  return (
    <div className="gov-loading" role="status" aria-live="polite">
      <div className="gov-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const key = status.toLowerCase();
  const cls =
    key === "completed" || key === "approved"
      ? "gov-badge--completed"
      : key === "draft"
      ? "gov-badge--draft"
      : key === "error" || key === "rejected"
      ? "gov-badge--error"
      : "gov-badge--processing";

  return (
    <span className={`gov-badge ${cls}`}>
      {status}
    </span>
  );
}

export function Notice({
  children,
  tone = "info",
}: {
  children: React.ReactNode;
  tone?: "info" | "success" | "error" | "warning";
}) {
  return (
    <div className={`gov-notice gov-notice--${tone}`} role={tone === "error" ? "alert" : "status"}>
      <span>{children}</span>
    </div>
  );
}
