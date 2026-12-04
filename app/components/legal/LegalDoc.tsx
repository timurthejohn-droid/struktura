import Link from "next/link";
import Nav from "../Nav";
import Footer from "../Footer";

// Общий шаблон юридических страниц (/privacy, /consent): спокойная типографика,
// узкая колонка для чтения, дата редакции и перекрёстные ссылки на соседние документы.

export function LegalSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-black/10 pt-8 md:pt-10">
      <h2 className="font-mono text-[18px] uppercase leading-[1.2] tracking-[0.04em] text-ink md:text-[22px]">{title}</h2>
      <div className="legal-body mt-5 space-y-4 font-body text-[15px] leading-[1.65] text-ink/80 md:text-[16px]">
        {children}
      </div>
    </section>
  );
}

export default function LegalDoc({
  title,
  edition,
  related,
  children,
}: {
  title: string;
  edition: string;
  related: { href: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="bg-paper pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="container-x">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">Документы · STRUKTURA+</p>
          <h1
            className="mt-5 max-w-[960px] font-mono uppercase text-ink"
            style={{ fontSize: "clamp(28px, 4vw, 56px)", lineHeight: 1.02 }}
          >
            {title}
          </h1>
          <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.14em] text-ink/50">{edition}</p>

          <div className="mt-12 max-w-[820px] space-y-10 md:mt-16 md:space-y-12">{children}</div>

          <div className="mt-16 flex max-w-[820px] flex-col gap-3 border-t border-black/10 pt-8 sm:flex-row sm:gap-8">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-orange transition-colors hover:text-ink"
              >
                {r.label} →
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        .legal-body ul { list-style: none; padding: 0; display: grid; gap: 8px; }
        .legal-body li { position: relative; padding-left: 20px; }
        .legal-body li::before { content: ""; position: absolute; left: 0; top: 0.7em; width: 6px; height: 6px; background: var(--orange); }
        .legal-body a { color: var(--ink); text-decoration: underline; text-underline-offset: 2px; }
        .legal-body a:hover { color: var(--orange); }
        .legal-body strong { color: var(--ink); font-weight: 600; }
      `}</style>
    </>
  );
}
