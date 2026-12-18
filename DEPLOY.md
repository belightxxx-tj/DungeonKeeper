# Vercel deployment

This repository is a Next.js App Router project.

1. Import `belightxxx-tj/DungeonKeeper` into Vercel.
2. Select the `main` branch and Next.js framework preset.
3. Use Node.js 22.x and `npm run build`.
4. Leave Output Directory empty so Vercel detects the Next.js output automatically.
5. Do not enable `output: "export"` in `next.config.mjs` and do not set `outputDirectory: "out"` in Vercel project settings.
6. After deployment, verify `/` and `/dungeonkeeper.html`.

Production URL: https://dungeon-keeper-belightxxx-5034.vercel.app
