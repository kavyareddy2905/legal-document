"use client";

import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success" | "listen";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  block?: boolean;
  loading?: boolean;
};

export default function GovButton({
  variant = "primary",
  block,
  loading,
  children,
  disabled,
  className = "",
  type = "button",
  ...rest
}: Props) {
  const classes = [
    "gov-btn",
    `gov-btn--${variant}`,
    block ? "gov-btn--block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading} {...rest}>
      {loading ? "Processing request…" : children}
    </button>
  );
}
