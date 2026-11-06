"use client";

import { useRef, useEffect } from "react";
import "@/styles/OurService.css"
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import frightOne from "@/assets/freight/frightOne.png";
import frightTwo from "@/assets/freight/frightTwo.png";
import frightThree from "@/assets/freight/frightThree.png";
import frightFour from "@/assets/freight/frightFour.png";
import frightFive from "@/assets/freight/frightFive.png";


export default function Freight() {
  const scrollRef = useRef(null);

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  const freightCards = [
    {
      id: 1,
      img: frightOne,
      title: t("ourServices.freight.titleOne"),
      paragraph: t("ourServices.freight.paragraphOne"),
    },
    {
      id: 2,
      img: frightTwo,
      title: t("ourServices.freight.titleSecond"),
      paragraph: t("ourServices.freight.paragraphSecond"),
    },
    {
      id: 3,
      img: frightThree,
      title: t("ourServices.freight.titleThird"),
      paragraph: t("ourServices.freight.paragraphThird"),
    },
    {
      id: 4,
      img: frightFour,
      title: t("ourServices.freight.titleFourth"),
      paragraph: t("ourServices.freight.paragraphFourth"),
    },
    {
      id: 5,
      img: frightFive,
      title: t("ourServices.freight.titleFifth"),
      paragraph: t("ourServices.freight.paragraphFifth"),
    },
  ];

const handleScroll = (direction) => {
  if (!scrollRef.current) return;

  const scrollAmount = 320;
  const sign = direction === "prev" ? -1 : 1;
  const rtlFix = isArabic ? -1 : 1;

  scrollRef.current.scrollBy({
    left: sign * rtlFix * scrollAmount,
    behavior: "smooth",
  });
};

useEffect(() => {
  const el = scrollRef.current;
  if (!el) return;

  const onWheel = (e) => {
    // تجاهلي لو الحركة أفقية أصلاً (تاتش باد)
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const current = Math.abs(el.scrollLeft);
    const goingForward = e.deltaY > 0;

    const atStart = current <= 1;
    const atEnd = current >= maxScroll - 1;

    // لو وصل للحافة، سيبي الصفحة تكمّل scroll عادي
    if ((goingForward && atEnd) || (!goingForward && atStart)) return;

    e.preventDefault();

    const rtlFix = isArabic ? -1 : 1;
    el.scrollLeft += e.deltaY * rtlFix;
  };

  // passive: false ضروري عشان preventDefault تشتغل
  el.addEventListener("wheel", onWheel, { passive: false });
  return () => el.removeEventListener("wheel", onWheel);
}, [isArabic]);

  return (
  <section dir={isArabic ? "rtl" : "ltr"} className="shipping-section ">
    <div className="mx-auto max-w-[1200px] px-4">
      <div className="mb-4 flex items-center gap-3 ps-2 title">
        <button
          type="button"
          onClick={() => handleScroll("prev")}
          className="scroll-btn"
          aria-label={isArabic ? "السابق" : "Previous"}
        >
          {isArabic ? <FaChevronRight /> : <FaChevronLeft />}
        </button>

        <h3 className="m-0 font-bold text-white">
          {t("ourServices.freight.freight")}
        </h3>

        <button
          type="button"
          onClick={() => handleScroll("next")}
          className="scroll-btn"
          aria-label={isArabic ? "التالي" : "Next"}
        >
          {isArabic ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      </div>

      <div ref={scrollRef} className="cards-slider">
        {freightCards.map((freight) => (
          <div key={freight.id} className="custom-card-item">
            <div className="card-img-wrapper">
              <Image
                src={freight.img}
                alt={freight.title}
                className={isArabic ? "-scale-x-100" : ""}
              />
            </div>

            <div className="card-content text-start">
              <h6>{freight.title}</h6>
              <p>{freight.paragraph}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
}