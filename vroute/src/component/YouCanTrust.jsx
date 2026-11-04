
"use client";

import { useTranslation } from "react-i18next";

import one from "@/assets/proven-trust/one.png";
import two from "@/assets/proven-trust/two.png";
import three from "@/assets/proven-trust/three.png";

import "@/styles/YouCanTrust.css";
import Counter from "./counter";

export default function YouCanTrust() {
  const { t ,i18n  } = useTranslation();

  const ourTrusts = [
    {
      id: 1,
      img: one,
      title: "ourTrust.titleOne",
      target : 11000
    },
    {
      id: 2,
      img: two,
      title: "ourTrust.titleTwo",
      target : 250000

    },
    {
      id: 3,
      img: three,
      title: "ourTrust.titleThree",
      target : 150000

    },
  ];

  return (
    <section className="trust-section  container ">
      <div >
        <div className="trust-heading ">
          <h2>{t("ourTrust.ourTrust", "TEST TITLE")}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center items-center">
          {ourTrusts.map((trust) => (
            <div  key={trust.id}>
              <div className="trust-card">
                <div className="trust-image-box">
                  <img
                    src={trust.img.src}
                    alt={t(trust.title)}
                    className="trust-image"
                  />
                </div>

                <div>
                  <Counter  target={trust.target} duration={400} className="counter"  
                   key={i18n.language}
/>
                  <h5 className="trust-card-title">
                  {t(trust.title)}
                </h5>
                </div>
               
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
