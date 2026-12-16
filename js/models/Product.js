export class Product {
  constructor({
    id,
    name,
    categoryName,
    supplierName,
    supplierCountry,
    unitPrice,
    unitsInStock,
    reorderLevel,
    discontinued,
  }) {
    this.id = id;
    this.name = name;
    this.categoryName = categoryName;
    this.supplierName = supplierName;
    this.supplierCountry = supplierCountry;
    this.unitPrice = unitPrice;
    this.unitsInStock = unitsInStock;
    this.reorderLevel = reorderLevel;
    this.discontinued = discontinued;
  }

  get stockValue() {
    return this.unitPrice * this.unitsInStock;
  }

  needsReorder() {
    return !this.discontinued && this.unitsInStock <= this.reorderLevel;
  }

  static fromOData(raw) {
    return new Product({
      id: raw.ProductID,
      name: raw.ProductName,
      categoryName: raw.Category?.CategoryName ?? '',
      supplierName: raw.Supplier?.CompanyName ?? '',
      supplierCountry: raw.Supplier?.Country ?? '',
      unitPrice: raw.UnitPrice,
      unitsInStock: raw.UnitsInStock,
      reorderLevel: raw.ReorderLevel,
      discontinued: raw.Discontinued,
    });
  }
}
