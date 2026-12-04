"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import { requisites } from "./company";

// Реквизиты компании на странице «Контакты». Данные — из company.ts.
export default function ContactsRequisites() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = requisites.map((r) => `${r.label}: ${r.value}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* буфер обмена недоступен — реквизиты всё равно можно выделить вручную */
    }
  };

  return (
    <section id="requisites" className="bg-paper pb-16 md:pb-24">
      <div className="container-x">
        <SectionHead index="03" kicker="Реквизиты" theme="light" />
        <dl className="border-t border-black/10">
          {requisites.map((r) => (
            <div
              key={r.label}
              className="grid gap-1 border-b border-black/10 py-4 sm:grid-cols-[minmax(0,280px)_1fr] sm:gap-8 md:py-5"
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 sm:pt-1">{r.label}</dt>
              <dd className="font-body text-[16px] leading-[1.45] text-ink md:text-[17px]">{r.value}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={copy} className="btn btn-ghost-light mt-8">
          {copied ? "Скопировано" : "Скопировать реквизиты"}
        </button>
      </div>
    </section>
  );
}
