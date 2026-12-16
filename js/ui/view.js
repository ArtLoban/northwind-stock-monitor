import { formatNumber, getLanguage, t } from '../i18n/i18n.js';

const categoryFilter = document.getElementById('category-filter');
const totals = document.getElementById('totals');
const totalCount = document.getElementById('total-count');
const totalReorder = document.getElementById('total-reorder');
const totalStockValue = document.getElementById('total-stock-value');
const status = document.getElementById('status');
const productsTable = document.getElementById('products-table');
const productsBody = productsTable.querySelector('tbody');

export function renderStaticTexts() {
  document.documentElement.lang = getLanguage();

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t(element.dataset.i18n);
  }

  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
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
  setStatus(t('message.loading'));
  setContentHidden(true);
}

export function showError(message) {
  setStatus(message);
  setContentHidden(true);
}

export function showEmpty() {
  setStatus(t('message.noResults'));
  setContentHidden(false);
}

export function clearStatus() {
  setStatus('');
  setContentHidden(false);
}

function setStatus(message) {
  status.textContent = message;
}

function setContentHidden(hidden) {
  totals.hidden = hidden;
  productsTable.hidden = hidden;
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
    createCell(product.name),
    createCell(product.categoryName),
    createCell(product.supplierName),
    createCell(formatNumber(product.unitPrice, 2)),
    createCell(formatNumber(product.unitsInStock, 0)),
    createCell(t(getStatusKey(product))),
  );
  
  return row;
}

function createCell(text) {
  const cell = document.createElement('td');
  cell.textContent = text;
  
  return cell;
}

function getStatusKey(product) {
  if (product.discontinued) return 'status.discontinued';
  if (product.needsReorder()) return 'status.reorder';
  
  return 'status.ok';
}
