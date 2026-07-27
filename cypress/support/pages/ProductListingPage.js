class ProductListingPage {
  visit() {
    cy.visit("/");
  }

  productCards() {
    return cy.get('a[data-test^="product-"]');
  }

  productNames() {
    return cy.get('[data-test="product-name"]');
  }

  productPrices() {
    return cy.get('[data-test="product-price"]');
  }

  sorter() {
    return cy.get('[data-test="sort"]');
  }

  firstProduct() {
    return this.productCards().first();
  }
}

module.exports = new ProductListingPage();
