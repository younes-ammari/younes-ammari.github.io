import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font" });

const title = "Younes Ammari, doctor and developer";
const description = "Medical doctor and full stack developer. I design and build medtech and digital solutions.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ynsamr.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/assets/images/profile-image.jpg", width: 400, height: 400, alt: "Younes Ammari" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
