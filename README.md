# кека — визитка

Одностраничная визитка на React + Vite. Чёрно-бежевая палитра, переключатель
языка ру/en, фото-слот и ссылки на GitHub и Telegram.

## Фото

Положи картинку в `public/photo.jpg` (подойдут также `photo.png` и `photo.webp`).
Если файла нет, на его месте показывается заглушка.

## Запуск

```sh
bun install
bun run dev
bun run build   # результат в dist/
```

## Публикация на GitHub Pages

1. Создай репозиторий `qeskabeep.github.io` и залей туда файлы проекта.
2. В Settings → Pages выбери Source: GitHub Actions.
3. После пуша в `main` workflow `.github/workflows/deploy.yml` соберёт сайт
   и опубликует его на `https://qeskabeep.github.io`.
