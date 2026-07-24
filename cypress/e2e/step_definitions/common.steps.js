const { Given, Then } = require("@badeball/cypress-cucumber-preprocessor");
const HomePage = require("../../support/pages/HomePage");
const ProductListingPage = require("../../support/pages/ProductListingPage");

// Category label -> catalog path, in one place so features stay readable
const LISTING_PATHS = {
  "Men Tops": "/men/tops-men.html",
  "Women Tops": "/women/tops-women.html",
};

Given("I am on the homepage", () => {
  HomePage.visit();
});

Given("I am on the {string} listing page", (label) => {
  const path = LISTING_PATHS[label];
  expect(path, `no listing path mapped for "${label}"`).to.exist;
  ProductListingPage.visit(path);
});

Given("I am using a mobile viewport", () => {
  cy.viewport("iphone-x");
});

Then("the {string} URL responds with status 200", (path) => {
  cy.request(path).its("status").should("eq", 200);
});

Then("the page title is not empty", () => {
  cy.title().should("not.be.empty");
});

Then("the page has exactly one H1 heading", () => {
  cy.get("h1").should("have.length", 1);
});
