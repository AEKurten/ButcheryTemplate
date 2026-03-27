import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import FeaturedSpecials from "@/components/FeaturedSpecials";
import CategoryGrid from "@/components/CategoryGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "PrimeCuts Butchery | Premium Cuts. No Compromise.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSpecials />
      <CategoryGrid />
      <WhyChooseUs />
      <TestimonialSlider />
      <CTASection />
    </>
  );
}
