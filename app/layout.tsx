import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medicare Part A & B Enrollment Advisor | Herd Health",
  description: "Personalized guidance on when to enroll in Medicare Part A and Part B.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
