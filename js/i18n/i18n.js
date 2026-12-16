export const SUPPORTED_LANGUAGES = ['uk', 'en'];

const DEFAULT_LANGUAGE = 'uk';
const LANGUAGE_STORAGE_KEY = 'lang';

const LOCALES = {
  uk: 'uk-UA',
  en: 'en-US',
};

const DICTIONARIES = {
  uk: {
    'app.title': 'Монітор складських залишків',

    'toolbar.category': 'Категорія',
    'toolbar.allCategories': 'Усі категорії',
    'toolbar.search': 'Пошук',
    'toolbar.searchPlaceholder': 'Назва товару',
    'toolbar.sort': 'Сортування',
    'toolbar.clearFilters': 'Скинути фільтри',

    'sort.default': 'За замовчуванням',
    'sort.price-asc': 'Ціна: від низької до високої',
    'sort.price-desc': 'Ціна: від високої до низької',
    'sort.stock-asc': 'Залишок: від меншого до більшого',
    'sort.stock-desc': 'Залишок: від більшого до меншого',

    'totals.count': 'Кількість товарів',
    'totals.reorder': 'Потребують дозамовлення',
    'totals.stockValue': 'Вартість залишків',

    'table.name': 'Назва',
    'table.category': 'Категорія',
    'table.supplier': 'Постачальник',
    'table.price': 'Ціна',
    'table.stock': 'Залишок',
    'table.status': 'Статус',

    'status.reorder': 'Потребує дозамовлення',
    'status.ok': 'Достатньо',
    'status.discontinued': 'Знято з продажу',

    'message.loading': 'Завантаження…',
    'message.loadError': 'Не вдалося завантажити дані',
    'message.noResults': 'Нічого не знайдено',
  },
  en: {
    'app.title': 'Warehouse Stock Monitor',

    'toolbar.category': 'Category',
    'toolbar.allCategories': 'All categories',
    'toolbar.search': 'Search',
    'toolbar.searchPlaceholder': 'Product name',
    'toolbar.sort': 'Sort by',
    'toolbar.clearFilters': 'Clear filters',

    'sort.default': 'Default',
    'sort.price-asc': 'Price: low to high',
    'sort.price-desc': 'Price: high to low',
    'sort.stock-asc': 'Stock: low to high',
    'sort.stock-desc': 'Stock: high to low',

    'totals.count': 'Products',
    'totals.reorder': 'Need reorder',
    'totals.stockValue': 'Stock value',

    'table.name': 'Name',
    'table.category': 'Category',
    'table.supplier': 'Supplier',
    'table.price': 'Price',
    'table.stock': 'In stock',
    'table.status': 'Status',

    'status.reorder': 'Needs reorder',
    'status.ok': 'OK',
    'status.discontinued': 'Discontinued',

    'message.loading': 'Loading…',
    'message.loadError': 'Failed to load data',
    'message.noResults': 'No products found',
  },
};

let currentLanguage = normalizeLanguage(readStoredLanguage());

function normalizeLanguage(lang) {
  return SUPPORTED_LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLanguage(lang) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    return;
  }
}

export function setLanguage(lang) {
  currentLanguage = normalizeLanguage(lang);
  storeLanguage(currentLanguage);
}

export function getLanguage() {
  return currentLanguage;
}

export function t(key) {
  return DICTIONARIES[currentLanguage][key] ?? key;
}

export function formatNumber(value, decimals) {
  return new Intl.NumberFormat(LOCALES[currentLanguage], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
