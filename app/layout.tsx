import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import UtilityBar from "@/components/UtilityBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollToTop from "@/components/ScrollToTop";
import ClickPreloader from "@/components/ClickPreloader";
import ScrollAnimations from "@/components/ScrollAnimations";

export const metadata: Metadata = {
  title: {
    default: "Sarıyer Life | Hayatın İçinden Sarıyer",
    template: "%s | Sarıyer Life",
  },
  description:
    "Sarıyer'den haberler, etkinlikler, mekanlar ve yaşam rehberi. Tarabya'dan Kilyos'a Sarıyer'e dair her şey.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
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
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Asap:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <ClickPreloader />
        <div className="click-preloader" aria-hidden="true">
          <div className="click-preloader-spinner" />
        </div>
        <ScrollAnimations />
        <ScrollToTop />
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
              url: "/",
              logo: "/images/logo-main.png",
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
        <Script src="/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
