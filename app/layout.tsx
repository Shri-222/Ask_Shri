import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Shreyash Chougale | Full Stack & React Native Developer",
  description:
    "Portfolio of Shreyash Chougale - Full Stack, React Native, AI, and automation developer.",
  openGraph: {
    title: "Shreyash Chougale | Full Stack & React Native Developer",
    description:
      "Portfolio of Shreyash Chougale - Full Stack, React Native, AI, and automation developer.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreyash Chougale | Full Stack & React Native Developer",
    description:
      "Portfolio of Shreyash Chougale - Full Stack, React Native, AI, and automation developer.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
