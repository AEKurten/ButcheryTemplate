import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Find PrimeCuts Butchery in Johannesburg South. Call us, WhatsApp us, or visit in store. Opening hours and directions.",
};

export default function ContactPage() {
  return <ContactClient />;
}
