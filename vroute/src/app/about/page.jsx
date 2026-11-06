"use client";

import NavbarApp from "@/component/Navbar";
import "@/styles/About.css"
import Image from "next/image";
import { useTranslation } from "react-i18next";
import line from "@/assets/Line.png"
import arrow from "@/assets/arrowUs.png"
import { FaFacebookF } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";


export default function About() {
  const { t } = useTranslation();
  return (
    <div className="about-bg">
      <header>
        <NavbarApp />
      </header>

      <main className="about-body container mx-auto ">

        <div className="about-title">
          <h1 className="about-text">{t("aboutUs.about")}</h1>
          <div className="use-part">
            <h2 className="about-us">{t("aboutUs.us")}</h2>
<Image src={arrow} alt="error" className="img rtl:rotate-180 transition-transform duration-300" />
          </div> 
        </div>


        <section className="about-content">
          <Image src={line} alt="line" className="line"/>
          <div className="about-desc">
            <p>{t("aboutUs.text")}</p>

          </div>
        

        </section>

        <div className="footer">
          <div className="small-text">
          <p >{t("aboutUs.smallText")}</p>
            
          </div>

         <div className="social">
                     {/* Facebook */}
                     <a
                       href="https://www.facebook.com/share/1CnkXezY1J/?mibextid=wwXIfr"
                       target="_blank"
                       rel="noopener noreferrer"
                       aria-label="Facebook"
                       className="socialLink"
                     >
                       <FaFacebookF aria-hidden="true" />
                     </a>
         
                     {/* Instagram */}
                     <a
                       href="https://www.instagram.com/vroutee?igsh=Z2gzYWNhcmhkdGMw"
                       target="_blank"
                       rel="noopener noreferrer"
                       aria-label="Instagram"
                       className="socialLink"
                     >
                       <BsInstagram aria-hidden="true" />
                     </a>
         
                     {/* LinkedIn */}
                     <a
                       href="https://www.linkedin.com/company/vrouteg/"
                       target="_blank"
                       rel="noopener noreferrer"
                       aria-label="LinkedIn"
                       className="socialLink"
                     >
                       <FaLinkedinIn aria-hidden="true" />
                     </a>
                   </div>
        </div>




      </main>
    </div>
  )
}
