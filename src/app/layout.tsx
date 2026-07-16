import { Providers } from "@/components/providers";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WEBSITE_DETAILS } from "@/lib/constants";
import ReduxProvider from "@/redux/ReduxProvider";
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
// Bricolage Grotesque
// const inter = Inter({
//   subsets: ["latin"],
//   display: "swap",
// });

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_DETAILS.SITE_URL),
  title: {
    default: WEBSITE_DETAILS.SITE_NAME,
    template: `%s | ${WEBSITE_DETAILS.SITE_NAME}`,
  },
  description: WEBSITE_DETAILS.SITE_DESCRIPTION,
  keywords: [
    "parcel tracking",
    "logistics",
    "global tracking",
    "courier tracker",
    "aliexpress tracking",
    "shipment tracking",
    "ParcelKothay"
  ],
  authors: [{ name: "ParcelKothay Team" }],
  creator: "ParcelKothay",
  publisher: "ParcelKothay",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: WEBSITE_DETAILS.SITE_URL,
    title: WEBSITE_DETAILS.SITE_NAME,
    description: WEBSITE_DETAILS.SITE_DESCRIPTION,
    siteName: WEBSITE_DETAILS.SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: WEBSITE_DETAILS.SITE_NAME,
    description: WEBSITE_DETAILS.SITE_DESCRIPTION,
    creator: "@parcelkothay",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${bricolageGrotesque.className} antialiased`}>
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}>
          <ReduxProvider>
            <TooltipProvider>
              <svg width="0" height="0" className="absolute pointer-events-none -z-10">
                <defs>
                  <linearGradient id="golden-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="1.1%" stopColor="#ffd451" />
                    <stop offset="74.38%" stopColor="#fff7a4" />
                    <stop offset="99.75%" stopColor="#ffd73c" />
                  </linearGradient>
                </defs>
              </svg>
              <Providers>{children}</Providers>
            </TooltipProvider>
          </ReduxProvider>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
