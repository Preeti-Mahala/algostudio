import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CallToActionSection } from '@/components/home/CallToActionSection';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CallToActionSection />
    </div>
  );
};
