import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DungeonKeeper — мастерская приключений',
  description: 'Настольный компаньон для D&D 5e, редакция 2014 года.',
  applicationName: 'DungeonKeeper',
  keywords: ['D&D 5e', 'Dungeons and Dragons', 'бестиарий', 'заклинания', 'лист персонажа'],
};

export const viewport: Viewport = {
  themeColor: '#10130f',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
