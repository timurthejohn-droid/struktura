import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ContactsInfo from "../components/ContactsInfo";
import ContactsMap from "../components/ContactsMap";
import ContactsRequisites from "../components/ContactsRequisites";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Контакты и реквизиты — STRUKTURA+",
  description:
    "Свяжитесь с STRUKTURA+: адрес офиса, телефон, почта, реквизиты компании и форма запроса на проект.",
};

export default function ContactsPage() {
  return (
    <>
      <Nav />
      <main>
        <ContactsInfo />
        <ContactsMap />
        <ContactsRequisites />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
