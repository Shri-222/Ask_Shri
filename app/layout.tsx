import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/lib/shri";

import "./globals.css";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined);
const metadataBase = new URL(configuredSiteUrl ?? "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase,
  ...(configuredSiteUrl
    ? {
        alternates: { canonical: "/" },
      }
    : {}),
  title: "Shreyash Chougale - Full Stack, React Native and AI Application Developer",
  description:
    "Conversational developer portfolio for Shreyash Chougale, an early-career full-stack and React Native developer with eight months of MERN internship experience.",
  keywords: [
    "Shreyash Chougale",
    "Junior Full Stack Developer",
    "React Developer",
    "React Native Developer",
    "MERN Developer",
    "AI Application Developer",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: "Shreyash Chougale - Full Stack, React Native and AI Application Developer",
    description:
      "Explore verified projects, eight months of E-Sutra internship experience, and the grounded Ask-Shri portfolio assistant.",
    type: "website",
    siteName: "Talk to Shri",
    ...(configuredSiteUrl ? { url: "/" } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreyash Chougale - Full Stack, React Native and AI Application Developer",
    description: "Verified projects, junior role fit, and a grounded conversational portfolio.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    jobTitle: profile.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolhapur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "REST APIs",
    ],
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
