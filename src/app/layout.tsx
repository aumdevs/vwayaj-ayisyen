import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Atkinson_Hyperlegible, Fraunces } from "next/font/google";
import type { ReactNode } from "react";
import { NetworkStatus } from "@/components/pwa/network-status";
import { PwaUpdatePrompt } from "@/components/pwa/pwa-update-prompt";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { getSiteUrl, isIndexingAllowed } from "@/lib/config/runtime";
import { normalizeLocale } from "@/lib/i18n/config";
import { BRAND } from "@/config/brand";
import "./globals.css";
import "./brand.css";

const bodyFont = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

const editorialFont = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: BRAND.name,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "Gid 2026 pou Ayisyen prepare pou viv, travay oswa etidye aletranje.",
  applicationName: BRAND.name,
  category: "education",
  other: {
    "google-adsense-account": "ca-pub-4293162932553582",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
      "sAWO51bDAPDxzjGqnhENQgiBXMZ_kB5i4KvgMulrLYc",
  },
  icons: {
    icon: [
      { url: "/icons/icon-32.png?v=globe", sizes: "32x32", type: "image/png" },
      {
        url: "/icons/icon-192.png?v=globe",
        sizes: "192x192",
        type: "image/png",
      },
      { url: "/icon.svg?v=globe", type: "image/svg+xml" },
    ],
    shortcut: "/icons/icon-48.png?v=globe",
    apple: [
      {
        url: "/icons/apple-touch-icon-180.png?v=globe",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vwayaj",
  },
  robots: isIndexingAllowed()
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true, nosnippet: false },
  openGraph: {
    type: "website",
    locale: "ht_HT",
    title: BRAND.name,
    description:
      "Soti Ayiti ak yon plan klè pou viv, travay oswa etidye aletranje an 2026.",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: BRAND.name },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description:
      "Gid pratik 2026 pou Ayisyen k ap prepare yon pwojè aletranje.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#07152e",
  colorScheme: "light",
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const requestHeaders = await headers();
  const locale = normalizeLocale(requestHeaders.get("x-locale"));
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  return (
    <html
      className={`${bodyFont.variable} ${editorialFont.variable}`}
      data-scroll-behavior="smooth"
      id="page-top"
      lang={locale}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://vwayajayisyen.com/#website",
                  url: "https://vwayajayisyen.com/ht",
                  name: "Vwayaj Ayisyen",
                  alternateName: [
                    "Viaje haitiano",
                    "Vwayaj Ayisyen – viaje haitiano",
                  ],
                  inLanguage: "ht",
                  description:
                    "Paj enfòmasyon vwayaj pou Ayisyen k ap ale Brezil oswa Chili. Enfòmasyon sèlman: nou pa òganize vwayaj, nou pa pwomèt viza.",
                  publisher: { "@id": "https://vwayajayisyen.com/#bendjy" },
                },
                {
                  "@type": "Person",
                  "@id": "https://vwayajayisyen.com/#bendjy",
                  name: "Bendjy",
                  alternateName: "Wood Bendjy",
                },
              ],
            }),
          }}
          nonce={nonce}
          type="application/ld+json"
        />
        <script
          async
          crossOrigin="anonymous"
          nonce={nonce}
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4293162932553582"
        />
        {isIndexingAllowed() ? (
          <>
            <script
              async
              nonce={nonce}
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-893Q77N5R8"}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-893Q77N5R8"}');`,
              }}
              nonce={nonce}
            />
          </>
        ) : null}
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Ale dirèk nan kontni an
        </a>
        <NetworkStatus locale={locale} />
        {children}
        <PwaUpdatePrompt locale={locale} />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
