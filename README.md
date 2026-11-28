# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.16.5 create --template minimal --types ts --add prettier eslint tailwindcss="plugins:none" paraglide="languageTags:en,ru+demo:yes" --no-download-check --install npm .
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

The project uses `@sveltejs/adapter-static` and builds a fully static SPA into
`build/`. `scripts/postbuild.mjs` copies the SPA shell (`404.html`) to
`index.html` and adds `.nojekyll` for GitHub Pages.

For a GitHub Pages project site the app is served from a subpath, so pass the
repository name as `BASE_PATH`:

```sh
# bash
BASE_PATH=/Svelte_cinema npm run build
```

```powershell
# PowerShell
$env:BASE_PATH='/Svelte_cinema'; npm run build
```

Preview the production build with:

```sh
npm run preview
```

## Деплой (GitHub Pages)

Ветка `spa` публикуется на GitHub Pages workflow-ом
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): база пути
вычисляется из имени репозитория (`/Svelte_cinema`), сборка кладётся в `build/`
и загружается как Pages artifact.

Статический хостинг не умеет SSR и серверные роуты, поэтому:

- все данные загружаются в браузере через `+page.ts` (в приложении включён
  `ssr = false`);
- JWT хранится в `localStorage` и отправляется как `Authorization: Bearer`;
- OTP-ссылка ведёт напрямую на служебную страницу бэкенда
  `https://juniorsbootcamp.ru/api/v1/otps` и видна всегда.

### Важно для этого демо

- Кинотеатр работает на реальном API буткемпа (`/api/v1/cinema/*`): заказы и
  купленные места хранятся на сервере.
- Отмена заказа (как в эталоне) не освобождает места в расписании.
- Служебная страница OTP-кодов открыта на бэкенде. Для публичного демо её стоит
  закрыть или ограничить по IP.
