import { fetchAllProducts } from './api/northwind.js';
import { applyView, computeTotals, getCategories } from './core/catalog.js';
import { t } from './i18n/i18n.js';
import {
  clearStatus,
  renderCategoryOptions,
  renderStaticTexts,
  renderTable,
  renderTotals,
  showEmpty,
  showError,
  showLoading,
} from './ui/view.js';

const SEARCH_DEBOUNCE_MS = 200;

const params = {
 category: '',
 search: '',
 sort: ''
 };
let products = null;

function update() {
  if (!products) return;

  const visible = applyView(products, params);

  if (visible.length === 0) {
    showEmpty();
  } else {
    clearStatus();
  }

  renderTable(visible);
  renderTotals(computeTotals(visible));
}

function setParam(name, value) {
  params[name] = value;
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
  const setSearch = debounce((value) => setParam('search', value), SEARCH_DEBOUNCE_MS);

  document.getElementById('category-filter').addEventListener('change', (event) => {
    setParam('category', event.target.value);
  });

  document.getElementById('search-input').addEventListener('input', (event) => {
    setSearch(event.target.value);
  });

  document.getElementById('sort-select').addEventListener('change', (event) => {
    setParam('sort', event.target.value);
  });
}

async function init() {
  renderStaticTexts();
  showLoading();
  bindControls();

  try {
    products = await fetchAllProducts();
  } catch (error) {
    console.error(error);
    showError(t('message.loadError'));
    return;
  }

  renderCategoryOptions(getCategories(products), params.category);
  update();
}

init();
