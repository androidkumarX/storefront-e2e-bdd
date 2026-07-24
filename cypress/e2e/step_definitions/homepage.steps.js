const { Then } = require("@badeball/cypress-cucumber-preprocessor");
const HomePage = require("../../support/pages/HomePage");

Then("the top navigation is visible", () => {
  HomePage.nav().should("be.visible");
});

Then("the navigation contains the {string} category", (label) => {
  HomePage.navCategory(label).should("be.visible");
});

Then("at least {int} product cards are visible", (count) => {
  HomePage.hotSellers().should("have.length.at.least", count);
});
