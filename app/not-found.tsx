import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#10130f] px-6 py-24 text-center text-[#eee8d9]">
      <p className="mb-3 text-sm uppercase tracking-[.25em] text-[#b99a62]">DungeonKeeper</p>
      <h1 className="font-serif text-4xl">Страница не найдена</h1>
      <p className="mx-auto mt-4 max-w-md text-[#a4aa9a]">Похоже, этой страницы нет в нашем гримуаре.</p>
      <Link className="mt-8 inline-block rounded-lg border border-[#b99a62] px-5 py-3 text-[#e3cc98] hover:bg-[#242b20]" href="/">Вернуться в мастерскую</Link>
    </main>
  );
}
