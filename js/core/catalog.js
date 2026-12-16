const COMPARATORS = {
  'price-asc': (a, b) => a.unitPrice - b.unitPrice,
  'price-desc': (a, b) => b.unitPrice - a.unitPrice,
  'stock-asc': (a, b) => a.unitsInStock - b.unitsInStock,
  'stock-desc': (a, b) => b.unitsInStock - a.unitsInStock,
};

export function applyView(products, { category, search, sort }) {
  const query = search.trim().toLowerCase();

  const visible = products.filter(
    (product) =>
      (!category || product.categoryName === category) &&
      product.name.toLowerCase().includes(query),
  );

  return sort ? visible.sort(COMPARATORS[sort]) : visible;
}

export function computeTotals(products) {
  return {
    count: products.length,
    reorderCount: products.filter((product) => product.needsReorder()).length,
    stockValue: products.reduce((sum, product) => sum + product.stockValue, 0),
  };
}

export function getCategories(products) {
  const names = products.map((product) => product.categoryName).filter(Boolean);

  return [...new Set(names)].sort((a, b) => a.localeCompare(b));
}
