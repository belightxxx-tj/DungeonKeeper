# Публикация DungeonKeeper через Next.js и Vercel

## Требования

- Node.js 22.x (минимум 20.9)
- npm 10+
- GitHub-репозиторий
- Аккаунт Vercel

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Проверка перед публикацией

```bash
npm run verify
npm run typecheck
npm run build
```

При успешной сборке Next.js создаёт каталог `out/`. Если команда `npm run build` завершилась ошибкой, не публикуйте проект до её исправления.

## GitHub + Vercel

1. Создайте репозиторий GitHub и загрузите в него содержимое этой папки (не сам ZIP-файл).
2. В Vercel выберите **Add New → Project** и импортируйте репозиторий.
3. Framework Preset: **Next.js**.
4. Build Command: `npm run build`.
5. Output Directory: `out`.
6. Node.js: **22.x**.
7. Запустите Deploy.
8. После публикации проверьте `/` и `/dungeonkeeper.html`.

## Важное про хранение данных

Приложение не использует секретные ключи или внешние API. Персонажи, кампании и пользовательские настройки хранятся в `localStorage` браузера. Они не синхронизируются между устройствами и браузерами. Используйте экспорт JSON в разделе «Настройки» для резервного копирования.
