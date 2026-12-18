'use client';

import { useState } from 'react';

/**
 * The offline-first game remains a self-contained document. React owns the
 * application shell controls, loading state and iframe lifecycle.
 */
export function WorkspaceFrame() {
  const [loaded, setLoaded] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [frameVersion, setFrameVersion] = useState(0);

  function reloadWorkspace() {
    setLoaded(false);
    setFrameVersion((version) => version + 1);
  }

  return (
    <div className="workspace-shell relative flex min-h-screen flex-col bg-dungeon-950 text-dungeon-ink">
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-dungeon-800 bg-dungeon-900 px-3 py-2 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="text-lg text-dungeon-parchment">✦</span>
          <span className="font-display text-xs tracking-[0.18em] text-dungeon-parchment sm:text-sm">DUNGEONKEEPER</span>
          <span className="hidden text-[10px] text-stone-400 md:inline">МАСТЕРСКАЯ D&amp;D 5E · 2014</span>
        </div>
        <nav aria-label="Настройки рабочего пространства" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={highContrast}
            onClick={() => setHighContrast((value) => !value)}
            className="rounded border border-dungeon-gold/50 px-2.5 py-1.5 text-xs text-dungeon-parchment transition hover:bg-dungeon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dungeon-parchment"
          >
            {highContrast ? 'Обычный контраст' : 'Высокий контраст'}
          </button>
          <button
            type="button"
            aria-expanded={helpOpen}
            aria-controls="workspace-help"
            onClick={() => setHelpOpen((value) => !value)}
            className="rounded border border-dungeon-800 px-2.5 py-1.5 text-xs text-stone-200 transition hover:bg-dungeon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dungeon-parchment"
          >
            {helpOpen ? 'Скрыть справку' : 'Справка'}
          </button>
          <button
            type="button"
            onClick={reloadWorkspace}
            className="rounded border border-dungeon-800 px-2.5 py-1.5 text-xs text-stone-200 transition hover:bg-dungeon-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dungeon-parchment"
          >
            Перезагрузить
          </button>
        </nav>
      </header>

      {helpOpen && (
        <aside id="workspace-help" className="border-b border-dungeon-800 bg-dungeon-900 px-4 py-3 text-xs leading-5 text-stone-300 sm:px-6" role="region" aria-label="Краткая справка">
          Выбирай разделы в боковой панели: заклинания, бестиарий, персонажи, хроники и инструменты мастера. Данные хранятся в этом браузере. Для переноса используй экспорт резервной копии в разделе «Данные и настройки».
        </aside>
      )}

      {!loaded && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-12 z-10 flex flex-col items-center justify-center gap-2 bg-dungeon-950 text-dungeon-ink" role="status" aria-live="polite">
          <span className="text-3xl text-dungeon-parchment" aria-hidden="true">✦</span>
          <span className="font-display text-lg tracking-[0.16em]">DungeonKeeper</span>
          <span className="text-xs text-stone-400">Открываем мастерскую…</span>
        </div>
      )}

      <iframe
        key={frameVersion}
        className={`workspace-frame min-h-[560px] w-full flex-1 border-0 bg-dungeon-950 ${highContrast ? 'contrast-125' : ''}`}
        title="DungeonKeeper — мастерская приключений"
        src="/dungeonkeeper.html"
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="clipboard-read; clipboard-write"
        onLoad={() => setLoaded(true)}
      />
      <noscript>
        <p className="workspace-fallback" role="alert">
          Для работы DungeonKeeper включите JavaScript или откройте{' '}
          <a href="/dungeonkeeper.html">автономную версию</a>.
        </p>
      </noscript>
    </div>
  );
}
