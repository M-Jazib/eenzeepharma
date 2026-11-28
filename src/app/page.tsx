import React from 'react';
import HeroSection from '@/components/HeroSection';
import CeoMessage from '@/components/CeoMessage';
import MissionVisionValues from '@/components/MissionVisionValues';
import ServicesSection from '@/components/ServicesSection';
import ManufacturingQuality from '@/components/ManufacturingQuality';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. CEO Message */}
      <CeoMessage />

      {/* 3. Mission, Vision & Core Values */}
      <MissionVisionValues />

      {/* 4. Our Services & Capabilities */}
      <ServicesSection />

      {/* 5. Manufacturing & Quality Excellence */}
      <ManufacturingQuality />
    </>
  );
}
