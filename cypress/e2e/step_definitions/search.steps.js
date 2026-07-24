const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const SearchResultsPage = require("../../support/pages/SearchResultsPage");

When("I search for {string}", (term) => {
  SearchResultsPage.search(term);
});

Then("the search results page shows results for {string}", (term) => {
  SearchResultsPage.pageTitle().should("contain.text", term);
  SearchResultsPage.resultCards().should("have.length.at.least", 1);
});

Then("every result card shows a name and a price", () => {
  SearchResultsPage.resultCards().each(($card) => {
    cy.wrap($card).find(".product-item-link").invoke("text").should("match", /\S/);
    cy.wrap($card).find(".price").should("be.visible");
  });
});

Then("the search empty state is shown", () => {
  SearchResultsPage.emptyMessage().should(
    "contain.text",
    "Your search returned no results"
  );
});
