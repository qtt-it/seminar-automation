describe("NAV - Navigation and layout", () => {
  it("NAV-01 An unknown address shows the 404 page", () => {
    cy.visit("/no-such-page", { failOnStatusCode: false });
    cy.tid("not-found").should("contain.text", "Page not found").evidence("404 page");
    cy.tid("back-to-shop").click();
    cy.location("pathname").should("eq", "/products");
  });

  it("NAV-02 On a phone the navigation collapses into a menu", () => {
    cy.viewport(390, 720);
    cy.loginApi("demo");
    cy.visit("/products");
    cy.tid("main-nav").should("not.be.visible");
    cy.tid("mobile-menu").should("not.exist");
    cy.tid("mobile-menu-btn").evidence("menu button on a 390px screen").click();
    cy.tid("mobile-menu").should("be.visible").evidence("menu is open");
    cy.tid("m-nav-orders").click();
    cy.location("pathname").should("eq", "/orders");
    cy.tid("mobile-menu").should("not.exist");
  });

  it("NAV-03 A category on the home page opens the filtered catalogue", () => {
    cy.visit("/");
    cy.tid("home-title").should("be.visible").evidence("home page");
    cy.tid("home-category-Displays").click();
    cy.location("pathname").should("eq", "/products");
    cy.tid("category-Displays").should("have.attr", "aria-pressed", "true");
    cy.tid("product-card").should("have.length", 2);
    cy.tid("product-grid").evidence("2 Displays products");
  });
});
