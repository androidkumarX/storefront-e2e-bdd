// The demo storefront occasionally throws its own frontend errors; they are
// not what this suite is testing, so they must not fail a scenario
Cypress.on("uncaught:exception", () => false);
