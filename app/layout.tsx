import type { Metadata } from "next";
import "./globals.css";
// FIX: Using relative path to resolve 'Module not found'
import LegalChatbot from "../components/LegalChatbot"; 

export const metadata: Metadata = {
  title: "Legal Document Generator",
  description: "Professional Legal Document Generator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
        {/* Persistent floating chatbot for all pages */}
        <LegalChatbot />
      </body>
    </html>
  );
}