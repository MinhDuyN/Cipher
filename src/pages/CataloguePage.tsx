import { useMemo, useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CaseCard } from '@/features/catalogue/CaseCard';
import {
  CaseFilterBar,
  type CaseFilterValue,
} from '@/features/catalogue/CaseFilterBar';
import { caseRepository } from '@/services/caseRepository';

export function CataloguePage() {
  const [filter, setFilter] = useState<CaseFilterValue>('all');

  const allCases = useMemo(() => caseRepository.listCases('all'), []);
  const filteredCases = useMemo(() => caseRepository.listCases(filter), [filter]);

  const counts = useMemo(
    () => ({
      all: allCases.length,
      preview: allCases.filter((item) => item.status === 'preview').length,
      coming_soon: allCases.filter((item) => item.status === 'coming_soon').length,
    }),
    [allCases],
  );

  return (
    <div className="bg-obsidian py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="ARCHIVE"
            eyebrow="Case Catalogue"
            title="Danh mục hồ sơ vụ án Cipher"
            description="Khám phá các vụ án hiện có và lộ trình hồ sơ sắp phát hành. Mỗi vụ án vận hành độc lập trên cùng một nền tảng điều tra."
          />
          <CaseFilterBar
            activeFilter={filter}
            onChange={setFilter}
            counts={counts}
          />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {filteredCases.map((caseItem) => (
            <CaseCard key={caseItem.id} caseItem={caseItem} />
          ))}
        </div>
      </div>
    </div>
  );
}
