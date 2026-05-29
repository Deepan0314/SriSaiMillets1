import React from 'react';
import { Hero } from '../components/home/Hero';
import { CategoriesCarousel } from '../components/home/CategoriesCarousel';
import { BestSellers } from '../components/home/BestSellers';
import { HealthBenefits } from '../components/home/HealthBenefits';
import { Testimonials } from '../components/home/Testimonials';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { Newsletter } from '../components/home/Newsletter';
export function Home() {
  return (
    <div className="w-full">
      <Hero />
      <CategoriesCarousel />
      <BestSellers />
      <HealthBenefits />
      <Testimonials />
      <ProcessTimeline />
      <Newsletter />
    </div>);

}