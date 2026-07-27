const { Given, Then } = require("@badeball/cypress-cucumber-preprocessor");
const HomePage = require("../../support/pages/HomePage");

Given("I am on the homepage", () => {
  HomePage.visit();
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
