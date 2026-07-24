class HomePage {
  visit() {
    cy.visit("/");
  }

  nav() {
    return cy.get("nav.navigation");
  }

  navCategory(label) {
    return this.nav().contains("a", label);
  }

  searchInput() {
    return cy.get("input#search");
  }

  hotSellers() {
    return cy.get(".product-items .product-item");
  }
}

module.exports = new HomePage();
