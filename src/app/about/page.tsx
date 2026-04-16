import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "25 years of premium butchery in Vanderbijlpark. Our story, sourcing philosophy, and commitment to quality.",
};

export default function AboutPage() {
  return <AboutClient />;
}
