import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {/* Wrap everything in the LanguageProvider */}
        <LanguageProvider>
          {/* RAW HIGH-QUALITY BACKGROUND */}
          <div style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1,
            backgroundImage: "url('/legal-bg.jpg')", 
            backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
          }}></div>
          
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}