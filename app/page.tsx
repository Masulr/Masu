"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../components/language-provider";
const highlights = [
  ["01","Discover","Explore a universe of goods, services, property and business opportunities."],
  ["02","Compare","Find the right category, market and type of offer in one public directory."],
  ["03","Connect","Bring individuals, retailers, manufacturers and enterprises into one ecosystem."],
  ["04","Go global","A platform concept designed for local discovery and international trade."]
];
const featured = [
  ["Real estate","Homes, land, offices, hotels and industrial property","01"],
  ["Vehicles & mobility","Cars, motorcycles, fleets, boats and aircraft","02"],
  ["Factories & industry","Factories, production lines and complete enterprises","03"],
  ["Machinery & equipment","Industrial, construction, agricultural and specialist equipment","04"],
  ["Everyday marketplace","Electronics, fashion, home, sport, hobbies and more","05"],
  ["Art & rare objects","Antiques, artworks, collections and unique pieces","06"]
];
export default function HomePage() {
  const { t } = useLanguage();
  return <main>
    <header className="site-header">
      <Link href="/" className="brand" aria-label="MASU home">MASU<span>.</span></Link>
      <nav className="main-nav" aria-label="Main navigation"><Link href="#vision">{t("vision")}</Link><Link href="/categories">{t("categories")}</Link><Link href="#global">{t("global")}</Link><Link href="#about">{t("about")}</Link></nav>
      <div className="header-tools"><LanguageSwitcher/><Link className="header-cta" href="/categories">{t("explore")} <span>↗</span></Link></div>
    </header>
    <section className="lux-hero">
      <div className="lux-hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot"/> GLOBAL UNIVERSAL MARKETPLACE</p>
        <h1>Everything.<br/><em>Everywhere.</em><br/>One marketplace.</h1>
        <p className="lux-lead">From everyday personal belongings to entire factories. MASU is a vision for a universal marketplace connecting people, products, services and business opportunities across borders.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/categories">{t("exploreAll")} <span>↗</span></Link><Link className="text-link" href="#vision">{t("discover")} <span>↓</span></Link></div>
        <p className="public-note"><span/> OPEN DIRECTORY · NO REGISTRATION REQUIRED TO EXPLORE</p>
      </div>
      <div className="lux-hero-visual" aria-label="Abstract architectural sculpture representing global connection">
        <div className="lux-visual-glow"/><div className="lux-arc lux-arc-a"/><div className="lux-arc lux-arc-b"/>
        <div className="lux-monolith"><div className="monolith-face"/><div className="monolith-edge"/></div>
        <div className="lux-orbit-label">MASU / GLOBAL EXCHANGE</div><div className="lux-visual-index">01 — 04</div>
      </div>
    </section>
    <section className="lux-marquee"><span>EVERYTHING <i>✳</i> EVERYWHERE <i>✳</i> ONE MARKETPLACE <i>✳</i> EVERYTHING <i>✳</i> EVERYWHERE <i>✳</i> ONE MARKETPLACE</span></section>
    <section className="lux-section" id="vision">
      <div className="lux-section-head"><div><p className="eyebrow">THE MASU VISION</p><h2>A world of commerce.<br/><em>Without boundaries.</em></h2></div><p>One destination imagined for the full spectrum of legal trade — from a personal item to a global industrial operation.</p></div>
      <div className="lux-highlight-grid">{highlights.map(([n,t,d])=><article key={n}><span>{n} / PRINCIPLE</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
    <section className="lux-categories" id="categories">
      <div className="lux-section lux-category-inner"><div className="lux-section-head"><div><p className="eyebrow">A UNIVERSE OF CATEGORIES</p><h2>Small discoveries.<br/><em>Big opportunities.</em></h2></div><p>Explore the proposed category structure — with specialist subcategories for consumer goods, professional assets and entire industries.</p></div>
      <div className="lux-featured-grid">{featured.map(([name,desc,n])=><Link className="lux-featured-card" href="/categories" key={n}><span>{n} / CATEGORY</span><div><h3>{name}</h3><p>{desc}</p></div><b>↗</b></Link>)}</div>
      <Link href="/categories" className="directory-text-link">View the complete category directory <span>↗</span></Link></div>
    </section>
    <section className="lux-global" id="global"><div className="lux-global-art"><div className="global-orbit one"/><div className="global-orbit two"/><div className="global-core">M<span>.</span></div><i className="global-node node-one"/><i className="global-node node-two"/><i className="global-node node-three"/></div><div className="lux-global-copy"><p className="eyebrow">DESIGNED FOR A GLOBAL FUTURE</p><h2>Local markets.<br/><em>Worldwide vision.</em></h2><p>MASU is conceived for domestic and international discovery, multiple languages and currencies, and a broad range of participants — individuals, retailers, manufacturers, dealers and companies.</p><div className="lux-pills"><span>C2C</span><span>B2C</span><span>B2B</span><span>C2B</span></div></div></section>
    <section className="lux-section lux-about" id="about"><div><p className="eyebrow">ABOUT MASU</p><h2>From the everyday<br/>to the <em>extraordinary.</em></h2></div><div><p>MASU — Global Universal Marketplace — is a platform concept built around one ambitious idea: create a place where almost every lawful category of goods, property, services and commercial assets can be discovered.</p><p className="lux-fineprint">The public website presents the MASU concept and proposed roadmap. Marketplace transactions, user accounts, listings and other services are not represented as currently operational.</p></div></section>
    <section className="lux-cta"><p className="eyebrow">THE BIGGER PICTURE</p><h2>Everything that can be<br/><em>lawfully exchanged.</em></h2><p>Category availability and trading rules would follow the laws and licensing requirements of each country.</p><Link className="button button-light" href="/categories">Explore the category universe <span>↗</span></Link></section>
    <footer className="lux-footer"><Link href="/" className="brand">MASU<span>.</span></Link><span>GLOBAL UNIVERSAL MARKETPLACE</span><span>© {new Date().getFullYear()} MASU</span></footer>
  </main>;
}