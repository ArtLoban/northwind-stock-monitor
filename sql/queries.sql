-- 1. Name and price of products on sale with a price above 20, most expensive first.
SELECT
  p.ProductName,
  p.UnitPrice
FROM Products p
WHERE p.Discontinued = 0
  AND p.UnitPrice > 20
ORDER BY p.UnitPrice DESC;

-- 2. Product name and category name for all products in the 'Seafood' category.
SELECT
  p.ProductName,
  c.CategoryName
FROM Products p
INNER JOIN Categories c ON c.CategoryID = p.CategoryID
WHERE c.CategoryName = 'Seafood';

-- 3. Product, category, supplier and supplier country for products that need reorder,
--    including products without a category or supplier, ordered by product name.
SELECT
  p.ProductName,
  c.CategoryName,
  s.CompanyName,
  s.Country
FROM Products p
LEFT JOIN Categories c ON c.CategoryID = p.CategoryID
LEFT JOIN Suppliers s ON s.SupplierID = p.SupplierID
WHERE p.Discontinued = 0
  AND p.UnitsInStock <= p.ReorderLevel
ORDER BY p.ProductName;
