import { REQUEST_TIMEOUT_MS, SERVICE_URL } from '../config.js';
import { Product } from '../models/Product.js';

const PRODUCTS_QUERY =
  'Products?$select=ProductID,ProductName,UnitPrice,UnitsInStock,ReorderLevel,Discontinued' +
  '&$expand=Category($select=CategoryName),Supplier($select=CompanyName,Country)';

export async function fetchAllProducts() {
  const products = [];
  let nextLink = PRODUCTS_QUERY;

  while (nextLink) {
    const page = await fetchPage(new URL(nextLink, SERVICE_URL));
    products.push(...page.value.map((item) => Product.fromOData(item)));
    nextLink = page['@odata.nextLink'];
  }

  return products;
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response;
  let page;

  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    
    page = response.ok ? await response.json() : null;
  } catch (error) {
    throw new Error(describeFailure(error, controller.signal), { cause: error });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(`Northwind service responded with status ${response.status}`);
  }

  if (!Array.isArray(page?.value)) {
    throw new Error('Unexpected response from the Northwind service');
  }

  return page;
}

function describeFailure(error, signal) {
  if (signal.aborted) {
    return `Northwind service did not respond within ${REQUEST_TIMEOUT_MS / 1000} seconds`;
  }

  if (error instanceof SyntaxError) {
    return 'Unexpected response from the Northwind service';
  }

  return 'Network error: could not reach the Northwind service';
}
