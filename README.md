# Healthy Fox

Приложение о здоровом питании с лисичкой в роли талисмана. Собирайте тарелку по правилу Гарварда, считайте воду, ведите дневник питания, выбирайте рецепты и читайте статьи.

Интерфейс на русском, работает на телефоне и на компьютере, умеет светлую и тёмную тему и устанавливается как PWA.

## Разделы

| Раздел | Адрес | Что делает |
| --- | --- | --- |
| Главная | `/` | Название, лисичка и короткий обзор всех разделов |
| Тарелочька | `/harvard-plate` | Конструктор приёма пищи: выбор продуктов по долям тарелки, порции, сумма калорий и БЖУ |
| Водичька | `/water-tracker` | Трекер воды: порции, дневная цель, история за неделю |
| Дневник питания | `/food-diary` | Записи по приёмам пищи, калории и БЖУ за день, переход между днями |
| Здоровые рецепты | `/healthy-recipes` | Рецепты с фильтром по приёму пищи; продукты с «Тарелочьки» поднимают подходящие рецепты вверх |
| База знаний | `/knowledge-base` | Статьи в Markdown; создавать, менять и удалять их может только администратор |

Данные воды и дневника хранятся в `localStorage` браузера: они не уходят на сервер и не синхронизируются между устройствами. Статьи базы знаний хранятся в Firebase Firestore.

## Технологии

- Next.js 15 (App Router), React 19, TypeScript
- CSS Modules, шрифты Comfortaa (интерфейс) и Roboto (посты базы знаний) через `next/font`
- Zustand для состояния, Firebase (Auth и Firestore) для входа и статей
- `@uiw/react-md-editor` и `react-markdown` для статей
- ESLint (Airbnb), Prettier, Stylelint, Husky и lint-staged

## Запуск

Нужен Node.js 20 или новее.

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Продакшен-сборка:

```bash
npm run build
npm start
```

### Переменные окружения

Скопируйте `.env.example` в `.env.local` (он игнорируется git) и заполните значения. Без них сайт откроется, но вход и база знаний работать не будут.

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

# Email, который считается администратором базы знаний
NEXT_PUBLIC_ADMIN_EMAIL=
```

Проверка администратора выполняется в браузере по email и нужна только для показа кнопок. Настоящую защиту записи задайте в правилах Firestore.

## Команды

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Режим разработки |
| `npm run build` | Продакшен-сборка |
| `npm start` | Запуск собранного приложения |
| `npm run lint` / `lint:fix` | Проверка и автоисправление ESLint |
| `npm run stylelint` / `stylelint:fix` | Проверка стилей |
| `npm run format` / `format:check` | Форматирование Prettier |

Перед коммитом Husky запускает lint-staged: ESLint и Prettier для кода, Stylelint и Prettier для CSS.

## Дизайн

Всё построено вокруг логотипа лисички (`assets/logo.png`) и названия проекта.

- Цвета и размеры лежат в токенах в `app/globals.css`. Оранжевый `--fox` взят из логотипа, к нему добавлены тёмно-зелёный и кремовый.
- Тёмная тема включается атрибутом `data-theme="dark"` на `<html>`. Выбор сохраняется в `localStorage`, а скрипт в `app/layout.tsx` применяет его до первой отрисовки, чтобы страница не мигала.
- Цвета нутриентов (`--macro-*`) общие для тарелки, списков и графиков.
- Для интерфейса `--font-body` и `--font-display` указывают на Comfortaa, для постов базы знаний используется `--font-post` (Roboto).
- Общая обёртка страниц: `components/page-shell`.
- Исходный макет главной лежит в `design-proposal/index.html`, его можно открыть в браузере напрямую.

## PWA

- Манифест: `app/manifest.ts`, иконки в `public/icons/` и `app/icon.png`, `app/apple-icon.png`.
- Service worker: `public/sw.js`. Страницы грузятся сначала из сети, при отсутствии сети показывается кэш или страница `/offline`. Статика (`/_next/static`, иконки, шрифты, картинки) берётся из кэша. Запросы к другим адресам, не-GET запросы и `/api/` воркер не трогает.
- Воркер регистрируется только в продакшен-сборке (`components/service-worker-register`). Чтобы проверить установку, запустите `npm run build && npm start` и откройте сайт по `localhost` или по HTTPS.
- После изменения логики кэша увеличьте `VERSION` в `public/sw.js`, чтобы старые кэши удалились.

## Структура

```text
app/                    страницы и их компоненты
  harvard-plate/        Тарелочька
  water-tracker/        Водичька
  food-diary/           Дневник питания
  healthy-recipes/      Рецепты
  knowledge-base/       База знаний
  components/           части главной страницы
  offline/              страница без сети
components/             общие компоненты (шапка, кнопки, формы, меню)
hooks/                  usePersistentState, useToday, useColorMode
store/                  Zustand: вход, посты, продукты
utils/                  вспомогательные функции и конфигурация Firebase
icons/                  SVG-иконки как React-компоненты
public/                 иконки PWA, service worker
meals.json              блюда и продукты для тарелки и дневника
drinks.json             напитки для дневника
```

Данные продуктов (`meals.json`, `drinks.json`) рассчитаны на единицу из поля `unit` (обычно 100 г или 100 мл). Рецепты лежат в `app/healthy-recipes/healthy-recipes.data.ts`: чтобы добавить свой, скопируйте любой объект и поменяйте поля. В `keywords` укажите основы слов, по которым рецепт находит продукты с «Тарелочьки».

## Лицензия

MIT, см. файл [LICENSE](LICENSE).
