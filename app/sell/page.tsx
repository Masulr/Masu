"use client";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";
export const metadata = {
  title: "For sellers — MASU",
  description: "Learn about the planned seller experience on the MASU global marketplace.",
};
export default function SellPage() {
  const { t } = useLanguage();
  return <main className="directory-page">
    <header className="site-header"><Link href="/" className="brand">MASU<span>.</span></Link><nav className="main-nav"><Link href="/#vision">{t("vision")}</Link><Link href="/categories">{t("categories")}</Link><Link href="/#global">{t("global")}</Link><Link href="/#about">{t("about")}</Link></nav><div className="header-tools"><LanguageSwitcher/><Link href="/categories" className="header-cta">{t("explore")} <span>↗</span></Link></div></header>
    <section className="directory-hero"><p className="eyebrow">{t("sellerEyebrow")}</p><h1>{t("sellerTitle")}<br/><em>{t("sellerTitle2")}</em></h1><p>{t("sellerIntro")}</p><div className="directory-stats"><span><b>{t("private")}</b> {t("sellers")}</span><span><b>{t("business")}</b> {t("accounts")}</span><span><b>{t("global")}</b> {t("reach")}</span></div><Link href="/categories" className="button button-dark">{t("sellerCta")} <span>↗</span></Link></section>
    <section className="directory-list"><div className="directory-list-heading"><div><p className="eyebrow">{t("futureEyebrow")}</p><h2>{t("futureTitle")}</h2></div><p>{t("futureText")}</p></div><div className="lux-highlight-grid"><article><span>01 / {t("individuals")}</span><h3>{t("privateSellers")}</h3><p>{t("privateDesc")}</p></article><article><span>02 / {t("commerce")}</span><h3>{t("retailers")}</h3><p>{t("retailDesc")}</p></article><article><span>03 / {t("industry")}</span><h3>{t("manufacturers")}</h3><p>{t("manufacturersDesc")}</p></article><article><span>04 / {t("enterprise")}</span><h3>{t("companies")}</h3><p>{t("companiesDesc")}</p></article></div></section>
    <section className="directory-legal"><p className="eyebrow">{t("statusEyebrow")}</p><h2>{t("statusTitle")}<br/><em>{t("statusTitle2")}</em></h2><p>{t("statusText")}</p><p className="directory-disclaimer">{t("sellerDisclaimer")}</p><Link href="/categories" className="directory-text-link">{t("browseAll")} <span>↗</span></Link></section>
    <footer className="lux-footer"><Link href="/" className="brand">MASU<span>.</span></Link><span>{t("globalTag")}</span><span>© {new Date().getFullYear()} MASU</span></footer>
  </main>;
}