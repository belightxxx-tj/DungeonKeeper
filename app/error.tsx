'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#10130f] px-6 py-24 text-center text-[#eee8d9]">
      <p className="mb-3 text-sm uppercase tracking-[.25em] text-[#b99a62]">DungeonKeeper</p>
      <h1 className="font-serif text-4xl">Что-то пошло не так</h1>
      <p className="mx-auto mt-4 max-w-md text-[#a4aa9a]">Рабочая область столкнулась с неожиданной ошибкой.</p>
      <button className="mt-8 rounded-lg border border-[#b99a62] px-5 py-3 text-[#e3cc98] hover:bg-[#242b20]" onClick={() => reset()}>Попробовать снова</button>
    </main>
  );
}
