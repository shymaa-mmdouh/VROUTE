"use client";

import Image from "next/image";
import "@/styles/Home.css"
import { useTranslation } from "react-i18next";
import joinUs from "@/assets/joinUs.png";
import ButtonGetQoute from "./ButtonGetQoute";

export default function JoinUs() {
  const { t } = useTranslation();

  return (
    <section className="container">
      <div className="join-us">
        <Image
          src={joinUs}
          alt={t("joinUs.joinUs")}
          fill
          sizes="100vw"
          className="join-us-bg"
        />

        <div className="content">
          <h3>{t("joinUs.title")}</h3>
          <p>{t("joinUs.subTitle")}</p>

          <ButtonGetQoute className="join-us-btn"/>
        </div>
      </div>
    </section>
  );
}