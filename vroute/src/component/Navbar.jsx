"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { BsWhatsapp } from "react-icons/bs";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
import "@/styles/NavbarApp.css"

import logo from "@/assets/logo.png";

export default function NavbarApp() {
    const { t, i18n } = useTranslation();
    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(false);
    const [languageOpen, setLanguageOpen] = useState(false);

    const isArabic = (i18n.language || "en").startsWith("ar");

    const changeLanguage = async (language) => {
        await i18n.changeLanguage(language);

        localStorage.setItem("language", language);

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        setLanguageOpen(false);
        setIsOpen(false);
    };





    const navLinkClass = (active) =>
        `relative block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:py-2  ${active
            ? "bg-white/10 text-white"
            : "text-[#D6E0F5] hover:bg-white/10 hover:text-white"
        }`;

    return (
        <nav
            aria-label="Main"
                className={`fixed inset-x-0 top-0 z-[1000] ${isOpen ? "bg-[#0b1a3d]" : "bg-transparent"} lg:bg-transparent`}

           
        >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    className={`shrink-0 rounded-md `}
                    onClick={() => setIsOpen(false)}
                >
                    <Image
                        src={logo}
                        alt="VROUT Logo"
                        width={88}
                        height={52}
                        priority
                        className="h-[52px] w-[88px] object-contain"
                    />
                </Link>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-controls="main-navbar"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border border-[#A9BADC]/60 text-[#D6E0F5] transition-colors hover:border-white hover:bg-white/10 hover:text-white lg:hidden `}
                >
                    {isOpen ? (
                        <HiX className="h-6 w-6" aria-hidden="true" />
                    ) : (
                        <HiMenu className="h-6 w-6" aria-hidden="true" />
                    )}
                </button>

                {/* Navigation */}
                <div
                    id="main-navbar"
                        className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto bg-[#0b1a3d] px-4 pb-6 pt-3 w-full flex-col gap-1 border-t border-white/10 lg:static lg:mt-0 lg:flex lg:w-auto lg:max-h-none lg:flex-row lg:items-center lg:gap-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}
                       >

                    {/* Home */}
                    <Link
                        href="/"
                        aria-current={pathname === "/" ? "page" : undefined}
                        className={`relative block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:py-2  ${pathname === "/"
                                ? "bg-white/10 text-white"
                                : "text-[#D6E0F5] hover:bg-white/10 hover:text-white"
                            }`}
                        onClick={() => setIsOpen(false)}
                    >
                        {t("navbar.home")}
                        {pathname === "/" && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-3 -bottom-px hidden h-0.5 rounded-full bg-[#BF1021] lg:block"
                            />
                        )}
                    </Link>

                    {/* About Us */}
                    <Link
                        href="/about"
                        aria-current={pathname.startsWith("/about") ? "page" : undefined}
                        className={`relative block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:py-2  ${pathname.startsWith("/about")
                                ? "bg-white/10 text-white"
                                : "text-[#D6E0F5] hover:bg-white/10 hover:text-white"
                            }`}
                        onClick={() => setIsOpen(false)}
                    >
                        {t("navbar.about")}
                        {pathname.startsWith("/about") && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-3 -bottom-px hidden h-0.5 rounded-full bg-[#BF1021] lg:block"
                            />
                        )}
                    </Link>

                    {/* Our Fleet */}
                    <Link
                        href="/our-fleet"
                        aria-current={pathname.startsWith("/our-fleet") ? "page" : undefined}
                        className={`relative block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:py-2  ${pathname.startsWith("/our-fleet")
                                ? "bg-white/10 text-white"
                                : "text-[#D6E0F5] hover:bg-white/10 hover:text-white"
                            }`}
                        onClick={() => setIsOpen(false)}
                    >
                        {t("navbar.ourFleet")}
                        {pathname.startsWith("/our-fleet") && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-3 -bottom-px hidden h-0.5 rounded-full bg-[#BF1021] lg:block"
                            />
                        )}
                    </Link>

                    {/* Quotation */}
                    <Link
                        href="/quotation"
                        aria-current={pathname.startsWith("/quotation") ? "page" : undefined}
                        className={`relative block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors lg:py-2  ${pathname.startsWith("/quotation")
                                ? "bg-white/10 text-white"
                                : "text-[#D6E0F5] hover:bg-white/10 hover:text-white"
                            }`}
                        onClick={() => setIsOpen(false)}
                    >
                        {t("navbar.quotation")}
                        {pathname.startsWith("/quotation") && (
                            <span
                                aria-hidden="true"
                                className="absolute inset-x-3 -bottom-px hidden h-0.5 rounded-full bg-[#BF1021] lg:block"
                            />
                        )}
                    </Link>


                    {/* Language Dropdown */}
                    <div className="relative lg:ms-2">
                        <button
                            type="button"
                            onClick={() => setLanguageOpen((prev) => !prev)}
                            aria-expanded={languageOpen}
                            aria-haspopup="true"
                            className={`${navLinkClass(false)} flex w-full items-center justify-between gap-2 border border-white/20 lg:w-auto`}
                        >
                            {isArabic ? "اللغة" : "LANGUAGE"}
                            <HiChevronDown
                                aria-hidden="true"
                                className={`h-4 w-4 transition-transform duration-200 ${languageOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {languageOpen && (
                            <div className="z-50 mt-1 min-w-36 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg lg:absolute lg:end-0 lg:top-full">
                                <button
                                    type="button"
                                    onClick={() => changeLanguage("en")}
                                    lang="en"
                                    className={`block w-full px-4 py-2.5 text-start text-sm text-[#1C325F] transition-colors hover:bg-gray-100 focus-visible:bg-gray-100 focus-visible:outline-none ${!isArabic ? "font-semibold" : ""}`}
                                >
                                    ENGLISH
                                </button>

                                <button
                                    type="button"
                                    onClick={() => changeLanguage("ar")}
                                    lang="ar"
                                    className={`block w-full px-4 py-2.5 text-start text-sm text-[#1C325F] transition-colors hover:bg-gray-100 focus-visible:bg-gray-100 focus-visible:outline-none ${isArabic ? "font-semibold" : ""}`}
                                >
                                    عربي
                                </button>
                            </div>
                        )}
                    </div>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/201156102544"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className={`mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-xl text-white transition-colors hover:bg-green-600 lg:ms-2 lg:mt-0 `}
                    >
                        <BsWhatsapp aria-hidden="true" />
                    </a>
                </div>
            </div>
        </nav>
    );
}
