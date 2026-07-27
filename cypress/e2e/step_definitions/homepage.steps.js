const { Then } = require("@badeball/cypress-cucumber-preprocessor");
const HomePage = require("../../support/pages/HomePage");

Then("the top navigation is visible", () => {
  HomePage.nav().should("be.visible");
});

Then("the navigation contains the {string} link", (label) => {
  HomePage.navLink(label).should("be.visible");
});

Then("at least {int} product cards are visible", (count) => {
  HomePage.productCards().should("have.length.at.least", count);
});
