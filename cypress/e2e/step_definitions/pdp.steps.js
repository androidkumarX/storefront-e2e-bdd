const { Then } = require("@badeball/cypress-cucumber-preprocessor");
const ProductDetailPage = require("../../support/pages/ProductDetailPage");

Then("the product title is visible", () => {
  ProductDetailPage.title().should("be.visible").invoke("text").should("match", /\S/);
});

Then("the product price is visible", () => {
  ProductDetailPage.price().should("be.visible");
});

Then("the product availability is shown", () => {
  ProductDetailPage.availability().should("be.visible");
});

Then("the add to cart button is visible", () => {
  ProductDetailPage.addToCartButton().should("be.visible");
});
