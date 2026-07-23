import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ryan Ahmed | Senior Software Engineer",
  description:
    "Senior backend engineer with 10+ years of experience building payment platforms, banking infrastructure, and distributed financial services.",
  openGraph: {
    title: "Ryan Ahmed | Senior Software Engineer",
    description:
      "Senior backend engineer specializing in Python, FastAPI, Kafka, PostgreSQL, AWS, and payment systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={barlow.className}>{children}</body>
    </html>
  );
}
