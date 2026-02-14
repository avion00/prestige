import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import QuickLinksSection from '@/components/home/QuickLinksSection';
import AboutPreview from '@/components/home/AboutPreview';
import ProgramsSection from '@/components/home/ProgramsSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import AchievementsSection from '@/components/home/AchievementsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import GalleryPreview from '@/components/home/GalleryPreview';
import NewsEventsSection from '@/components/home/NewsEventsSection';
import VideoSection from '@/components/home/VideoSection';
import CTASection from '@/components/home/CTASection';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <QuickLinksSection />
      <AboutPreview />
      <ProgramsSection />
      <FeaturesSection />
      <AchievementsSection />
      <TestimonialsSection />
      <GalleryPreview />
      <NewsEventsSection />
      <VideoSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
