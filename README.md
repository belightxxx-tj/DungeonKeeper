# DungeonKeeper

**Персональный настольный компаньон для D&D 5e (правила 2014 года).**

DungeonKeeper объединяет справочники, лист персонажа и инструменты мастера в одном интерфейсе. Приложение ориентировано на русскоязычную игру и работает без внешних API. Данные пользователя сохраняются локально в браузере.

- **Рабочий сайт:** https://dungeon-keeper-belightxxx-5034.vercel.app
- **Репозиторий:** https://github.com/belightxxx-tj/DungeonKeeper
- **Автор:** David Strizhnev

## Возможности

- **Книга заклинаний:** 46 карточек, поиск, фильтры по уровню, школе и классу, концентрация, ритуалы, избранное и добавление заклинаний к персонажу.
- **Бестиарий:** 20 карточек существ с характеристиками и действиями; добавление монстров в трекер боя.
- **Кузница персонажей:** характеристики, модификаторы, навыки, спасброски, атаки, снаряжение, заметки и производные значения.
- **Хроники кампаний:** сессии, квесты, NPC, добыча и заметки.
- **Инструменты мастера:** инициатива и раунды, изменение HP, состояния, генератор встреч, броски костей и история результатов.
- **Справочник правил:** классы, навыки, состояния и основные формулы.
- **Резервные копии:** экспорт и импорт данных в JSON.

Это начальная подборка, а не полный каталог всех заклинаний и существ из всех книг D&D. Краткие карточки не заменяют первоисточник правил.

## Технологии

- Next.js 16 App Router
- React 19 и TypeScript
- Tailwind CSS 3 для адаптивной оболочки, состояний элементов управления и типографики
- CSS custom properties, Flexbox и CSS Grid для визуальной системы автономного рабочего пространства
- JavaScript для игровой логики автономного интерфейса

Next.js отвечает за маршрутизацию, метаданные, семантическую оболочку и обработку ошибок. `WorkspaceFrame` отображает автономное рабочее пространство из `public/dungeonkeeper.html`. React-компонент также управляет состоянием загрузки, режимом контрастности, справкой и перезагрузкой рабочего пространства. Игровые модули внутри iframe остаются автономным JavaScript-приложением.

## Локальный запуск

Требуется Node.js 22 или новее.

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

## Проверки

```bash
npm run verify
npm run check:js
npm run typecheck
npm run build
```

`npm run verify` проверяет обязательные файлы, JSON-данные, синхронность автономных HTML-копий, встроенные наборы данных и синтаксис встроенных скриптов. `npm run typecheck` проверяет TypeScript. `npm run build` выполняет production-сборку Next.js.

## Структура

- `app/` — Next.js App Router, layout, страницы и глобальные стили.
- `components/` — повторно используемые React-компоненты оболочки.
- `public/dungeonkeeper.html` — автономное игровое пространство, подключённое через iframe.
- `app.js`, `style.css`, `index.html` — исходники и автономная версия приложения.
- `data/` — JSON-каталоги заклинаний, существ и состояний.
- `scripts/verify.mjs` — проверка целостности проекта.
- `.github/workflows/ci.yml` — CI-проверки на GitHub Actions.
- `LICENSE-SRD.txt` — атрибуция материала SRD 5.1.

## Развёртывание на Vercel

Проект использует стандартную сборку Next.js (`npm run build`). Не задавайте `output: "export"` и `outputDirectory: "out"`: Vercel должен использовать Next.js adapter и автоматически определять результат сборки.

Рекомендуемые настройки проекта:

- Framework Preset: Next.js
- Build Command: `npm run build`
- Output Directory: автоматически определяемый Next.js output
- Node.js: 22.x

Production URL: https://dungeon-keeper-belightxxx-5034.vercel.app

## Источники и лицензии

- DnD.su, архив D&D 5e 2014: https://5e14.dnd.su/
- DnD.su, заклинания: https://5e14.dnd.su/spells/
- DnD.su, бестиарий: https://5e14.dnd.su/bestiary/
- System Reference Document 5.1: https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf
- Официальная страница SRD: https://dnd.wizards.com/resources/systems-reference-document
- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev/
- Tailwind CSS Documentation: https://tailwindcss.com/docs

Проект включает часть материала SRD 5.1 Wizards of the Coast LLC, распространяемого по лицензии Creative Commons Attribution 4.0 International. Полная атрибуция находится в `LICENSE-SRD.txt`.
