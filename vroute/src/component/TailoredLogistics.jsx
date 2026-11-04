"use client";
import imgText from "@/assets/secondPart.png"

import Image from "next/image";
import { useTranslation } from "react-i18next";
import "@/styles/Home.css"

export default function TailoredLogistics() {
  const { t } = useTranslation();

  return (
    <section>
  <div className="sm:px-6 lg:px-8">
    <div className="tailored-section">
      <div className="second-brush-wrapper">
        <Image
          src={imgText}
          alt={t("sectionOne.sectionOneTitle")}
          className="second-part-brush"
        />

        <h2 className="brush-title">
          {t("sectionOne.sectionOneTitle")}
        </h2>
      </div>

      <div className="second-part-paragraph">
        <p className="brush-sub-title">
          {t("sectionOne.sectionOneParagraph")}
        </p>
      </div>
    </div>
  </div>
</section>
  );
}