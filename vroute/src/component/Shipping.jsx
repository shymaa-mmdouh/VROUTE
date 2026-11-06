"use client";

import "@/styles/OurService.css"
import Image from "next/image";
import { useRef, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import shippOne from "@/assets/shipping/shippOne.png";
import shippTwo from "@/assets/shipping/shippTwo.png";
import shippThree from "@/assets/shipping/shippThree.png";
import shippFour from "@/assets/shipping/shippFour.png";
import { useTranslation } from "react-i18next";

export default function Shipping() {
  const scrollRef = useRef(null);

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  const shippingCard = [
    {
      id: 1,
      img: shippOne,
      title: t("ourServices.shipping.titleOne"),
      paragraph: t("ourServices.shipping.paragraphOne"),
    },
    {
      id: 2,
      img: shippTwo,
      title: t("ourServices.shipping.titleSecond"),
      paragraph: t("ourServices.shipping.paragraphSecond"),
    },
    {
      id: 3,
      img: shippThree,
      title: t("ourServices.shipping.titleThird"),
      paragraph: t("ourServices.shipping.paragraphThird"),
    },
    {
      id: 4,
      img: shippFour,
      title: t("ourServices.shipping.titleFourth"),
      paragraph: t("ourServices.shipping.paragraphFourth"),
    },
  ];

 const handleScroll = (direction) => {
  if (!scrollRef.current) return;

  const scrollAmount = 320;
  // "prev" = ناحية البداية، "next" = ناحية النهاية (المتصفح بيظبطها حسب dir)
  const sign = direction === "prev" ? -1 : 1;
  const rtlFix = isArabic ? -1 : 1; // في RTL قيمة scrollLeft سالبة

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
      {/* Header: بدون flex-row-reverse، الـ dir بيقلبه لوحده */}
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
          {t("ourServices.shipping.shipping")}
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

      {/* Slider: ورث dir من الـ section */}
      <div ref={scrollRef} className="cards-slider">
        {shippingCard.map((shipp) => (
          <div key={shipp.id} className="custom-card-item">
            <div className="card-img-wrapper">
              <Image
                src={shipp.img}
                alt={shipp.title}
                className={isArabic ? "-scale-x-100" : ""}
              />
            </div>

            <div className="card-content text-start">
              <h6>{shipp.title}</h6>
              <p>{shipp.paragraph}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
}