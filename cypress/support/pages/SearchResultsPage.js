class SearchResultsPage {
  search(term) {
    // force covers the mobile viewport, where the field sits behind a toggle
    cy.get("input#search").clear({ force: true }).type(`${term}{enter}`, { force: true });
  }

  resultCards() {
    return cy.get(".products.list .product-item");
  }

  emptyMessage() {
    return cy.get(".message.notice");
  }

  pageTitle() {
    return cy.get(".page-title span");
  }
}

module.exports = new SearchResultsPage();
