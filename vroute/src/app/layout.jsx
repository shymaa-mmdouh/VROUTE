import I18nProvider from "./i18n-provider";
import Providers from "./providers";
import ToastProvider from "@/component/ToastProvider";
import { Jost } from "next/font/google";

import "@/styles/Home.css";
import "@/styles/App.css";



export const metadata = {
  metadataBase: new URL("https://vroute-seven.vercel.app"),

  title: {
    default: "VROUTE | B2B Logistics & Freight Solutions in Egypt",
    template: "%s | VROUTE",
  },

  description:
    "VROUTE provides B2B logistics, freight transportation, cargo shipping, and business transport solutions across Egypt.",

  keywords: [
    "VROUTE",
    "B2B logistics Egypt",
    "logistics company Egypt",
    "freight shipping Egypt",
    "business shipping solutions",
    "cargo transportation Egypt",
    "B2B shipping Egypt",
    "heavy cargo transport Egypt",
    "truck transportation services",
    "industrial equipment transport",
    "domestic freight Egypt",
    "logistics partner Egypt",
    "شركة لوجستيات في مصر",
    "خدمات الشحن للشركات",
    "النقل اللوجستي للشركات",
    "نقل البضائع في مصر",
    "نقل المعدات الصناعية",
    "نقل الشحنات الثقيلة",
    "خدمات النقل بالشاحنات",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "VROUTE | B2B Logistics & Freight Solutions in Egypt",
    description:
      "Reliable freight, cargo transportation, and tailored logistics solutions for businesses across Egypt.",
    url: "https://vroute-seven.vercel.app",
    siteName: "VROUTE",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};


const englishFont = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-english",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className={englishFont.variable }>
        <Providers>
          <I18nProvider>
            <ToastProvider />
            
            <main>{children}</main>
          </I18nProvider>
        </Providers>
      </body>
    </html>
  );
}