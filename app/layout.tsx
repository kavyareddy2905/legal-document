import type { Metadata } from "next";
import "./globals.css";

// We removed the broken Geist font imports to fix the build error
export const metadata: Metadata = {
  title: "LegalDoc Assist",
  description: "Professional Legal Document Generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        {children}
      </body>
    </html>
  );
}