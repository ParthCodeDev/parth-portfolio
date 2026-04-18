import { AchievementStrip } from "../components/AchievementStrip";
import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { MediaSection } from "../components/MediaSection";
import { SkillsSection } from "../components/SkillsSection";
import { TimelineSection } from "../components/TimelineSection";

export function HomePage({ data }) {
  return (
    <>
      <HeroSection
        site={data.site}
        achievements={data.achievements}
        principles={data.principles}
      />
      <AchievementStrip achievements={data.achievements} />
      <CaseStudiesSection caseStudies={data.featuredCaseStudies} compact />
      <TimelineSection timeline={data.timeline} compact />
      <SkillsSection skills={data.skills} />
      <MediaSection items={data.mediaGallery} />
      <ContactSection site={data.site} contact={data.contact} />
    </>
  );
}
