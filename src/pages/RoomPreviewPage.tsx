import { useMemo, useState } from 'react';
import {
  INITIAL_PREVIEW_CONNECTIONS,
  INITIAL_PREVIEW_EVIDENCE,
  INITIAL_PREVIEW_MISSIONS,
} from '@/data/roomPreviewMock';
import { BasicOperationsPanel } from '@/features/room-preview/BasicOperationsPanel';
import { CommandBar } from '@/features/room-preview/CommandBar';
import { ConnectionEditorModal } from '@/features/room-preview/ConnectionEditorModal';
import { DocumentViewerModal } from '@/features/room-preview/DocumentViewerModal';
import { EvidenceBoard } from '@/features/room-preview/EvidenceBoard';
import { EvidenceLibraryPanel } from '@/features/room-preview/EvidenceLibraryPanel';
import { FullscreenOnboardingBanner } from '@/features/room-preview/FullscreenOnboardingBanner';
import { MissionPanel } from '@/features/room-preview/MissionPanel';
import { SubmitInvestigationModal } from '@/features/room-preview/SubmitInvestigationModal';
import type {
  ActiveRoomPanel,
  EvidenceConnection,
  PreviewEvidenceItem,
  RoomSettings,
} from '@/types/roomPreview';

const FULLSCREEN_DISMISSED_KEY = 'cipher_room_preview_fullscreen_dismissed_v1';

function readInitialFullscreenBanner(): boolean {
  try {
    return window.localStorage.getItem(FULLSCREEN_DISMISSED_KEY) !== '1';
  } catch {
    return true;
  }
}

