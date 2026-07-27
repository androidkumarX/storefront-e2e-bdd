class SearchResultsPage {
  search(term) {
    // force covers the mobile viewport, where the field may sit collapsed
    cy.get('[data-test="search-query"]').clear({ force: true }).type(term, { force: true });
    cy.get('[data-test="search-submit"]').click({ force: true });
  }

  resultCards() {
    return cy.get('a[data-test^="product-"]');
  }

  resultNames() {
    return cy.get('[data-test="product-name"]');
  }
}

module.exports = new SearchResultsPage();
