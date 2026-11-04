import I18nProvider from "./i18n-provider";
import Providers from "./providers";
import ToastProvider from "@/component/ToastProvider";
import { Jost } from "next/font/google";

import "@/styles/Home.css";
import "@/styles/App.css";

export const metadata = {
  title: "VROUTE | HOME",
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