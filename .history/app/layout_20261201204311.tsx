import type { Metadata, Viewport } from "next";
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

const SITE_URL = "https://sakshi-portfolio-3urj.vercel.app";
const TITLE = "Sakshi Pabrekar | Full Stack .NET Developer";
const DESCRIPTION =
  "Full Stack .NET Developer with 1.5+ years of experience building secure, scalable web applications and REST APIs with C#, ASP.NET Core, Entity Framework Core, SQL Server and React.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Sakshi Sharad Pabrekar",
    "Full Stack .NET Developer",
    "ASP.NET Core Developer",
    "C# Developer",
    "Web API",
    "Entity Framework Core",
    "SQL Server",
    "React.js",
    "JWT Authentication",
    "RBAC",
    "REST APIs",
    "Software Developer Mumbai",
    "Portfolio",
  ],
  authors: [{ name: "Sakshi Pabrekar", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Sakshi Pabrekar",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}