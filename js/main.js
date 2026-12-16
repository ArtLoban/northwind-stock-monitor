import { fetchAllProducts } from './api/northwind.js';
import { applyView, computeTotals, getCategories } from './core/catalog.js';
import {
  DEFAULT_PARAMS,
  isDefaultParams,
  parseParams,
  serializeParams,
  validateCategory,
} from './core/state.js';
import { getLanguage, setLanguage, t } from './i18n/i18n.js';
import {
  clearStatus,
  renderCategoryOptions,
  renderLanguageSwitch,
  renderStaticTexts,
  renderTable,
  renderTotals,
  showEmpty,
  showError,
  showLoading,
} from './ui/view.js';

const SEARCH_DEBOUNCE_MS = 200;

const langSlot = document.getElementById('lang-slot');
const categoryFilter = document.getElementById('category-filter');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const clearFiltersButton = document.getElementById('clear-filters');

let params = parseParams(location.search);
let products = null;
let loadFailed = false;

function syncUrl() {
  const query = serializeParams(params);
  const search = query ? `?${query}` : '';

  history.replaceState(null, '', `${location.pathname}${search}${location.hash}`);
}

function update() {
  if (!products) return;

  syncUrl();
  clearFiltersButton.disabled = isDefaultParams(params);

  const visible = applyView(products, params);

  if (visible.length === 0) {
    showEmpty();
  } else {
    clearStatus();
  }

  renderTable(visible);
  renderTotals(computeTotals(visible));
}

function renderPage() {
  renderStaticTexts();
  renderLanguageSwitch(getLanguage());

  if (loadFailed) {
    showError(t('message.loadError'));
  } else if (!products) {
    showLoading();
  } else {
    renderCategoryOptions(getCategories(products), params.category);
    update();
  }
}

function setParam(name, value) {
  params[name] = value;
  update();
}

function syncControls() {
  categoryFilter.value = params.category;
  searchInput.value = params.search;
  sortSelect.value = params.sort;
}

function clearFilters() {
  params = { ...DEFAULT_PARAMS };
  syncControls();
  update();
}

function debounce(callback, delay) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}

function bindControls() {
  const applySearch = debounce(() => setParam('search', searchInput.value), SEARCH_DEBOUNCE_MS);

  langSlot.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    if (!button) return;

    setLanguage(button.dataset.lang);
    renderPage();
  });

  categoryFilter.addEventListener('change', (event) => {
    setParam('category', event.target.value);
  });

  searchInput.addEventListener('input', applySearch);

  sortSelect.addEventListener('change', (event) => {
    setParam('sort', event.target.value);
  });

  clearFiltersButton.addEventListener('click', clearFilters);
}

async function init() {
  renderPage();
  syncControls();
  bindControls();

  try {
    products = await fetchAllProducts();
    params = validateCategory(params, getCategories(products));
  } catch (error) {
    console.error(error);
    loadFailed = true;
  }

  renderPage();
}

init();
