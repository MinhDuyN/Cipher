import { HOW_TO_PLAY_STEPS } from '@/data/howToPlay';
import { CaseCataloguePreviewSection } from '@/features/home/CaseCataloguePreviewSection';
import { FeaturedCaseSection } from '@/features/home/FeaturedCaseSection';
import { HeroSection } from '@/features/home/HeroSection';
import { HowToPlaySection } from '@/features/home/HowToPlaySection';
import { caseRepository } from '@/services/caseRepository';

export function HomePage() {
  const featuredCase = caseRepository.getFeaturedCase();
  const cases = caseRepository.listCases('all');

  return (
    <>
      <HeroSection />
      {featuredCase && <FeaturedCaseSection featuredCase={featuredCase} />}
      <CaseCataloguePreviewSection cases={cases} />
      <HowToPlaySection steps={HOW_TO_PLAY_STEPS} />
    </>
  );
}
