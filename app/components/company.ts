// Данные компании — единый источник для реквизитов на «Контактах» и юридических документов.
// Источник: футер и страница контактов старого сайта https://sk-struktura.ru (проверено 04.12.2026).
// ⚠ На старом сайте нет ОГРН и юридического адреса (там указан офис на ул. Большая Тульская,
//   который не совпадает с текущим офисом). Поля, которых нет, оставлены пустыми —
//   на сайте они просто не выводятся. Заполнить после подтверждения от компании.

export const company = {
  name: "ООО «СК «СТРУКТУРА»",
  fullName: "Общество с ограниченной ответственностью «СК «СТРУКТУРА»",
  inn: "7722762089",
  kpp: "695001001",
  ogrn: "",
  legalAddress: "",
  officeAddress: "125040, г. Москва, Ленинградский проспект, д. 15, стр. 14, 4 этаж",
  phone: "+7 495 664 28 23",
  phoneHref: "tel:+74956642823",
  email: "office@sk-struktura.ru",
  site: "sk-struktura.ru",
};

/** Строки реквизитов в порядке вывода; пустые поля пропускаются. */
export const requisites = [
  { label: "Полное наименование", value: company.fullName },
  { label: "Краткое наименование", value: company.name },
  { label: "ИНН", value: company.inn },
  { label: "КПП", value: company.kpp },
  { label: "ОГРН", value: company.ogrn },
  { label: "Юридический адрес", value: company.legalAddress },
  { label: "Фактический адрес", value: company.officeAddress },
  { label: "Телефон", value: company.phone },
  { label: "E-mail", value: company.email },
].filter((r) => r.value);
