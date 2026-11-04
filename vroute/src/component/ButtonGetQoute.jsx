import { useTranslation } from "react-i18next";
import { HiArrowRight } from "react-icons/hi";
import "@/styles/ButtonGetQoute.css"
import Link from "next/link";

export default function ButtonGetQoute() {
        const { t } = useTranslation();
    
  return (
   <div className="quote-wrap">
      <Link href="/quotation" className="join-us-btn">
        <span className="btn-text">{t("getQuote")}</span>
        <HiArrowRight aria-hidden="true" />
        <span className="btn-glow-line" aria-hidden="true" />
      </Link>
    </div>
  )
}
