class ProductDetailPage {
  title() {
    return cy.get(".page-title span");
  }

  price() {
    return cy.get('.product-info-price [data-price-type="finalPrice"] .price');
  }

  availability() {
    return cy.get(".product-info-stock-sku .stock");
  }

  addToCartButton() {
    return cy.get("#product-addtocart-button");
  }

  breadcrumbs() {
    return cy.get(".breadcrumbs li");
  }
}

module.exports = new ProductDetailPage();
