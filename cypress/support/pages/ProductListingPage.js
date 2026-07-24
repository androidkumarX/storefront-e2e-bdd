class ProductListingPage {
  visit(path) {
    cy.visit(path);
  }

  productCards() {
    return cy.get(".products.list .product-item");
  }

  productNames() {
    return cy.get(".products.list .product-item-link");
  }

  productPrices() {
    return cy.get('.products.list [data-price-type="finalPrice"] .price');
  }

  sorter() {
    // The toolbar renders twice (top and bottom); sort with the top one
    return cy.get("#sorter").first();
  }

  breadcrumbs() {
    return cy.get(".breadcrumbs li");
  }

  pageTitle() {
    return cy.get(".page-title span");
  }

  firstProduct() {
    return this.productNames().first();
  }
}

module.exports = new ProductListingPage();
