"use client";

import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoMdHome } from "react-icons/io";
import { useTranslation } from "react-i18next";

import  "@/styles/Footer.css";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <div className=" footer">
      <div className="container">
        {/* Navigation */}
        <div className="top">
          <div className="links">
            {/* Home */}
            <Link href="/">{t("navbar.home")}</Link>

            {/* About Us */}
            <Link href="/about">{t("navbar.about")}</Link>

            {/* Our Fleet */}
            <Link href="/our-fleet">{t("navbar.ourFleet")}</Link>

            {/* Quotation */}
            <Link href="/quotation">{t("navbar.quotation")}</Link>

            {/* Language Dropdown (متعلّق زي ما هو) */}
            {/* ... نفس الكومنت القديم ... */}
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

        <hr className="divider" />

        <div className="contact">
          <div className="contactItem">
            <IoMdHome className="icon" />
            <p>6 Abd El-Rahman El-Sharkawy St, El-Mohandessin, Giza, Egypt</p>
          </div>

          <div className="contactItem">
            <MdEmail className="icon" />
            <p>Email: info@vroute.co</p>
          </div>

          <div  dir="ltr" className="contactItem">
            <BsFillTelephoneFill className="icon" style={{ fontSize: 20 }} />
            <p>+20 111 3203444</p>
          </div>
        </div>

        <p className= "copyright">{t("rightsText")}</p>
      </div>
    </div>
  );
}