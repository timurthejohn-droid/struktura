"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Уведомление о cookie по 152-ФЗ (с учётом ред. 156-ФЗ от 24.06.2025):
// — согласие только активным действием: прокрутка, закрытие или бездействие согласием не считаются,
//   поэтому крестика нет, а «Только необходимые» — такая же полноценная кнопка, как «Принять все»;
// — ссылка на опубликованную Политику (ч. 2 ст. 18.1 152-ФЗ);
// — выбор можно изменить в любой момент: «Настройки cookie» в футере снова открывают плашку.
//
// Сейчас на сайте нет аналитики и сторонних скриптов — работают только технические данные.
// Если подключат Яндекс Метрику и т. п., запускать её только при hasAnalyticsConsent() === true
// и слушать событие COOKIE_CONSENT_CHANGED.

const STORAGE_KEY = "stk-cookie-consent";
export const OPEN_COOKIE_SETTINGS = "stk:open-cookie-settings";
export const COOKIE_CONSENT_CHANGED = "stk:cookie-consent-changed";

type Choice = "all" | "necessary";

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { choice?: Choice };
    return parsed.choice === "all" || parsed.choice === "necessary" ? parsed.choice : null;
  } catch {
    return null;
  }
}

/** true — посетитель разрешил аналитические cookie. */
export function hasAnalyticsConsent(): boolean {
  return readChoice() === "all";
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // небольшая задержка — плашка не спорит с прелоадером за первый кадр
    const t = window.setTimeout(() => {
      if (!readChoice()) setOpen(true);
    }, 1200);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
    };
  }, []);

  const save = (choice: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, date: new Date().toISOString() }));
    } catch {
      /* приватный режим — просто закрываем до следующего визита */
    }
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGED, { detail: choice }));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Уведомление об использовании cookie"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-[560px] border border-white/15 bg-coal-deep p-5 text-white shadow-2xl md:inset-x-auto md:right-6 md:bottom-6 md:p-6"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-orange">Cookie</p>
      <p className="mt-3 font-body text-[14px] leading-[1.5] text-white/75">
        Мы используем файлы cookie и&nbsp;похожие технологии, необходимые для работы сайта.
        Аналитические cookie применяем только с&nbsp;вашего согласия. Подробнее&nbsp;— в&nbsp;
        <Link href="/privacy#cookies" className="text-white underline underline-offset-2 hover:text-orange">
          Политике обработки персональных данных
        </Link>
        .
      </p>
      {/* обе кнопки одного размера: отказ не должен быть «спрятан» */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => save("all")}
          className="h-12 bg-orange px-4 font-mono text-[12px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--orange-dark)]"
        >
          Принять все
        </button>
        <button
          type="button"
          onClick={() => save("necessary")}
          className="h-12 border border-white/30 px-4 font-mono text-[12px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
        >
          Только необходимые
        </button>
      </div>
    </div>
  );
}
