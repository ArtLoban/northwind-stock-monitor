export const DEFAULT_PARAMS = { category: '', search: '', sort: '' };

const SORT_VALUES = ['price-asc', 'price-desc', 'stock-asc', 'stock-desc'];

export function parseParams(searchString) {
  const query = new URLSearchParams(searchString);
  const sort = query.get('sort');

  return {
    category: query.get('category') ?? DEFAULT_PARAMS.category,
    search: query.get('search') ?? DEFAULT_PARAMS.search,
    sort: SORT_VALUES.includes(sort) ? sort : DEFAULT_PARAMS.sort,
  };
}

export function serializeParams(params) {
  const query = new URLSearchParams();

  for (const [name, defaultValue] of Object.entries(DEFAULT_PARAMS)) {
    if (params[name] !== defaultValue) {
      query.set(name, params[name]);
    }
  }

  return query.toString();
}

export function isDefaultParams(params) {
  return Object.entries(DEFAULT_PARAMS).every(
    ([name, defaultValue]) => params[name] === defaultValue,
  );
}

export function validateCategory(params, categories) {
  return categories.includes(params.category)
    ? params
    : { ...params, category: DEFAULT_PARAMS.category };
}
