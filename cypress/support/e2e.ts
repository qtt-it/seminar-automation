import "cypress-mochawesome-reporter/register";
import "./commands";
import "./evidence";

// Every case starts from the same seed data, so cases never depend on each other.
beforeEach(() => {
  cy.resetApp();
});
