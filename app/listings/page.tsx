"use client";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";
export default function ListingsPage() {
  const { t } = useLanguage();
  return <main className="directory-page">
    <header className="site-header"><Link href="/" className="brand">MASU<span>.</span></Link><nav className="main-nav"><Link href="/#vision">{t("vision")}</Link><Link href="/categories">{t("categories")}</Link><Link href="/listings">{t("navListings")}</Link><Link href="/sell">{t("navSell")}</Link><Link href="/#global">{t("global")}</Link></nav><div className="header-tools"><LanguageSwitcher/><Link href="/categories" className="header-cta">{t("browse")} <span>↗</span></Link></div></header>
    <section className="directory-hero"><p className="eyebrow">{t("listEyebrow")}</p><h1>{t("listTitle")}<br/><em>{t("listTitle2")}</em></h1><p>{t("listIntro")}</p><div className="directory-stats"><span><b>{t("public")}</b> {t("browsing")}</span><span><b>{t("noAccount")}</b> {t("required")}</span><span><b>{t("global")}</b> {t("categoryVision")}</span></div><Link href="/categories" className="button button-dark">{t("exploreAll")} <span>↗</span></Link></section>
    <section className="directory-legal"><p className="eyebrow">{t("liveEyebrow")}</p><h2>{t("liveTitle")}<br/><em>{t("liveTitle2")}</em></h2><p>{t("liveText")}</p><p className="directory-disclaimer">{t("listDisclaimer")}</p><Link href="/categories" className="directory-text-link">{t("returnDirectory")} <span>↗</span></Link></section>
    <footer className="lux-footer"><Link href="/" className="brand">MASU<span>.</span></Link><span>{t("globalTag")}</span><span>© {new Date().getFullYear()} MASU</span></footer>
  </main>;
}