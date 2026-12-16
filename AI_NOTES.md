# Нотатки про роботу з AI

## Асистенти

- **Claude (чат, окремий проєкт для цього завдання)** — дослідження та планування: розбиття завдання на кроки та складання інструкцій для кожного кроку.
- **Claude Code (Opus 5.5)** — написання коду за цими інструкціями, перевірка логіки.

Робота йшла невеликими кроками: інструкція → код → перегляд і правки → коміт.

Приблизний розподіл часу: 40% — дослідження та планування, 45% — реалізація в коді, 15% — правки та доопрацювання.

## Ключові промпти

Інструкції для Claude Code, дослівно.

**1. Завантаження даних**

```text
# Step 04 — Load products from OData

js/api/northwind.js — export async function fetchAllProducts(): Promise<Product[]>

Request:
Products?$select=ProductID,ProductName,UnitPrice,UnitsInStock,ReorderLevel,Discontinued
&$expand=Category($select=CategoryName),Supplier($select=CompanyName,Country)

- Use SERVICE_URL and REQUEST_TIMEOUT_MS from config.js.
- The server returns 20 items per page and a relative `@odata.nextLink`.
  Keep loading pages until there's no nextLink. Resolve the link against SERVICE_URL.
- Map items with Product.fromOData.

Errors — throw an Error with a clear message for:
- network failure
- non-2xx status (include the status code)
- timeout (AbortController)
- response without a `value` array

Use async/await. No DOM here. Short JSDoc.

Report when done.
```

**2. Перемикач мови**

```text
# Step 11 — Language switcher

Language is a user preference: store it in localStorage, not in the URL.

1. js/i18n/i18n.js:
   - On module load, read language from localStorage (key 'lang').
     Unknown or missing → 'uk'.
   - setLanguage(lang) also saves it to localStorage.
   - Wrap localStorage access in try/catch; on failure just use 'uk' / skip saving.

2. js/ui/view.js: renderLanguageSwitch(current) in #lang-slot —
   two buttons UK / EN, the active one marked with aria-pressed="true".

3. js/main.js:
   - On switch click: setLanguage(), then re-render static texts,
     category options (keep selection), table, totals and the current status message.
   - Update `<html lang>` and document.title on start and on switch.

4. css/styles.css: small segmented button in the shell bar.
```

## Помилка AI

Під час планування Claude збирався зберігати мову інтерфейсу в URL разом із фільтром, пошуком і сортуванням.

Мова — особисте налаштування користувача, тому має зберігатися локально або в БД.

Виправлення: в інструкції для кроку 11 прямо вказано зберігати мову в `localStorage`, а не в URL. У URL залишилися тільки категорія, пошук і сортування.

## Зроблено й перевірено без AI

- Власні ідеї, реалізовані потім з AI: збереження стану фільтрів в URL, кнопка скидання фільтрів, перемикач мови, стиль інтерфейсу, схожий на SAP Fiori, логотип і favicon.
- Перевірка завантаження товарів у браузері.
- Перевірка фільтрації, пошуку, сортування, їх відновлення з URL та перемикання мови.
- Перевірка адаптивності на вузьких екранах і десктопі.
- Перегляд запропонованого коду перед прийняттям і ручні правки: форматування, читабельність, розбиття на модулі, винесення значень у константи.
- Оцінка інтерфейсу: коректність і зручність.
