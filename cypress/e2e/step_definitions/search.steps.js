const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const SearchResultsPage = require("../../support/pages/SearchResultsPage");

When("I search for {string}", (term) => {
  SearchResultsPage.search(term);
});

Then("at least {int} search result is shown", (count) => {
  SearchResultsPage.resultCards().should("have.length.at.least", count);
});

Then("the results include a product named {string}", (name) => {
  SearchResultsPage.resultNames().should(($names) => {
    const all = [...$names].map((el) => el.innerText.toLowerCase());
    expect(all.some((n) => n.includes(name.toLowerCase()))).to.equal(true);
  });
});

Then("no search results are shown", () => {
  SearchResultsPage.resultCards().should("have.length", 0);
});
