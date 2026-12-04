// Cypress. Commands queue up and retry until the assertion passes,
// so there are no explicit waits here either.
const tid = (id: string) => cy.get(`[data-testid="${id}"]`);

function login(username: string, password: string) {
  cy.visit("/login");
  tid("username").type(username);
  tid("password").type(password);
  tid("login-btn").click();
}

beforeEach(() => {
  cy.request("POST", "/api/test/reset");
});

it("S1 sign in with a valid account", () => {
  login("demo", "demo123");
  cy.location("pathname").should("eq", "/products");
  tid("user-greeting").should("contain.text", "Demo Customer");
});

it("S2 sign in is rejected when the password is wrong", () => {
  login("demo", "wrong-password");
  tid("login-error").should("have.text", "Invalid username or password");
  cy.location("pathname").should("eq", "/login");
});

it("S3 buy a product from catalogue to confirmation", () => {
  login("demo", "demo123");
  cy.location("pathname").should("eq", "/products");
  cy.get('[data-testid="product-card"][data-product-id="1"] [data-testid="add-to-cart"]').click();
  tid("cart-badge").should("have.text", "1");
  tid("cart-link").click();
  tid("checkout-btn").click();
  tid("fullName").clear().type("Nguyen Van A");
  tid("phone").clear().type("0901234567");
  tid("address").type("8 Nguyen Van Trang, District 1");
  tid("city").type("Ho Chi Minh City");
  tid("summary-total").should("have.text", "$129.50");
  tid("place-order").click();
  cy.location("pathname").should("match", /^\/orders\/ORD-\d+$/);
  tid("order-status").should("have.text", "PENDING");
});
