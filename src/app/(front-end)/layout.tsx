import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import Providers from "@/providers";
import Header from "@/features/landing-page/header";
import ScrollToTop from "@/components/scroll-to-top";
import MyCVCard from "@/components/my-cv-card";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ynsamr.com"),
  title: "Younes AMMARI - Doctor & Developer",
  description: "Personal website of Younes AMMARI, a Medical Doctor & Full Stack Developer.",
  keywords: "Younes AMMARI, doctor, developer, personal website",
  robots: "index, follow",
  openGraph: {
    title: "Younes AMMARI - Doctor & Developer",
    description: "Explore the personal website of Younes AMMARI, a Medical Doctor & Full Stack Developer.",
    images: [
      {
        url: "/assets/images/profile-image.jpg",
        width: 800,
        height: 600,
        alt: "Younes AMMARI - Doctor & Developer",
      },
    ],
  },
};

export default function RootLayout({
  children,
  awards,
  calendly,
  technology
}: Readonly<{
  children: React.ReactNode;
  awards: React.ReactNode;
  calendly: React.ReactNode;
  technology: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <main className="min-h-screen">
            <Header />
            <div className="max-w-6xl mx-auto px-4 py-4 pb-16 ">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {children}

                <div className="space-y-6">
                  <MyCVCard />
                  {technology}
                  {awards}
                  {calendly}
                </div>

                <ScrollToTop />
              </div>
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
