"use client";

import Link from "next/link";

import { OPEN_COOKIE_SETTINGS } from "./CookieBanner";

/* Все страницы сайта, сгруппированные по разделам: Компания · Решения · Подход */
const groups = [
  {
    title: "Компания",
    links: [
      { href: "/about", label: "О компании" },
      { href: "/projects", label: "Проекты" },
      { href: "/news", label: "Новости и статьи" },
      { href: "/careers", label: "Соискателям" },
      { href: "/contacts", label: "Контакты и реквизиты" },
    ],
  },
  {
    title: "Решения",
    links: [
      { href: "/services", label: "Модели реализации" },
      { href: "/materials", label: "Материалы" },
      { href: "/subsystems", label: "Подсистемы" },
    ],
  },
  {
    title: "Подход",
    links: [
      { href: "/approach", label: "Алгоритмический подход" },
      { href: "/digital", label: "Цифровая среда" },
      { href: "/ipd", label: "IPD" },
    ],
  },
];

/* Юридические документы — отдельной нижней строкой */
const legal = [
  { href: "/privacy", label: "Политика обработки персональных данных" },
  { href: "/consent", label: "Согласие на обработку персональных данных" },
];

const legalLink =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-[#989898] transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-coal-deep py-14 md:py-20">
      <div className="container-x">
        <div className="grid min-h-[300px] gap-12 lg:grid-cols-[1.7fr_1fr]">
          <nav aria-label="Нижняя навигация" className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="mb-6 font-mono text-[11px] uppercase leading-none tracking-[0.16em] text-[#989898]">
                  {g.title}
                </p>
                <ul className="flex flex-col gap-5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="font-mono text-[12px] uppercase leading-[1.35] tracking-[0.16em] text-white transition-colors hover:text-orange"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="grid gap-12 md:grid-cols-[1fr_auto]">
            <div
              className="flex flex-col justify-end gap-6 border-t border-white/15 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0 md:pb-8"
            >
              <a
                href="mailto:office@sk-struktura.ru"
                className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#989898] transition-colors hover:text-white"
              >
                office@sk-struktura.ru
              </a>
              <a
                href="tel:+74956642823"
                className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#989898] transition-colors hover:text-white"
              >
                8 (495) 664-28-23
              </a>
            </div>

            <Link href="/" className="self-start justify-self-start md:justify-self-end" aria-label="STRUKTURA+">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logos/logo-white.svg`}
                alt="STRUKTURA+"
                className="h-auto w-[156px]"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-8 lg:mt-0 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#989898]">
            © 2026 Все права защищены
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className={legalLink}>
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
              className={`${legalLink} text-left`}
            >
              Настройки cookie
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
