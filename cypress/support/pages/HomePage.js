class HomePage {
  visit() {
    cy.visit("/");
  }

  nav() {
    return cy.get("nav.navbar");
  }

  navLink(label) {
    /* v4's nav items carry data-test hooks; label text sits inside
       varying elements, so resolve by hook not by tag */
    const hooks = {
      Home: "nav-home",
      Categories: "nav-categories",
      Contact: "nav-contact",
      "Sign in": "nav-sign-in",
    };
    return cy.get(`[data-test="${hooks[label]}"]`);
  }

  productCards() {
    return cy.get('a[data-test^="product-"]');
  }
}

module.exports = new HomePage();
