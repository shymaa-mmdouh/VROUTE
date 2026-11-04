"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import "@/styles/OurLeadrs.css";

export default function OurLeaders() {
  const { i18n,t } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const logos = Array.from({ length: 24 }, (_, index) => ({
    id: index + 1,
    src: `/OurPartener/logo${index + 1}.png`,
  }));

  return (
    <section dir="ltr" className="partners-section overflow-hidden w-full">
  <h2 dir={isArabic ? "rtl" : "ltr"}>{t("ourLeaders")}</h2>

  <div className={`logo-track ${isArabic ? "logo-rtl" : "logo-ltr"}`}>
    {[1, 2].map((group) => (
      <div className="logo-group" key={group} aria-hidden={group === 2}>
        {logos.map((logo) => (
          <div className="partner-logo" key={logo.id}>
            <Image
              src={logo.src}
              alt={`Partner ${logo.id}`}
              width={200}
              height={120}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    ))}
  </div>
</section>
  );
}