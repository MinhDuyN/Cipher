import { useState } from 'react';
import { Compass, Info, Play, UserCheck, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CaseDetail } from '@/types/case';

interface InvestigationStartPanelProps {
  caseDetail: CaseDetail;
}

export function InvestigationStartPanel({ caseDetail }: InvestigationStartPanelProps) {
  const [showDevelopmentNotice, setShowDevelopmentNotice] = useState(false);
  const canInspectStart =
    caseDetail.status === 'available' || caseDetail.status === 'preview';

  return (
    <aside className="rounded-lg border border-hairline bg-charcoal p-6 lg:sticky lg:top-24">
      <p className="font-mono text-xs tracking-[0.18em] text-brass uppercase">
        Bắt đầu điều tra
      </p>
      <h2 className="mt-2 font-serif text-xl font-semibold text-ink-primary">
        Sẵn sàng mở hồ sơ?
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
        {caseDetail.playModesNotice.supportedNow}
      </p>

      <div className="mt-5 space-y-3">
        <button
          type="button"
          disabled={!canInspectStart}
          onClick={() => setShowDevelopmentNotice(true)}
          className={[
            'inline-flex w-full items-center justify-center gap-2 rounded border px-4 py-3 text-sm font-semibold transition-colors',
            canInspectStart
              ? 'border-brass bg-brass text-obsidian hover:bg-brass-soft'
              : 'cursor-not-allowed border-hairline bg-obsidian text-ink-muted',
          ].join(' ')}
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Bắt đầu điều tra
        </button>

        {caseDetail.status === 'preview' && (
          <Link
            to="/room-preview"
            className="inline-flex w-full items-center justify-center gap-2 rounded border border-brass/55 bg-obsidian px-4 py-2.5 text-sm font-medium text-brass-soft transition-colors hover:border-brass hover:bg-slate-panel"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Mở phòng điều tra (Xem trước)
          </Link>
        )}

        {showDevelopmentNotice && (
          <div
            role="status"
            className="rounded border border-brass/35 bg-obsidian p-4 text-xs leading-relaxed text-ink-secondary"
          >
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
              <div>
                <p className="font-medium text-ink-primary">
                  Gameplay điều tra đang được phát triển
                </p>
                <p className="mt-1">
                  Hồ sơ {caseDetail.code} hiện đang ở trạng thái Xem trước. Chức năng mở
                  phiên điều tra, xem chứng cứ và xác thực nhiệm vụ đang được phát triển và sẽ sớm
                  ra mắt.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3 border-t border-hairline pt-5">
        <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
          Chế độ chơi dự kiến (Guest / Account)
        </p>

        <div className="rounded border border-hairline bg-obsidian/70 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary">
              <UserRound className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              Chơi đơn (Khách)
            </span>
            <span className="font-mono text-[10px] text-ink-muted uppercase">ĐÃ LÊN KẾ HOẠCH</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            {caseDetail.playModesNotice.guestNote}
          </p>
        </div>

        <div className="rounded border border-hairline bg-obsidian/70 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary">
              <UserCheck className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              Chơi đơn (Tài khoản)
            </span>
            <span className="font-mono text-[10px] text-ink-muted uppercase">ĐÃ LÊN KẾ HOẠCH</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            {caseDetail.playModesNotice.accountNote}
          </p>
        </div>
      </div>
    </aside>
  );
}
