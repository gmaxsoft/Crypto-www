import { useTranslations } from "@/contexts/I18nContext";

export function useHeaderData() {
  const t = useTranslations();
  return [
    { label: t.header.menu.buySell, href: "/#main-banner" },
    { label: t.header.menu.development, href: "/#development" },
    { label: t.header.menu.work, href: "/#work" },
    { label: t.header.menu.portfolio, href: "/#portfolio" },
    { label: t.header.menu.upgrade, href: "/#upgrade" },
  ];
}
