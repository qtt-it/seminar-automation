// Equivalence partitioning and boundary values on the registration form.
const valid = { username: "thanh01", name: "Quan Trung Thanh", email: "thanh@example.com", password: "abc12345", confirm: "abc12345" };

function fill(v: Partial<typeof valid>) {
  cy.visit("/register");
  (Object.keys(valid) as (keyof typeof valid)[]).forEach((k) => {
    const value = { ...valid, ...v }[k];
    if (value) cy.tid(k).type(value);
  });
}

describe("REG - Create an account", () => {
  it("REG-01 Register with valid data, then sign in with the new account", () => {
    fill({});
    cy.tid("register-btn").evidence("valid registration form").click();
    cy.location("pathname").should("eq", "/login");
    cy.tid("register-success").should("contain.text", "Account created").evidence("account created");
    cy.tid("username").type(valid.username);
    cy.tid("password").type(valid.password);
    cy.tid("login-btn").click();
    cy.tid("user-greeting").should("contain.text", valid.name).evidence("new account can sign in");
  });

  it("REG-02 An email without a domain is rejected", () => {
    fill({ email: "thanh@" });
    cy.tid("register-btn").click();
    cy.tid("email-error").should("have.text", "Enter a valid email address").evidence("invalid email message");
    cy.location("pathname").should("eq", "/register");
  });

  it("REG-03 A 7-character password is rejected (just below the minimum)", () => {
    fill({ password: "abc1234", confirm: "abc1234" });
    cy.tid("register-btn").click();
    cy.tid("password-error").should("have.text", "Password must be at least 8 characters").evidence("7 characters is too short");
  });

  it("REG-04 An 8-character password is accepted (exactly the minimum)", () => {
    fill({ password: "abc12345", confirm: "abc12345" });
    cy.tid("password").should("have.value", "abc12345").evidence("8 characters entered");
    cy.tid("register-btn").click();
    cy.tid("register-success").should("be.visible").evidence("8 characters is accepted");
  });

  it("REG-05 A password with no digit is rejected", () => {
    fill({ password: "abcdefgh", confirm: "abcdefgh" });
    cy.tid("register-btn").click();
    cy.tid("password-error").should("have.text", "Password must contain a letter and a digit").evidence("letters only is rejected");
  });

  it("REG-06 Password and confirmation must match", () => {
    fill({ confirm: "abc12346" });
    cy.tid("register-btn").click();
    cy.tid("confirm-error").should("have.text", "Passwords do not match").evidence("mismatch message");
  });

  it("REG-07 A username that already exists is rejected", () => {
    fill({ username: "demo" });
    cy.tid("register-btn").click();
    cy.tid("username-error").should("have.text", "This username is already taken").evidence("duplicate username message");
  });
});
