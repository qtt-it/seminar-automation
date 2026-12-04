// App actions shared by the specs. Set-up steps go through the API (fast,
// not what the case is about); the behaviour under test goes through the UI.

export const USERS = {
  demo: { username: "demo", password: "demo123", name: "Demo Customer" },
  admin: { username: "admin", password: "admin123", name: "Store Admin" },
  locked: { username: "locked", password: "locked123", name: "Locked User" },
} as const;

// Product ids from the seed data in apps/web/lib/store.ts.
export const P = { headphones: 1, earbuds: 2, microphone: 3, keyboard: 4, keypad: 6, monitor: 7, mouse: 9, hub: 10, webcam: 12 } as const;

export const SHIPPING = { fullName: "Nguyen Van A", phone: "0901234567", address: "8 Nguyen Van Trang, District 1", city: "Ho Chi Minh City" };

declare global {
  namespace Cypress {
    interface Chainable {
      tid(id: string): Chainable<JQuery<HTMLElement>>;
      resetApp(): Chainable<void>;
      loginApi(user?: keyof typeof USERS): Chainable<void>;
      loginUi(username: string, password: string): Chainable<void>;
      addToCartApi(productId: number, qty?: number): Chainable<void>;
      placeOrderApi(productId?: number, qty?: number): Chainable<string>;
      card(productId: number): Chainable<JQuery<HTMLElement>>;
      evidence(label: string): Chainable<JQuery<HTMLElement>>;
      apiEvidence(name: string, exchange: unknown): Chainable<void>;
    }
  }
}

Cypress.Commands.add("tid", (id) => cy.get(`[data-testid="${id}"]`));

Cypress.Commands.add("resetApp", () => {
  cy.request({ method: "POST", url: "/api/test/reset", log: false });
});

Cypress.Commands.add("loginApi", (user = "demo") => {
  const { username, password } = USERS[user];
  cy.request("POST", "/api/auth/login", { username, password });
});

Cypress.Commands.add("loginUi", (username, password) => {
  cy.visit("/login");
  if (username) cy.tid("username").type(username);
  if (password) cy.tid("password").type(password);
  cy.tid("login-btn").click();
});

Cypress.Commands.add("addToCartApi", (productId, qty = 1) => {
  cy.request("POST", "/api/cart", { productId, qty });
});

// Signed-in user buys one product and gets the new order id back.
Cypress.Commands.add("placeOrderApi", (productId = P.headphones, qty = 1) => {
  cy.addToCartApi(productId, qty);
  return cy.request("POST", "/api/orders", { ...SHIPPING, payment: "COD" }).then((res) => res.body.order.id as string);
});

Cypress.Commands.add("card", (productId) => cy.get(`[data-testid="product-card"][data-product-id="${productId}"]`));
