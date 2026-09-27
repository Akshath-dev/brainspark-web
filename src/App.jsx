import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsBrainSpark from './components/WhatIsBrainSpark';
import ProgramsShowcase from './components/ProgramsShowcase';
import AgeStages from './components/AgeStages';
import HowItWorksJourney from './components/HowItWorksJourney';
import RealExperienceAchievements from './components/RealExperienceAchievements';
import FounderSpotlight from './components/FounderSpotlight';
import UpcomingEventsCTA from './components/UpcomingEventsCTA';
import FooterSection from './components/FooterSection';
import TrialBookingModal from './components/TrialBookingModal';
import ParentPortalModal from './components/ParentPortalModal';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [parentPortalOpen, setParentPortalOpen] = useState(false);
  const [selectedTrackForTrial, setSelectedTrackForTrial] = useState('');

  const handleOpenTrial = (trackName = '') => {
    setSelectedTrackForTrial(trackName);
    setTrialModalOpen(true);
  };

  const handleCloseTrial = () => {
    setTrialModalOpen(false);
    setSelectedTrackForTrial('');
  };

  return (
    <div className="min-h-screen bg-[#080C16] text-slate-100 selection:bg-gold-400 selection:text-slate-950 font-sans">
      
      {/* Top Header Navigation (Image 1) */}
      <Navbar
        onOpenTrialModal={() => handleOpenTrial()}
        onOpenParentPortal={() => setParentPortalOpen(true)}
      />

      {/* 1. Hero Section (Image 1) */}
      <Hero
        onOpenTrialModal={() => handleOpenTrial()}
      />

      {/* 2. What is BrainSpark? - More Than Just Brain Games (Image 1) */}
      <WhatIsBrainSpark
        onOpenTrialModal={() => handleOpenTrial()}
      />

      {/* 3. Explore Our Programs - Discover. Practice. Improve. (Image 1) */}
      <ProgramsShowcase
        onOpenTrialModal={(name) => handleOpenTrial(name)}
      />

      {/* 4. Choose Your Child's Journey - Programs for Every Stage (Image 1) */}
      <AgeStages
        onOpenTrialModal={(name) => handleOpenTrial(name)}
      />

      {/* 5. How It Works - A Simple 5-Step Journey (Image 1) */}
      <HowItWorksJourney
        onOpenTrialModal={() => handleOpenTrial()}
        onOpenParentPortal={() => setParentPortalOpen(true)}
      />

      {/* 6. Real Student Experience & Achievements & Testimonials (Image 1) */}
      <RealExperienceAchievements
        onOpenTrialModal={() => handleOpenTrial()}
        onOpenParentPortal={() => setParentPortalOpen(true)}
      />

      {/* 7. Founder Spotlight - Tejas P */}
      <FounderSpotlight />

      {/* 8. Upcoming Events & Final Spark CTA (Image 1) */}
      <UpcomingEventsCTA
        onOpenTrialModal={(name) => handleOpenTrial(name)}
      />

      {/* 9. Full Footer (Image 1) */}
      <FooterSection
        onOpenTrialModal={() => handleOpenTrial()}
        onOpenParentPortal={() => setParentPortalOpen(true)}
      />

      {/* Interactive Free Trial Booking Modal with WhatsApp */}
      <TrialBookingModal
        isOpen={trialModalOpen}
        onClose={handleCloseTrial}
        preselectedTrack={selectedTrackForTrial}
      />

      {/* Interactive Parent Portal Demo Modal (6-Axis Cognitive Radar, Profiles, Badges) */}
      <ParentPortalModal
        isOpen={parentPortalOpen}
        onClose={() => setParentPortalOpen(false)}
        onOpenTrialModal={() => {
          setParentPortalOpen(false);
          handleOpenTrial();
        }}
      />

    </div>
  );
}