export function RoomPreviewPage() {
  const [evidenceItems, setEvidenceItems] = useState<PreviewEvidenceItem[]>(() =>
    INITIAL_PREVIEW_EVIDENCE.map((item) => ({
      ...item,
      boardPosition: { ...item.boardPosition },
    })),
  );
  const [connections, setConnections] = useState<EvidenceConnection[]>(
    INITIAL_PREVIEW_CONNECTIONS,
  );
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string | null>('prev-01');
  const [activePanel, setActivePanel] = useState<ActiveRoomPanel>(null);
  const [viewerEvidenceId, setViewerEvidenceId] = useState<string | null>(null);
  const [editingConnectionId, setEditingConnectionId] = useState<string | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetViewSignal, setResetViewSignal] = useState(0);
  const [showFullscreenGuide, setShowFullscreenGuide] = useState<boolean>(
    readInitialFullscreenBanner,
  );
  const [settings, setSettings] = useState<RoomSettings>({
    showGrid: true,
    showConnections: true,
    showPinRotation: true,
  });

  const pinnedItems = useMemo(
    () => evidenceItems.filter((item) => item.status === 'PINNED'),
    [evidenceItems],
  );

  const unlockedEvidence = useMemo(
    () => evidenceItems.filter((item) => item.status !== 'LOCKED'),
    [evidenceItems],
  );

  const newEvidenceCount = useMemo(
    () => evidenceItems.filter((item) => item.status === 'NEW').length,
    [evidenceItems],
  );

  const completedMissionsCount = useMemo(
    () => INITIAL_PREVIEW_MISSIONS.filter((m) => m.status === 'completed').length,
    [],
  );

  const viewerItem = useMemo(
    () => evidenceItems.find((item) => item.id === viewerEvidenceId) ?? null,
    [evidenceItems, viewerEvidenceId],
  );

  const editingConnection = useMemo(
    () => connections.find((c) => c.id === editingConnectionId) ?? null,
    [connections, editingConnectionId],
  );

  const handleDismissFullscreenGuide = () => {
    setShowFullscreenGuide(false);
    try {
      window.localStorage.setItem(FULLSCREEN_DISMISSED_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
  };

  const handleTogglePanel = (panel: Exclude<ActiveRoomPanel, null>) => {
    setSettingsOpen(false);
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  const handleMoveEvidence = (id: string, x: number, y: number) => {
    setEvidenceItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, boardPosition: { ...item.boardPosition, x, y } }
          : item,
      ),
    );
  };

  const handleOpenViewer = (id: string) => {
    setEvidenceItems((prev) =>
      prev.map((item) =>
        item.id === id && item.status === 'NEW'
          ? { ...item, status: 'VIEWED' }
          : item,
      ),
    );
    setSelectedEvidenceId(id);
    setViewerEvidenceId(id);
  };

  const handleTogglePin = (id: string) => {
    setEvidenceItems((prev) =>
      prev.map((item) => {
        if (item.id !== id || item.status === 'LOCKED') return item;
        const nextStatus = item.status === 'PINNED' ? 'VIEWED' : 'PINNED';
        return { ...item, status: nextStatus };
      }),
    );
  };

  const handleUnpin = (id: string) => {
    setEvidenceItems((prev) =>
      prev.map((item) =>
        item.id === id && item.status === 'PINNED'
          ? { ...item, status: 'VIEWED' }
          : item,
      ),
    );
    if (selectedEvidenceId === id) {
      setSelectedEvidenceId(null);
    }
  };

  const handleAddConnection = (
    fromId: string,
    toId: string,
  ): 'created' | 'duplicate' | 'self' => {
    if (fromId === toId) return 'self';

    const exists = connections.some(
      (c) =>
        (c.fromId === fromId && c.toId === toId) ||
        (c.fromId === toId && c.toId === fromId),
    );
    if (exists) return 'duplicate';

    const fromCode = evidenceItems.find((i) => i.id === fromId)?.code ?? 'EV';
    const toCode = evidenceItems.find((i) => i.id === toId)?.code ?? 'EV';

    setConnections((prev) => [
      ...prev,
      {
        id: `conn-${Date.now()}`,
        fromId,
        toId,
        label: `Liên kết · ${fromCode} ↔ ${toCode}`,
      },
    ]);
    return 'created';
  };

  const handleSaveConnectionLabel = (connectionId: string, label: string) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === connectionId ? { ...c, label } : c)),
    );
  };

  const handleDeleteConnection = (connectionId: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== connectionId));
  };

  const handleResetBoard = () => {
    setEvidenceItems(
      INITIAL_PREVIEW_EVIDENCE.map((item) => ({
        ...item,
        boardPosition: { ...item.boardPosition },
      })),
    );
    setConnections(INITIAL_PREVIEW_CONNECTIONS);
    setSelectedEvidenceId('prev-01');
    setResetViewSignal((prev) => prev + 1);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-obsidian text-ink-primary">
      <CommandBar
        completedMissionsCount={completedMissionsCount}
        totalMissionsCount={INITIAL_PREVIEW_MISSIONS.length}
        newEvidenceCount={newEvidenceCount}
        activePanel={activePanel}
        settingsOpen={settingsOpen}
        settings={settings}
        onTogglePanel={handleTogglePanel}
        onToggleSettings={() => setSettingsOpen((prev) => !prev)}
        onSettingsChange={setSettings}
        onResetView={() => setResetViewSignal((prev) => prev + 1)}
        onResetBoard={handleResetBoard}
        onReopenFullscreenGuide={() => setShowFullscreenGuide(true)}
        onOpenSubmit={() => {
          setSettingsOpen(false);
          setSubmitModalOpen(true);
        }}
      />

      <main className="relative flex flex-1 overflow-hidden">
        <EvidenceBoard
          pinnedItems={pinnedItems}
          connections={connections}
          selectedEvidenceId={selectedEvidenceId}
          settings={settings}
          resetViewSignal={resetViewSignal}
          onSelectEvidence={setSelectedEvidenceId}
          onMoveEvidence={handleMoveEvidence}
          onOpenViewer={handleOpenViewer}
          onUnpinEvidence={handleUnpin}
          onAddConnection={handleAddConnection}
          onEditConnection={setEditingConnectionId}
        />

        {activePanel === 'mission' && (
          <MissionPanel
            missions={INITIAL_PREVIEW_MISSIONS}
            onClose={() => setActivePanel(null)}
          />
        )}

        {activePanel === 'library' && (
          <EvidenceLibraryPanel
            evidenceItems={evidenceItems}
            onOpenViewer={handleOpenViewer}
            onTogglePin={handleTogglePin}
            onClose={() => setActivePanel(null)}
          />
        )}

        {activePanel === 'operations' && (
          <BasicOperationsPanel onClose={() => setActivePanel(null)} />
        )}
      </main>

      {showFullscreenGuide && (
        <FullscreenOnboardingBanner onDismiss={handleDismissFullscreenGuide} />
      )}

      {viewerItem && (
        <DocumentViewerModal
          item={viewerItem}
          onTogglePin={handleTogglePin}
          onClose={() => setViewerEvidenceId(null)}
        />
      )}

      {editingConnection && (
        <ConnectionEditorModal
          connection={editingConnection}
          fromCode={
            evidenceItems.find((i) => i.id === editingConnection.fromId)?.code ?? ''
          }
          toCode={
            evidenceItems.find((i) => i.id === editingConnection.toId)?.code ?? ''
          }
          onSaveLabel={handleSaveConnectionLabel}
          onDelete={handleDeleteConnection}
          onClose={() => setEditingConnectionId(null)}
        />
      )}

      {submitModalOpen && (
        <SubmitInvestigationModal
          unlockedEvidence={unlockedEvidence}
          onClose={() => setSubmitModalOpen(false)}
        />
      )}
    </div>
  );
}
