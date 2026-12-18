import { EditionBadge } from '@/components/EditionBadge';
import { NoScriptNote } from '@/components/NoScriptNote';
import { SkipLink } from '@/components/SkipLink';
import { WorkspaceFrame } from '@/components/WorkspaceFrame';

export default function HomePage() {
  return (
    <main className="site-shell">
      <SkipLink />
      <EditionBadge />
      <h1 className="sr-only">DungeonKeeper — настольный компаньон D&amp;D 5e</h1>
      <section id="workspace" aria-label="Рабочее пространство DungeonKeeper">
        <WorkspaceFrame />
      </section>
      <NoScriptNote />
    </main>
  );
}
