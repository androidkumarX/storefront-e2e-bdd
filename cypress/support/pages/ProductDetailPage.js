class ProductDetailPage {
  title() {
    return cy.get('[data-test="product-name"]');
  }

  price() {
    return cy.get('[data-test="unit-price"]');
  }

  addToCartButton() {
    return cy.get('[data-test="add-to-cart"]');
  }
}

module.exports = new ProductDetailPage();
