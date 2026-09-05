import type { Metadata } from "next";
import Script from "next/script";
import { Asap } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
// Bootstrap CDN'den gelir (sürüm tek yerden değişsin diye); tema override'ları için globals.css sonra yüklenir.
import "./globals.css";
import UtilityBar from "@/components/UtilityBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

config.autoAddCss = false;

const asap = Asap({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sarıyer Life | Hayatın İçinden Sarıyer",
    template: "%s | Sarıyer Life",
  },
  description:
    "Sarıyer'den haberler, etkinlikler, mekanlar ve yaşam rehberi. Tarabya'dan Kilyos'a Sarıyer'e dair her şey.",
  metadataBase: new URL("https://sariyerlife.com"),
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Sarıyer Life",
    title: "Sarıyer Life | Hayatın İçinden Sarıyer",
    description: "Sarıyer'den haberler, etkinlikler, mekanlar ve yaşam rehberi.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarıyer Life | Hayatın İçinden Sarıyer",
    description: "Sarıyer'den haberler, etkinlikler, mekanlar ve yaşam rehberi.",
  },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          crossOrigin="anonymous"
        />
      </head>
      <body className={asap.className}>
        <UtilityBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsMediaOrganization",
              name: "Sarıyer Life",
              url: "https://sariyerlife.com",
              logo: "https://sariyerlife.com/img/logo-main.png",
              sameAs: [
                "https://www.instagram.com/sariyerlife_/",
                "https://www.youtube.com/channel/UC5zlecmAVu4JLfCtF0wre3Q",
              ],
            }),
          }}
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
