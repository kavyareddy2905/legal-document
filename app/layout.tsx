import type { Metadata } from "next";
import "./globals.css";
// 1. Import the LanguageProvider from your context folder
import { LanguageProvider } from './context/LanguageContext';

export const metadata: Metadata = {
  title: "Legal Document Generator",
  description: "Generate multilingual legal documents instantly",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {/* 2. Wrap children in the Provider to fix the 'destructure property t' error */}
        <LanguageProvider>
          {/* RAW HIGH-QUALITY BACKGROUND LAYER */}
          <div style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            zIndex: -1,
            backgroundImage: "url('/legal-bg.jpg')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            backgroundRepeat: 'no-repeat'
          }}></div>
          
          {/* Main Content Area */}
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}