import { ArrowLeft, FileWarning } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CaseBriefSection } from '@/features/case-detail/CaseBriefSection';
import { CaseDetailHero } from '@/features/case-detail/CaseDetailHero';
import { InvestigationStartPanel } from '@/features/case-detail/InvestigationStartPanel';
import { PublicCharactersSection } from '@/features/case-detail/PublicCharactersSection';
import { caseRepository } from '@/services/caseRepository';

export function CaseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const caseDetail = slug ? caseRepository.getCaseBySlug(slug) : undefined;

  if (!caseDetail) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-charcoal text-brass">
          <FileWarning className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-2xl font-semibold text-ink-primary sm:text-3xl">
          Không tìm thấy hồ sơ vụ án
        </h1>
        <p className="mt-3 text-sm text-ink-secondary">
          Mã hồ sơ bạn yêu cầu không tồn tại trong danh mục công khai hoặc chưa được phát hành.
        </p>
        <Link
          to="/cases"
          className="mt-8 inline-flex items-center gap-2 rounded border border-brass bg-brass px-5 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Về danh mục vụ án
        </Link>
      </section>
    );
  }

  return (
    <div className="bg-obsidian">
      <CaseDetailHero caseDetail={caseDetail} />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <CaseBriefSection caseDetail={caseDetail} />
            <PublicCharactersSection characters={caseDetail.publicCharacters} />
          </div>

          <div className="lg:col-span-4">
            <InvestigationStartPanel caseDetail={caseDetail} />
          </div>
        </div>
      </div>
    </div>
  );
}
