import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import MentorshipSection from "@/components/MentorshipSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";

export default function Portfolio() {
  return (
    <div className="bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <MentorshipSection />
      <EducationSection />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              © 2024 Anjali Pujala. Designed and developed with <span className="text-primary">❤️</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
