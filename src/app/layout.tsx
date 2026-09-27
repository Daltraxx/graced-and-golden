import type { Metadata } from "next";
import { barlow, herr, aboreto } from "@/app/fonts";
import clsx from "clsx";
import "./globals.css";
import { createClient, repositoryName } from "@/prismicio";
import { asImageSrc } from "@prismicio/client";
import { PrismicPreview } from "@prismicio/next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import businessJsonLd from "./lib/structuredData/businessJsonLd";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import CTAModalProvider from "@/components/CTAModal/Provider/CTAModalProvider";

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();

  const settings = await client.getSingle("settings");

  return {
    title: settings.data.site_title || "Graced and Golden",
    description:
      settings.data.meta_description ||
      "Get a flawless, sun-kissed glow without the harmful UV rays. Located in San Diego, our custom spray tans provide a natural-looking, long-lasting tan. Book your appointment today!",
    openGraph: {
      images: [{ url: asImageSrc(settings.data.og_image) ?? "" }],
      siteName: settings.data.site_title || "Graced and Golden",
      url: "https://gracedandgolden.com",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={clsx(
        barlow.variable,
        herr.variable,
        aboreto.variable,
        "antialiased",
      )}
    >
      <body>
        <Header />
        <main>
          <CTAModalProvider enabled={false}>{children}</CTAModalProvider>
        </main>
        <Footer />
        <PrismicPreview repositoryName={repositoryName} />
        <Script
          id="business-json-ld"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify(businessJsonLd)}
        </Script>
        <Analytics />
      </body>
    </html>
  );
}
