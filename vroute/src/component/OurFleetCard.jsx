
"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import "@/styles/OurFleet.css";
// import fleetBg from "@/assets/fleetBg.png"
import Link from "next/link";
import lineText from "@/assets/fleetLine.png"
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";


export default function OurFleetCard({ limit = 3 }) {
  const { i18n, t } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const vans = [
    { id: 1, title: t("exploreOurFleet.titleOne"), paragraph: t("exploreOurFleet.paragraphOne") },
    { id: 2, title: t("exploreOurFleet.titleTwo"), paragraph: t("exploreOurFleet.paragraphTwo") },
    { id: 3, title: t("exploreOurFleet.titleThree"), paragraph: t("exploreOurFleet.paragraphThree") },
    { id: 4, title: t("exploreOurFleet.titleFour"), paragraph: t("exploreOurFleet.paragraphFour") },
    { id: 5, title: t("exploreOurFleet.titleFive"), paragraph: t("exploreOurFleet.paragraphFive") },
    { id: 6, title: t("exploreOurFleet.titleSix"), paragraph: t("exploreOurFleet.paragraphSix") },
    { id: 7, title: t("exploreOurFleet.titleSeven"), paragraph: t("exploreOurFleet.paragraphSeven") },
    { id: 8, title: t("exploreOurFleet.titleEight"), paragraph: t("exploreOurFleet.paragraphEight") },
    { id: 9, title: t("exploreOurFleet.titleNine"), paragraph: t("exploreOurFleet.paragraphNine") },
    { id: 10, title: t("exploreOurFleet.titleTen"), paragraph: t("exploreOurFleet.paragraphTen") },
    { id: 11, title: t("exploreOurFleet.titleEleven"), paragraph: t("exploreOurFleet.paragraphEleven") },
    { id: 12, title: t("exploreOurFleet.titleTwelve"), paragraph: t("exploreOurFleet.paragraphTwelve") },
    { id: 13, title: t("exploreOurFleet.titleThirteen"), paragraph: t("exploreOurFleet.paragraphThirteen") },
    { id: 14, title: t("exploreOurFleet.titleFourteen"), paragraph: t("exploreOurFleet.paragraphFourteen") },
    { id: 15, title: t("exploreOurFleet.titleFifteen"), paragraph: t("exploreOurFleet.paragraphFifteen") },
    { id: 16, title: t("exploreOurFleet.titleSixteen"), paragraph: t("exploreOurFleet.paragraphSixteen") },
    { id: 17, title: t("exploreOurFleet.titleSeventeen"), paragraph: t("exploreOurFleet.paragraphSeventeen") },
    { id: 18, title: t("exploreOurFleet.titleEighteen"), paragraph: t("exploreOurFleet.paragraphEighteen") },
    { id: 19, title: t("exploreOurFleet.titleNineteen"), paragraph: t("exploreOurFleet.paragraphNineteen") },
  ];

  const displayedVans = vans.slice(0, limit);

  return (
    <section className="our-fleet-section " dir={isArabic ? "rtl" : "ltr"}>
      <div className="container">

        <div className="our-fleet-header">
          {limit === 3 ? (
            <Link href="/our-fleet" className="our-fleet-home-title">
              <h2>{t("exploreOurFleet.exploreOurFleet")}</h2>

              {isArabic ? <FaArrowLeft /> : <FaArrowRight />}
            </Link>
          ) : (
            <h2 className="ourFleet-text">
              {t("exploreOurFleet.exploreOurFleet")}
            </h2>
          )}
        </div>

        <div className="our-fleet-grid">
          {displayedVans.map((van) => (
            <div className="fleet-card" key={van.id}>

              <div className="fleet-image-container">
               
                <Image
                  src={`/ourFleet/van${van.id}.png`}
                  alt={van.title}
                  width={500}
                  height={300}
                   className="fleet-img"

                />
              </div>

              <div className="fleet-card-content">
                <h4>{van.title}</h4>
                <div className="fleet-p">
                  <p>{van.paragraph}</p>
                  <Image src={lineText} className="line" alt="line" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
