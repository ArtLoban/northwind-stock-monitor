import { fetchAllProducts } from './api/northwind.js';

console.table(await fetchAllProducts());
