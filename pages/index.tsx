import Image from "next/image";
import { Inter } from "next/font/google";
import LandingPage from "@/components/landing-page";
import Head from "next/head";

// const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <Head>
        {/* add title & description */}
        <title>Younes AMMARI | MD & Dev</title>
        <meta name="description" content="Medical Doctor & Full Stack Developer" />
      </Head>
      <LandingPage />
    </>
  );
}
