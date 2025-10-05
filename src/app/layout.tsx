import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "QR Code Generator - Levant IT Solution",
    template: "%s | QR Code Generator",
  },
  description:
    "Generate QR codes instantly for free. Create QR codes for URLs, text, contact info, and more. Print and download QR codes in high quality. No registration required.",
  keywords: [
    "QR code generator",
    "free QR code",
    "QR code creator",
    "online QR code",
    "QR code maker",
    "QR code printer",
    "QR code download",
    "QR code scanner",
    "barcode generator",
    "QR code online",
  ],
  authors: [{ name: "KR Shanto", url: "https://www.krshanto.com" }],
  creator: "KR Shanto",
  publisher: "KR Shanto",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "QR Code Generator",
    description:
      "Generate QR codes instantly for free. Create QR codes for URLs, text, contact info, and more. Print and download QR codes in high quality.",
    url: "https://qr.krshanto.com",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    creator: {
      "@type": "Person",
      name: "KR Shanto",
      url: "https://www.krshanto.com",
    },
    featureList: [
      "Generate QR codes for any text or URL",
      "Print QR codes directly",
      "Download QR codes as PNG images",
      "No registration required",
      "Free to use",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
