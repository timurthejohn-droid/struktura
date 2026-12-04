"use client";
import { useReveal } from "./useReveal";

const problems = [
  {
    n: "01",
    title: "Рост бюджета",
    body: "Неучтённые риски и недооценённая сложность изготовления и монтажа на старте проекта приводят к неконтролируемому росту стоимости в ходе реализации.",
  },
  {
    n: "02",
    title: "Срыв сроков",
    body: "Ошибки в деталях и несогласованность проектирования, производства и монтажа приводят к переделкам, простоям и повторным согласованиям.",
  },
  {
    n: "03",
    title: "Упрощение архитектурного замысла",
    body: "Непроработанные решения, ограничения производства и монтажа вынуждают упрощать форму, менять материалы и детали объекта.",
  },
];

const PEEK = 58;

export default function ProblemsBlock() {
  const ref = useReveal();

  return (
    <section id="problems" className="bg-coal text-white">
      <div className="container-x">
        <div
          ref={ref}
          className="reveal grid min-h-[260px] items-end gap-8 py-14 md:grid-cols-[0.95fr_1.05fr] md:py-20"
          style={{ borderTop: "1px solid var(--line-dark)" }}
        >
          <div>
            <div className="eyebrow text-white/55 mb-8">04 · Проблематика</div>
            <h2
              className="max-w-[720px] text-white"
              style={{ fontSize: "clamp(30px, 4.4vw, 70px)", lineHeight: 0.98 }}
            >
              Риски сложных проектов
            </h2>
          </div>
        </div>
      </div>

      <div className="pb-10 md:pb-16">
        {problems.map((p, i) => (
          <div
            key={p.n}
            className="relative"
            style={{ position: "sticky", top: `calc(78px + ${i * PEEK}px)`, zIndex: i + 1 }}
          >
            <div
              style={{
                background: "var(--coal)",
                borderTop: "1px solid var(--line-dark)",
              }}
            >
              <div className="container-x">
                <div className="grid min-h-[300px] grid-cols-1 gap-8 py-10 md:min-h-[315px] md:grid-cols-[0.95fr_1.05fr] md:py-12 lg:py-14">
                <div className="overflow-hidden">
                  <span
                    className="block font-body font-semibold leading-[0.78] text-orange"
                    style={{ fontSize: "clamp(112px, 17vw, 282px)", letterSpacing: "-0.06em" }}
                  >
                    {p.n}
                  </span>
                </div>
                <div className="flex max-w-[660px] flex-col justify-center md:ml-auto md:w-full">
                  <h3
                    className="font-body normal-case text-white"
                    style={{ fontSize: "clamp(30px, 3.2vw, 48px)", lineHeight: 1.05, letterSpacing: 0 }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mt-6 font-body text-white/72"
                    style={{ fontSize: "clamp(17px, 1.45vw, 24px)", lineHeight: 1.28 }}
                  >
                    {p.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}
