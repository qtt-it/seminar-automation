// API-level checks: no browser page involved, so the evidence is the
// request/response pair saved as JSON.
function call(name: string, options: Partial<Cypress.RequestOptions>) {
  return cy.request({ failOnStatusCode: false, ...options }).then((res) => {
    cy.apiEvidence(name, { request: { method: options.method ?? "GET", url: options.url, body: options.body ?? null }, response: { status: res.status, body: res.body } });
    return cy.wrap(res, { log: false });
  });
}

describe("API - Service contract", () => {
  it("API-01 POST /api/auth/login returns 200, the user and a session cookie", () => {
    call("login-ok", { method: "POST", url: "/api/auth/login", body: { username: "demo", password: "demo123" } }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.user).to.deep.include({ username: "demo", role: "customer" });
      expect(res.body.user).not.to.have.property("password");
    });
    cy.getCookie("minishop_session").should("exist").its("httpOnly").should("eq", true);
  });

  it("API-02 POST /api/auth/login returns 401 for a wrong password", () => {
    call("login-wrong-password", { method: "POST", url: "/api/auth/login", body: { username: "demo", password: "nope" } }).then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body.message).to.eq("Invalid username or password");
    });
    cy.getCookie("minishop_session").should("not.exist");
  });

  it("API-03 GET /api/products returns 12 products with the agreed fields", () => {
    call("products", { url: "/api/products" }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.total).to.eq(12);
      expect(res.body.products).to.have.length(12);
      for (const p of res.body.products) expect(p).to.have.all.keys("id", "name", "category", "price", "stock", "rating", "description");
    });
  });

  it("API-04 GET /api/cart returns 401 without a session", () => {
    call("cart-no-session", { url: "/api/cart" }).then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body.message).to.eq("Please sign in to continue");
    });
  });

  it("API-05 POST /api/orders returns 400 when the cart is empty", () => {
    cy.loginApi("demo");
    call("checkout-empty-cart", { method: "POST", url: "/api/orders", body: { fullName: "A", phone: "0901234567", address: "8 Nguyen Van Trang", city: "HCM", payment: "COD" } }).then((res) => {
      expect(res.status).to.eq(400);
      expect(res.body.message).to.eq("Your cart is empty");
    });
  });

  it("API-06 Admin endpoints return 403 to a customer", () => {
    cy.loginApi("demo");
    call("admin-create-as-customer", { method: "POST", url: "/api/admin/products", body: { name: "Hack", category: "Audio", price: 1, stock: 1 } }).then((res) => {
      expect(res.status).to.eq(403);
    });
    cy.request("/api/products").its("body.total").should("eq", 12);
  });
});
