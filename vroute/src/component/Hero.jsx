"use client";

import "@/styles/Home.css";
import "@/styles/App.css";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import heroSec from "@/assets/heroSec.webp";
import ButtonGetQoute from "./ButtonGetQoute";
import NavbarApp from "./Navbar";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <section>
      <div className="hero-card">
        {/* Hero Image */}
        <Image
          src={heroSec}
          alt="Hero section"
          loading="eager"
          fetchPriority="high"
            sizes="100vw"

          className={`card-img block w-full object-cover ${isArabic ? "scale-x-[-1]" : ""
            }`}
        />

        {/* Dark gradient overlay */}
        <div
          className={` pointer-events-none absolute inset-0 ${isArabic ? "bg-gradient-to-l" : "bg-gradient-to-r"
            } from-black/70 via-black/30 to-transparent`}
        />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col">
          <NavbarApp />

          <div
            dir={isArabic ? "rtl" : "ltr"}
            className="hero-content flex flex-1 flex-col items-start justify-center gap-2 px-4 text-start sm:gap-3 sm:px-8 lg:px-[5%]"
          >
            <h1 className="hero-title max-w-[300px] font-extrabold uppercase tracking-wide sm:max-w-[420px] md:max-w-[560px] lg:max-w-[700px]">
              {t("heroSection.heroTitle")}
            </h1>

            <h4 className="badge-title ">
              {t("heroSection.heroSubtitle")}
            </h4>

            <div className="mt-1 sm:mt-3">
              <ButtonGetQoute />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}