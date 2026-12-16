import { SUPPORTED_LANGUAGES, formatNumber, getLanguage, t } from '../i18n/i18n.js';

const langSlot = document.getElementById('lang-slot');
const categoryFilter = document.getElementById('category-filter');
const totals = document.getElementById('totals');
const totalCount = document.getElementById('total-count');
const totalReorder = document.getElementById('total-reorder');
const totalStockValue = document.getElementById('total-stock-value');
const status = document.getElementById('status');
const tableWrapper = document.getElementById('table-wrapper');
const productsBody = document.querySelector('#products-table tbody');

export function renderStaticTexts() {
  document.documentElement.lang = getLanguage();

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t(element.dataset.i18n);
  }

  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  }
}

export function renderLanguageSwitch(current) {
  if (!langSlot.hasChildNodes()) {
    langSlot.append(...SUPPORTED_LANGUAGES.map(createLanguageButton));
  }

  for (const button of langSlot.children) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === current));
  }
}

export function renderCategoryOptions(categories, selected) {
  categoryFilter.replaceChildren(
    createOption('', t('toolbar.allCategories'), selected),
    ...categories.map((category) => createOption(category, category, selected)),
  );
}

export function renderTable(products) {
  productsBody.replaceChildren(...products.map(createRow));
}

export function renderTotals({ count, reorderCount, stockValue }) {
  totalCount.textContent = formatNumber(count, 0);
  totalReorder.textContent = formatNumber(reorderCount, 0);
  totalStockValue.textContent = formatNumber(stockValue, 2);
}

export function showLoading() {
  setStatus(t('message.loading'), 'loading');
  setContentHidden(true);
}

export function showError(message) {
  setStatus(message, 'error');
  setContentHidden(true);
}

export function showEmpty() {
  setStatus(t('message.noResults'), 'empty');
  setContentHidden(false);
}

export function clearStatus() {
  status.textContent = '';
  delete status.dataset.state;
  setContentHidden(false);
}

function setStatus(message, state) {
  status.textContent = message;
  status.dataset.state = state;
}

function setContentHidden(hidden) {
  totals.hidden = hidden;
  tableWrapper.hidden = hidden;
}

function createLanguageButton(lang) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.lang = lang;
  button.textContent = lang.toUpperCase();

  return button;
}

function createOption(value, label, selected) {
  const option = document.createElement('option');
  
  option.value = value;
  option.textContent = label;
  option.selected = value === selected;
  
  return option;
}

function createRow(product) {
  const row = document.createElement('tr');
  row.classList.toggle('row--reorder', product.needsReorder());
  
  row.append(
    createCell('table.name', product.name),
    createCell('table.category', product.categoryName),
    createCell('table.supplier', product.supplierName),
    createCell('table.price', formatNumber(product.unitPrice, 2), 'cell--number'),
    createCell('table.stock', formatNumber(product.unitsInStock, 0), 'cell--number'),
    createStatusCell(product),
  );
  
  return row;
}

function createCell(labelKey, content, className = '') {
  const cell = document.createElement('td');
  cell.className = className;
  cell.setAttribute('data-label', t(labelKey));
  cell.append(content);

  return cell;
}

function createStatusCell(product) {
  const { labelKey, className } = getStatus(product);
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = t(labelKey);

  return createCell('table.status', badge, className);
}

function getStatus(product) {
  if (product.discontinued) {
    return { labelKey: 'status.discontinued', className: 'status--neutral' };
  }

  if (product.needsReorder()) {
    return { labelKey: 'status.reorder', className: 'status--negative' };
  }

  return { labelKey: 'status.ok', className: 'status--positive' };
}
