import { EditionBadge } from '@/components/EditionBadge';
import { NoScriptNote } from '@/components/NoScriptNote';
import { SkipLink } from '@/components/SkipLink';
import { WorkspaceFrame } from '@/components/WorkspaceFrame';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dungeon-950 font-interface text-dungeon-ink">
      <SkipLink />
      <EditionBadge />
      <h1 className="sr-only">DungeonKeeper — настольный компаньон D&amp;D 5e</h1>
      <section id="workspace" aria-label="Рабочее пространство DungeonKeeper" className="min-h-screen">
        <WorkspaceFrame />
      </section>
      <NoScriptNote />
    </main>
  );
}
