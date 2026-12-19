import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#14110F", colorScheme: "dark", width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata: Metadata = {
  metadataBase: new URL("https://awambaye.com"),
  title: { default: "Awa Mbaye | Data Analyst · SQL · Python · Power BI", template: "%s | Awa Mbaye" },
  description: "Portfolio of Awa Mbaye, junior data analyst and data engineer in Nantes, France: SQL, Python, Power BI, statistics, forecasting, AI and applied research.",
  openGraph: { type: "website", siteName: "Awa Mbaye", title: "Awa Mbaye | Data Analyst", description: "SQL · Python · Power BI · Statistics · Forecasting", url: "https://awambaye.com", images: ["/profile.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
