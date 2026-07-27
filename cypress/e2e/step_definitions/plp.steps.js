const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const ProductListingPage = require("../../support/pages/ProductListingPage");

When("I sort the listing by {string}", (option) => {
  ProductListingPage.sorter().select(option);
  ProductListingPage.productCards().should("have.length.at.least", 1);
});

/* .should(callback) retries until the sorted grid arrives from the API;
   .then would read the stale pre-sort order once and fail */
Then("the visible product prices are in ascending order", () => {
  ProductListingPage.productPrices().should(($prices) => {
    const values = [...$prices].map((el) =>
      parseFloat(el.innerText.replace(/[^0-9.]/g, ""))
    );
    expect(values.length).to.be.greaterThan(1);
    const sorted = [...values].sort((a, b) => a - b);
    expect(values).to.deep.equal(sorted);
  });
});

Then("the visible product names are in alphabetical order", () => {
  ProductListingPage.productNames().should(($names) => {
    const names = [...$names].map((el) => el.innerText.trim().toLowerCase());
    expect(names.length).to.be.greaterThan(1);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).to.deep.equal(sorted);
  });
});

When("I open the first product in the listing", () => {
  ProductListingPage.firstProduct().click();
});
