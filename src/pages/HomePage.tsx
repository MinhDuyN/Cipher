import { CaseCataloguePreviewSection } from '@/features/home/CaseCataloguePreviewSection';
import { FeaturedCaseSection } from '@/features/home/FeaturedCaseSection';
import { HeroSection } from '@/features/home/HeroSection';
import { HowToPlaySection } from '@/features/home/HowToPlaySection';
import { useAsyncQuery } from '@/hooks/useAsyncQuery';
import { caseRepository } from '@/services/caseRepository';

export function HomePage() {
  const { state, retry } = useAsyncQuery(
    async (signal) => {
      const [featuredCase, cases, howToPlaySteps] = await Promise.all([
        caseRepository.getFeaturedCase({ signal }),
        caseRepository.listCases('all', { signal }),
        caseRepository.getHowToPlaySteps({ signal }),
      ]);
      return { featuredCase, cases, howToPlaySteps };
    },
    [],
    {
      errorMessage: 'Không thể tải danh mục hồ sơ lúc này. Vui lòng thử lại.',
    },
  );

  return (
    <>
      <HeroSection />

      {state.status === 'loading' && (
        <section
          className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8"
          aria-live="polite"
        >
          <p className="font-mono text-xs tracking-[0.18em] text-ink-muted uppercase">
            Đang tải hồ sơ vụ án...
          </p>
        </section>
      )}

      {state.status === 'error' && (
        <section
          className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6"
          role="alert"
        >
          <p className="text-sm text-ink-secondary">{state.error.userMessage}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-5 inline-flex items-center rounded border border-brass/70 bg-charcoal px-4 py-2 text-xs font-semibold text-brass-soft transition-colors hover:border-brass hover:bg-slate-panel"
          >
            Thử lại
          </button>
        </section>
      )}

      {state.status === 'success' && (
        <>
          {state.data.featuredCase && (
            <FeaturedCaseSection featuredCase={state.data.featuredCase} />
          )}
          <CaseCataloguePreviewSection cases={state.data.cases} />
          <HowToPlaySection steps={state.data.howToPlaySteps} />
        </>
      )}
    </>
  );
}
