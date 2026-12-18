'use client';

import { useState } from 'react';

/**
 * The game workspace is kept as a self-contained document so that the same
 * offline-first application can be opened directly or served by Next.js.
 * The surrounding shell is a real App Router page and owns metadata,
 * navigation/accessibility landmarks, and the responsive viewport.
 */
export function WorkspaceFrame() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="workspace-shell" aria-busy={!loaded}>
      {!loaded && (
        <div className="workspace-loading" role="status" aria-live="polite">
          <span className="loading-mark" aria-hidden="true">✦</span>
          <span className="loading-title">DungeonKeeper</span>
          <span className="loading-copy">Открываем мастерскую…</span>
        </div>
      )}
      <iframe
        className="workspace-frame"
        title="DungeonKeeper — мастерская приключений"
        src="/dungeonkeeper.html"
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="clipboard-read; clipboard-write"
        onLoad={() => setLoaded(true)}
      />
      <noscript>
        <p className="workspace-fallback">
          Для работы DungeonKeeper включите JavaScript или откройте{' '}
          <a href="/dungeonkeeper.html">автономную версию</a>.
        </p>
      </noscript>
    </div>
  );
}
