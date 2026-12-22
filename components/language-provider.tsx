"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const languages = [
  { code: "en", label: "English", native: "English", dir: "ltr" as const },
  { code: "ru", label: "Russian", native: "Русский", dir: "ltr" as const },
  { code: "ar", label: "Arabic", native: "العربية", dir: "rtl" as const },
  { code: "zh", label: "Chinese", native: "中文", dir: "ltr" as const },
  { code: "es", label: "Spanish", native: "Español", dir: "ltr" as const },
  { code: "fr", label: "French", native: "Français", dir: "ltr" as const },
  { code: "de", label: "German", native: "Deutsch", dir: "ltr" as const },
  { code: "tr", label: "Turkish", native: "Türkçe", dir: "ltr" as const },
] as const;

export type LanguageCode = typeof languages[number]["code"];

const messages: Record<LanguageCode, Record<string, string>> = {
  en: { vision: "Vision", categories: "All categories", global: "Global platform", about: "About", explore: "Explore directory", home: "MASU home", search: "Search categories and subcategories...", results: "groups", exploreAll: "Explore all categories", discover: "Discover the vision", language: "Language" },
  ru: { vision: "Концепция", categories: "Все категории", global: "Глобальная платформа", about: "О MASU", explore: "Открыть каталог", home: "Главная MASU", search: "Поиск категорий и подкатегорий...", results: "групп", exploreAll: "Все категории", discover: "Узнать о концепции", language: "Язык" },
  ar: { vision: "الرؤية", categories: "جميع الفئات", global: "منصة عالمية", about: "حول MASU", explore: "استكشف الدليل", home: "الصفحة الرئيسية", search: "ابحث في الفئات والفئات الفرعية...", results: "مجموعات", exploreAll: "استكشف جميع الفئات", discover: "اكتشف الرؤية", language: "اللغة" },
  zh: { vision: "愿景", categories: "所有类别", global: "全球平台", about: "关于 MASU", explore: "浏览目录", home: "MASU 首页", search: "搜索类别和子类别...", results: "个类别组", exploreAll: "浏览所有类别", discover: "了解愿景", language: "语言" },
  es: { vision: "Visión", categories: "Todas las categorías", global: "Plataforma global", about: "Acerca de", explore: "Explorar directorio", home: "Inicio de MASU", search: "Buscar categorías y subcategorías...", results: "grupos", exploreAll: "Explorar todas las categorías", discover: "Descubrir la visión", language: "Idioma" },
  fr: { vision: "Vision", categories: "Toutes les catégories", global: "Plateforme mondiale", about: "À propos", explore: "Explorer le répertoire", home: "Accueil MASU", search: "Rechercher des catégories et sous-catégories...", results: "groupes", exploreAll: "Explorer toutes les catégories", discover: "Découvrir la vision", language: "Langue" },
  de: { vision: "Vision", categories: "Alle Kategorien", global: "Globale Plattform", about: "Über MASU", explore: "Verzeichnis öffnen", home: "MASU Startseite", search: "Kategorien und Unterkategorien suchen...", results: "Gruppen", exploreAll: "Alle Kategorien ansehen", discover: "Vision entdecken", language: "Sprache" },
  tr: { vision: "Vizyon", categories: "Tüm kategoriler", global: "Küresel platform", about: "Hakkında", explore: "Kataloğu keşfet", home: "MASU ana sayfa", search: "Kategori ve alt kategorilerde ara...", results: "grup", exploreAll: "Tüm kategorileri keşfet", discover: "Vizyonu keşfet", language: "Dil" },
};

type LanguageContextValue = { language: LanguageCode; setLanguage: (code: LanguageCode) => void; t: (key: string) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("masu-language") as LanguageCode | null;
    if (saved && languages.some(item => item.code === saved)) setLanguageState(saved);
  }, []);
  useEffect(() => {
    const selected = languages.find(item => item.code === language) ?? languages[0];
    document.documentElement.lang = selected.code;
    document.documentElement.dir = selected.dir;
  }, [language]);
  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    window.localStorage.setItem("masu-language", code);
  };
  const value = useMemo(() => ({ language, setLanguage, t: (key: string) => messages[language][key] ?? messages.en[key] ?? key }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return <label className="language-switcher"><span className="sr-only">{t("language")}</span><select aria-label={t("language")} value={language} onChange={event => setLanguage(event.target.value as LanguageCode)}>{languages.map(item => <option key={item.code} value={item.code}>{item.native}</option>)}</select></label>;
}
