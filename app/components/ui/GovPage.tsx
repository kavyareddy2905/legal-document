"use client";

import React from "react";

type Props = {
  children: React.ReactNode;
  title?: string;
  wide?: boolean;
  narrow?: boolean;
  showMenu?: boolean;
  onMenuClick?: () => void;
  rightSlot?: React.ReactNode;
  showChat?: boolean;
};

export default function GovPage({ children, wide, narrow }: Props) {
  const mainClass = [
    "gov-main",
    wide ? "gov-main--wide" : "",
    narrow ? "gov-main--narrow" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={mainClass}>{children}</div>;
}
