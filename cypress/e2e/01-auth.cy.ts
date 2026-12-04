import { USERS } from "../support/commands";

describe("AUTH - Sign in and sign out", () => {
  it("AUTH-01 Sign in with a valid customer account", () => {
    cy.visit("/login");
    cy.tid("login-title").should("have.text", "Sign in").evidence("login page is shown");
    cy.tid("username").type(USERS.demo.username);
    cy.tid("password").type(USERS.demo.password);
    cy.tid("login-btn").evidence("valid credentials entered").click();
    cy.location("pathname").should("eq", "/products");
    cy.tid("user-greeting").should("contain.text", "Demo Customer").evidence("signed in and greeted by name");
  });

  it("AUTH-02 Sign in is rejected when the password is wrong", () => {
    cy.loginUi("demo", "wrong-password");
    cy.tid("login-error").should("have.text", "Invalid username or password").evidence("error message is shown");
    cy.location("pathname").should("eq", "/login");
    cy.tid("user-greeting").should("not.exist");
  });

  it("AUTH-03 Sign in is rejected for an unknown username", () => {
    cy.loginUi("nobody", "demo123");
    cy.tid("login-error").should("have.text", "Invalid username or password").evidence("same message as wrong password");
    cy.location("pathname").should("eq", "/login");
  });

  it("AUTH-04 A locked account cannot sign in", () => {
    cy.loginUi(USERS.locked.username, USERS.locked.password);
    cy.tid("login-error").should("have.text", "This account has been locked. Contact support.").evidence("locked account message");
    cy.location("pathname").should("eq", "/login");
  });

  it("AUTH-05 Empty username and password show required-field errors", () => {
    cy.visit("/login");
    cy.tid("login-btn").click();
    cy.tid("username-error").should("have.text", "Username is required").evidence("username is required");
    cy.tid("password-error").should("have.text", "Password is required").evidence("password is required");
  });

  it("AUTH-06 A protected page sends a visitor to sign in, then back", () => {
    cy.visit("/orders");
    cy.location("pathname").should("eq", "/login");
    cy.location("search").should("contain", "next=%2Forders");
    cy.tid("login-required").should("be.visible").evidence("asked to sign in first");
    cy.tid("username").type(USERS.demo.username);
    cy.tid("password").type(USERS.demo.password);
    cy.tid("login-btn").click();
    cy.location("pathname").should("eq", "/orders");
    cy.tid("orders-title").should("be.visible").evidence("returned to the page requested");
  });

  it("AUTH-07 Sign out ends the session", () => {
    cy.loginApi("demo");
    cy.visit("/products");
    cy.tid("logout-btn").evidence("signed in before signing out").click();
    cy.location("pathname").should("eq", "/login");
    cy.tid("user-greeting").should("not.exist");
    cy.visit("/orders");
    cy.location("pathname").should("eq", "/login");
    cy.tid("login-required").should("be.visible").evidence("orders page is protected again");
  });

  it("AUTH-08 The password can be shown and hidden", () => {
    cy.visit("/login");
    cy.tid("password").type("demo123").should("have.attr", "type", "password").evidence("password is masked by default");
    cy.tid("toggle-password").click();
    cy.tid("password").should("have.attr", "type", "text").and("have.value", "demo123").evidence("password is readable after toggling");
    cy.tid("toggle-password").click();
    cy.tid("password").should("have.attr", "type", "password");
  });

  it("AUTH-09 Three failed attempts lock the account", () => {
    cy.loginUi("demo", "bad-1");
    cy.tid("login-error").should("have.text", "Invalid username or password").evidence("attempt 1 is rejected");
    cy.tid("password").clear().type("bad-2");
    cy.tid("login-btn").click();
    cy.tid("login-error").should("have.text", "Invalid username or password");
    cy.tid("password").clear().type("bad-3");
    cy.tid("login-btn").click();
    cy.tid("login-error").should("have.text", "Too many failed attempts. This account has been locked.").evidence("attempt 3 locks the account");
    cy.tid("password").clear().type(USERS.demo.password);
    cy.tid("login-btn").click();
    cy.tid("login-error").should("have.text", "This account has been locked. Contact support.").evidence("correct password no longer works");
  });
});
