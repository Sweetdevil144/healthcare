import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dr. Anil Baid - Expert Urologist & Uro-Oncologist",
  description: "Dedicated to your urinary health. Dr. Anil Baid offers comprehensive urological care including advanced endourology, uro-oncology, reconstructive urology, and minimally invasive surgery.",
  keywords: "urologist, uro-oncology, endourology, reconstructive urology, pediatric urology, minimally invasive surgery, kidney stones, prostate, bladder cancer",
  authors: [{ name: "Dr. Anil Baid" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
