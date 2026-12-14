import React from 'react';
import Hero from '../components/Hero';
import TrustFeatures from '../components/TrustFeatures';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import FlashDeals from '../components/FlashDeals';
import WhyChooseUs from '../components/WhyChooseUs';
import BestSellers from '../components/BestSellers';
import PromoBanner from '../components/PromoBanner';
import Reviews from '../components/Reviews';
import Newsletter from '../components/Newsletter';
import FounderSection from '../components/FounderSection';
import RepairServices from '../components/RepairServices';
import PageTransition from '../components/animations/PageTransition';

export default function Home() {
  return (
    <PageTransition className="space-y-6 sm:space-y-10">
      <Hero />
      <TrustFeatures />
      <Categories />
      <BestSellers />
      <PromoBanner />
      <FeaturedProducts />
      <FlashDeals />
      <WhyChooseUs />
      <FounderSection />
      <RepairServices />
      <Reviews />
      <Newsletter />
    </PageTransition>
  );
}
