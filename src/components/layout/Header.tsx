import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Danh mục vụ án', to: '/cases' },
  { label: 'CASE_001', to: '/cases/case-001' },
  { label: 'Cách chơi', to: '/#how-to-play' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Cipher — Trang chủ"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-brass/40 bg-charcoal font-mono text-xs font-semibold tracking-wider text-brass transition-colors group-hover:border-brass">
            C/
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-[0.22em] text-ink-primary">
              CIPHER
            </span>
            <span className="hidden text-[10px] tracking-[0.14em] text-ink-muted uppercase sm:block">
              Investigation Archive
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) =>
            item.to.includes('#') ? (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'text-sm font-medium transition-colors',
                    isActive
                      ? 'text-brass-soft'
                      : 'text-ink-secondary hover:text-ink-primary',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="rounded border border-hairline bg-charcoal px-2.5 py-1 font-mono text-[11px] tracking-wider text-ink-muted">
            BUILD 01 · PREVIEW
          </span>
          <Link
            to="/cases/case-001"
            className="rounded border border-brass/60 bg-brass/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-brass-soft transition-colors hover:bg-brass/20"
          >
            Xem CASE_001
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded border border-hairline bg-charcoal p-2 text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Mở menu điều hướng"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-hairline bg-charcoal md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Điều hướng di động"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-slate-panel hover:text-ink-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-hairline pt-3">
              <Link
                to="/cases/case-001"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded border border-brass/60 bg-brass/10 px-3.5 py-2.5 text-center text-sm font-medium text-brass-soft transition-colors hover:bg-brass/20"
              >
                Mở hồ sơ CASE_001
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
