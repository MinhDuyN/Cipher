import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-charcoal/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-brass/40 bg-obsidian font-mono text-[11px] font-semibold text-brass">
                C/
              </span>
              <span className="font-mono text-sm font-semibold tracking-[0.22em] text-ink-primary">
                CIPHER
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-secondary">
              Nền tảng web game trinh thám điều tra hồ sơ dành cho cộng đồng — tập trung vào suy
              luận dựa trên chứng cứ và trải nghiệm tài liệu chân thực.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
              Điều hướng
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="text-ink-secondary transition-colors hover:text-ink-primary">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  to="/cases"
                  className="text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  Danh mục vụ án
                </Link>
              </li>
              <li>
                <Link
                  to="/cases/case-001"
                  className="text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  CASE_001 — Người Được Mở Cửa
                </Link>
              </li>
              <li>
                <Link
                  to="/#how-to-play"
                  className="text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  Quy trình điều tra
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
              Trạng thái nền tảng
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Phiên bản nền tảng giao diện (Build 01). Toàn bộ nội dung trên website hiện chỉ hiển
              thị thông tin công khai không chứa spoiler.
            </p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              CASE_001 Canon · v2.2 Final Production Lock
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cipher Investigation Platform.</p>
          <p className="font-mono">Community Detective Archive · Local Foundation</p>
        </div>
      </div>
    </footer>
  );
}
