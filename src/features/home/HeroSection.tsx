import { ArrowRight, FolderSearch, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-obsidian archival-grid">
      {/* Quiet top radial atmospheric wash — restrained, dark-neutral */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-brass/[0.06] via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-charcoal/90 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-brass-soft uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
            Community Detective Investigation Platform
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
            Mở hồ sơ. Đối chiếu chứng cứ.
            <span className="block text-ink-secondary">Tìm ra sự thật không lời dẫn.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Cipher là nền tảng web game trinh thám dành cho cộng đồng. Mỗi vụ án là một tập hồ sơ
            độc lập, nơi bạn tự đọc tài liệu, phân tích chi tiết bất nhất và chỉ mở khóa lớp thông
            tin tiếp theo khi lập luận đủ cơ sở.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/cases/case-001"
              className="inline-flex items-center justify-center gap-2 rounded border border-brass bg-brass px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-brass-soft"
            >
              Khám phá CASE_001
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/cases"
              className="inline-flex items-center justify-center gap-2 rounded border border-hairline-strong bg-charcoal px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-brass/50 hover:bg-slate-panel"
            >
              <FolderSearch className="h-4 w-4 text-brass" aria-hidden="true" />
              Xem danh mục vụ án
            </Link>
          </div>
        </div>

        {/* Platform principles strip */}
        <div className="mt-14 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-3">
          <div>
            <p className="font-mono text-xs tracking-[0.15em] text-brass uppercase">
              01 · Suy luận có chứng cứ
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Mọi câu trả lời đều bắt nguồn từ biên bản, lời khai và chi tiết thực tế trong hồ sơ.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.15em] text-brass uppercase">
              02 · Mở khóa theo tiến độ
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Chứng cứ vòng sau được bảo vệ tách biệt và chỉ mở khi bạn vượt qua nhiệm vụ hiện tại.
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 font-mono text-xs tracking-[0.15em] text-brass uppercase">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              03 · Một nền tảng, nhiều vụ án
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Khởi đầu với CASE_001 và mở rộng dần thành thư viện 5–10 vụ án trinh thám độc lập.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
