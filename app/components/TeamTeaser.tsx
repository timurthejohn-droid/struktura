"use client";
import { useReveal } from "./useReveal";
import SectionHead from "./SectionHead";

// Роли — без цифр (по правкам): общая цифра команды стоит крупно выше
const roles = [
  "BIM-инженеры",
  "Архитекторы",
  "Конструкторы",
  "Производство",
  "Монтажная команда",
  "ИТР",
];

export default function TeamTeaser({ index = "09" }: { index?: string }) {
  const ref = useReveal();

  return (
    <section id="team" className="py-24 md:py-36" style={{ background: "var(--paper)", borderTop: "1px solid var(--line-light)" }}>
      <div className="container-x">
        <SectionHead index={index} kicker="Команда" theme="light" />
        <div ref={ref} className="reveal grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-ink mb-6" style={{ fontSize: "clamp(30px, 3.8vw, 64px)", lineHeight: 1.02 }}>
              Команда <span className="text-orange">вне</span> рамок
            </h2>
            <p className="font-body text-ink-soft max-w-md mb-10" style={{ fontSize: "clamp(15px, 1.15vw, 18px)", lineHeight: 1.6 }}>
              Амбициозная технологичная команда, полная идей и&nbsp;решений.
              Конкретные лица — не&nbsp;обезличенные эксперты.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/about" className="btn btn-dark">О компании</a>
              <a href="/careers" className="btn btn-ghost-light">Соискателям</a>
            </div>
          </div>

          <div>
            <div className="font-mono text-ink leading-none mb-3" style={{ fontSize: "clamp(96px, 13vw, 180px)" }}>
              200<span className="text-orange">+</span>
            </div>
            <p className="font-body text-ink-soft text-sm mb-10">экспертов в команде</p>

            <div className="grid grid-cols-2" style={{ gap: 1, background: "var(--line-light)" }}>
              {roles.map((r) => (
                <div key={r} className="flex items-center gap-3 px-6 py-5" style={{ background: "var(--paper)" }}>
                  <span className="h-1.5 w-1.5 shrink-0 bg-orange" aria-hidden />
                  <p className="font-body text-ink text-sm">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
