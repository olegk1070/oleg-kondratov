# Сайт-визитка Олега Кондратова

Персональный сайт ИТ-руководителя на Next.js App Router + TypeScript. Публикуется как статический сайт на GitHub Pages: https://olegk1070.github.io/oleg-kondratov/

Предыдущая версия сохранена в ветке [`archive/pre-github-pages`](https://github.com/olegk1070/oleg-kondratov/tree/archive/pre-github-pages).

## Запуск

Требуется Node.js 22+.

```bash
npm install
npm run dev
```

Откройте http://localhost:3000.

## Сборка для GitHub Pages

```bash
pnpm install --frozen-lockfile
$env:GITHUB_PAGES = "true"
$env:NEXT_PUBLIC_BASE_PATH = "/oleg-kondratov"
pnpm build
```

Статические файлы появятся в `out/`. При отправке изменений в `main` workflow `.github/workflows/pages.yml` собирает и публикует сайт. Для локальной разработки переменные окружения не нужны.

## Стек

Next.js 16, React 19, TypeScript, CSS, lucide-react.
