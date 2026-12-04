"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useReveal } from "./useReveal";
import { PHONE_PATTERN, PHONE_PLACEHOLDER, formatPhone } from "./phoneMask";

// Обязательны имя и хотя бы один способ связи — телефон (маска +7) или e-mail.
// Заполненное поле проверяется всегда: телефон — полный номер, e-mail — корректный адрес.
// «Сообщение» — необязательное, растягивается по мере ввода.
// Отправка пока не подключена: после проверки показываем экран «Запрос отправлен».
const fields = [
  { key: "name", label: "Имя", type: "text", autoComplete: "name" },
  { key: "phone", label: "Номер телефона", type: "tel", autoComplete: "tel" },
  { key: "email", label: "E-mail", type: "email", autoComplete: "email" },
] as const;

const inputClass =
  "block w-full border-0 border-b border-black/10 bg-transparent px-0 font-body text-sm text-ink outline-none transition-colors focus:border-orange";

export default function ContactForm() {
  const revealRef = useReveal();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const [contactError, setContactError] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // поле «Сообщение» растёт по высоте вместе с текстом — видно всё написанное
  const autoGrow = () => {
    const el = messageRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ни телефона, ни почты — не отправляем, подсвечиваем оба поля
    if (!form.phone.trim() && !form.email.trim()) {
      setContactError(true);
      phoneRef.current?.focus();
      return;
    }
    setSent(true);
  };

  return (
    <section id="contact" className="bg-paper pt-16 md:pt-24">
      <div className="container-x reveal" ref={revealRef}>
        <div
          className="relative min-h-[600px] overflow-hidden px-5 py-5 md:px-10 md:py-8"
          style={{ background: "var(--orange)" }}
        >
          <div className="relative z-10 grid min-h-[560px] gap-6 lg:grid-cols-2">
            <div className="flex items-end">
              <div className="w-full max-w-[320px] bg-white px-5 py-6 md:px-8 md:py-7">
                <a
                  href="tel:+74956642823"
                  className="block whitespace-nowrap font-mono text-[20px] uppercase tracking-[0.1em] text-ink transition-colors hover:text-orange"
                >
                  +7 495 664 28 23
                </a>
                <p className="mt-12 font-body text-[12px] font-medium leading-[18px] text-ink/60">
                  125040 Москва, Ленинградский проспект, д.&nbsp;15 стр.&nbsp;14,
                  4&nbsp;этаж
                </p>
              </div>
            </div>

            <div className="bg-white px-6 py-8 md:px-10 md:py-10 lg:min-h-[560px]">
              <h2
                className="text-ink"
                style={{ fontSize: "clamp(30px, 3.2vw, 40px)", lineHeight: 1.1, letterSpacing: "0.05em" }}
              >
                Обсудить проект
              </h2>

              {sent ? (
                <div className="flex min-h-[360px] items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center bg-orange">
                      <span className="text-2xl text-white">✓</span>
                    </div>
                    <h3 className="font-mono text-lg uppercase tracking-[0.1em] text-ink">
                      Запрос отправлен
                    </h3>
                    <p className="mt-3 font-body text-sm text-ink-soft">
                      Свяжемся с&nbsp;вами в&nbsp;течение рабочего дня
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-20 md:mt-28">
                  <div className="space-y-[17px]">
                    {fields.map((f) => {
                      const isContact = f.key === "phone" || f.key === "email";
                      return (
                      <label key={f.key} className="block">
                        <span className="block font-mono text-[12px] uppercase leading-10 tracking-[0.16em] text-black">
                          {f.label}
                        </span>
                        <input
                          ref={f.key === "phone" ? phoneRef : undefined}
                          type={f.type}
                          name={f.key}
                          required={f.key === "name"}
                          autoComplete={f.autoComplete}
                          value={form[f.key]}
                          aria-invalid={isContact && contactError ? true : undefined}
                          aria-describedby={isContact ? "contact-hint" : undefined}
                          onChange={(e) => {
                            setForm({
                              ...form,
                              [f.key]: f.key === "phone" ? formatPhone(e.target.value) : e.target.value,
                            });
                            if (isContact) setContactError(false);
                          }}
                          {...(f.key === "phone"
                            ? {
                                inputMode: "tel" as const,
                                placeholder: PHONE_PLACEHOLDER,
                                pattern: PHONE_PATTERN,
                                title: "Номер в формате +7 (XXX) XXX-XX-XX",
                              }
                            : {})}
                          className={`${inputClass} h-8 placeholder:text-ink/25 ${
                            isContact && contactError ? "!border-orange" : ""
                          }`}
                        />
                        {f.key === "email" && (
                          <span
                            id="contact-hint"
                            role={contactError ? "alert" : undefined}
                            className={`mt-2 block font-body text-[11px] leading-[14px] ${
                              contactError ? "text-orange" : "text-ink/40"
                            }`}
                          >
                            {contactError
                              ? "Укажите телефон или e-mail, чтобы мы могли ответить"
                              : "Достаточно телефона или e-mail"}
                          </span>
                        )}
                      </label>
                      );
                    })}
                    <label className="block">
                      <span className="block font-mono text-[12px] uppercase leading-10 tracking-[0.16em] text-black">
                        Сообщение
                      </span>
                      <textarea
                        ref={messageRef}
                        name="message"
                        rows={1}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          autoGrow();
                        }}
                        className={`${inputClass} min-h-8 max-h-[320px] resize-y overflow-y-auto py-1.5 leading-5`}
                      />
                    </label>
                  </div>

                  <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <button
                      type="submit"
                      disabled={!agreed}
                      className="btn btn-orange"
                    >
                      Отправить запрос
                    </button>

                    <label className="flex max-w-[260px] items-start gap-[15px]">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 appearance-none border border-black/10 bg-white checked:border-orange checked:bg-orange"
                        aria-label="Согласие на обработку персональных данных"
                      />
                      <span className="font-body text-[10px] leading-[13px] text-[#595959]">
                        Даю{" "}
                        <Link href="/consent" target="_blank" className="text-black underline underline-offset-2 hover:text-orange">
                          согласие на&nbsp;обработку персональных данных
                        </Link>{" "}
                        и&nbsp;подтверждаю, что ознакомлен(а) с&nbsp;
                        <Link href="/privacy" target="_blank" className="text-black underline underline-offset-2 hover:text-orange">
                          Политикой обработки персональных данных
                        </Link>
                      </span>
                    </label>
                  </div>
                </form>
              )}
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
