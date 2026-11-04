"use client";

import { useEffect, useState } from "react";
import i18n from "@/i18n/index";

export default function I18nProvider({ children }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // const language = localStorage.getItem("language") || "en";
    const language =  "en";


    i18n.changeLanguage(language, () => {
      document.documentElement.lang = language;
      document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

      setReady(true);
    });
  }, []);

  if (!ready) return null;

  return children;
}