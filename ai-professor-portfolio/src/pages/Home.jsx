import React from 'react'
import HeroSection from '../components/sections/HeroSection'
import AboutSection from '../components/sections/AboutSection'
import SkillsSection from '../components/sections/SkillsSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import PublicationsSection from '../components/sections/PublicationsSection'
import TeachingSection from '../components/sections/TeachingSection'
import AchievementsSection from '../components/sections/AchievementsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import ContactSection from '../components/sections/ContactSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <PublicationsSection />
      <TeachingSection />
      <AchievementsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
