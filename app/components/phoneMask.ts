// Маска российского номера: +7 (XXX) XXX-XX-XX.
// — ввод «8» или «7» первой цифрой превращается в +7;
// — вставка номера в любом виде (8 912…, +7 912…, 7912…, 912…) приводится к формату;
// — разделители не дописываются заранее, поэтому Backspace стирает номер без «залипаний».

export const PHONE_PATTERN = "\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}";
export const PHONE_PLACEHOLDER = "+7 (___) ___-__-__";

export function formatPhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  const hasPrefix = raw.trimStart().startsWith("+7");

  if (hasPrefix) {
    // «+7» уже стоит — первая 7 это код страны, а не часть номера
    digits = digits.slice(1);
    if (!digits) return "";
  } else if (/^[78]/.test(digits) && (digits.length === 1 || digits.length === 11)) {
    // первая набранная 8/7 или вставленный 11-значный номер
    digits = digits.slice(1);
    if (!digits) return "+7 (";
  }

  digits = digits.slice(0, 10);
  if (!digits) return "";

  let out = "+7 (" + digits.slice(0, 3);
  if (digits.length > 3) out += ") " + digits.slice(3, 6);
  if (digits.length > 6) out += "-" + digits.slice(6, 8);
  if (digits.length > 8) out += "-" + digits.slice(8, 10);
  return out;
}
