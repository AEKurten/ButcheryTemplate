import type { Metadata } from "next";
import SpecialsPage from "./SpecialsClient";

export const metadata: Metadata = {
  title: "Weekly Specials",
  description:
    "Limited-time specials on premium cuts. Braai packs, ribeye deals, lamb chops and more. Order via WhatsApp while stocks last.",
};

export default function Page() {
  return <SpecialsPage />;
}
