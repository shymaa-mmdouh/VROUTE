"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import imgText from "@/assets/imgText.png";
import "@/styles/Home.css";
import Shipping from "./Shipping";
import Freight from "./Freight";

export default function OurServices() {
    
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <section
      className={`services-section flex flex-col ${
        isArabic ? "text-right" : "text-left"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="brush-wrapper">
        <Image
          src={imgText}
          alt={t("ourServices.ourServices")}
          className="brush-img"
        />

        <h2 className="brush-text ">
          {t("ourServices.ourServices")}
        </h2>
      </div>

      <div className="our-services">
        <Shipping/>
        <Freight/>
      </div>
    </section>
  );
}