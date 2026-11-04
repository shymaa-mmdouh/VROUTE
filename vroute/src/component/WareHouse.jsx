"use client";

import warehouseEn from "@/assets/designEn.png"
import warehouseAr from "@/assets/designAr.png"
import Image from "next/image";
import { useTranslation } from "react-i18next";
import "@/styles/Home.css"

export default function WareHouse() {
     const {  i18n } = useTranslation();
      const isArabic = i18n.language.startsWith("ar");
  return (
    <div className="container ware-house mx-auto">
    <Image 
    src={isArabic ? warehouseAr : warehouseEn}
    alt= "WareHouse"
    />
      
    
    </div>
  )
}
