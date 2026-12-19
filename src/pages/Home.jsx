import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { AchievementSection } from "../components/AchievementSection";
import { WorksSection } from "../components/WorksSection";
import { GradeSection } from "../components/GradeSection";
import { PlanSection } from "../components/PlanSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <WorksSection />
        <AchievementSection />
        <GradeSection />
        <PlanSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
