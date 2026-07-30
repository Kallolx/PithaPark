import React from "react";
import { HeroSection } from "../components/home/HeroSection";
import { TrustHighlights } from "../components/home/TrustHighlights";
import { CategorySection } from "../components/home/CategorySection";
import { BestSellers } from "../components/home/BestSellers";
import { FeaturedCollection } from "../components/home/FeaturedCollection";
import { CategoryCarousels } from "../components/home/CategoryCarousels";
import { DeliveryBanner } from "../components/home/DeliveryBanner";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { Testimonials } from "../components/home/Testimonials";
import { CouponBanner } from "../components/home/CouponBanner";

export const HomePage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-12 space-y-4">
      <HeroSection />
      <TrustHighlights />
      <CategorySection />
      <BestSellers />
      <FeaturedCollection />
      <CategoryCarousels />
      <Testimonials />
      <WhyChooseUs />
      <CouponBanner />
    </div>
  );
};
