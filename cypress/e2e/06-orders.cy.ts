import { P } from "../support/commands";

describe("ORD - Order history and cancellation", () => {
  beforeEach(() => cy.loginApi("demo"));

  it("ORD-01 A placed order appears in the order history", () => {
    cy.placeOrderApi(P.headphones);
    cy.visit("/orders");
    cy.tid("order-row").should("have.length", 1);
    cy.tid("order-row-id").should("have.text", "ORD-1001").evidence("order is listed");
    cy.tid("order-row-total").should("have.text", "$129.50");
    cy.tid("order-row-status").should("have.text", "PENDING").evidence("status PENDING");
    cy.tid("order-view").click();
    cy.tid("order-items").should("contain.text", "Aria Wireless Headphones").evidence("order detail lists the product");
  });

  it("ORD-02 A pending order can be cancelled and stock is returned", () => {
    cy.placeOrderApi(P.microphone, 3).then((id) => cy.visit(`/orders/${id}`));
    cy.tid("order-status").should("have.text", "PENDING");
    cy.tid("cancel-order").evidence("cancel is offered while PENDING").click();
    cy.tid("order-status").should("have.text", "CANCELLED").evidence("order is CANCELLED");
    cy.tid("cancel-order").should("not.exist");
    cy.visit(`/products/${P.microphone}`);
    cy.tid("stock-status").should("have.text", "Only 3 left in stock").evidence("3 units are back in stock");
  });

  it("ORD-03 A confirmed order can no longer be cancelled by the customer", () => {
    cy.placeOrderApi(P.headphones).then((id) => {
      cy.clearCookies();
      cy.loginApi("admin");
      cy.request("PATCH", `/api/admin/orders/${id}`, { status: "CONFIRMED" });
      cy.clearCookies();
      cy.loginApi("demo");
      cy.visit(`/orders/${id}`);
      cy.tid("order-status").should("have.text", "CONFIRMED").evidence("order is CONFIRMED");
      cy.tid("cancel-order").should("not.exist");
      cy.tid("cancel-unavailable").should("be.visible").evidence("cancel is not offered");
      cy.request({ method: "POST", url: `/api/orders/${id}/cancel`, failOnStatusCode: false }).then((res) => {
        expect(res.status).to.eq(409);
        expect(res.body.message).to.eq("An order that is CONFIRMED can no longer be cancelled");
      });
    });
  });

  it("ORD-04 A customer cannot open another customer's order", () => {
    cy.placeOrderApi(P.headphones).then((id) => {
      cy.clearCookies();
      cy.request("POST", "/api/auth/register", { username: "other01", name: "Other Customer", email: "other@example.com", password: "abc12345", confirm: "abc12345" });
      cy.request("POST", "/api/auth/login", { username: "other01", password: "abc12345" });
      cy.visit(`/orders/${id}`);
      cy.tid("order-missing").should("contain.text", "You do not have permission to do this").evidence("access to the order is refused");
      cy.tid("order-items").should("not.exist");
    });
  });

  it("ORD-05 A customer with no orders sees an empty state", () => {
    cy.visit("/orders");
    cy.tid("no-orders").should("contain.text", "No orders yet").evidence("empty order history");
  });
});

describe("ACC - Profile", () => {
  beforeEach(() => cy.loginApi("demo"));

  it("ACC-01 Updating the profile changes the name shown in the header", () => {
    cy.visit("/account");
    cy.tid("account-username").should("have.text", "demo");
    cy.tid("name").clear().type("Quan Trung Thanh");
    cy.tid("phone").clear().type("0912345678");
    cy.tid("save-profile").evidence("new name and phone entered").click();
    cy.tid("profile-saved").should("have.text", "Profile updated.").evidence("profile saved");
    cy.tid("user-greeting").should("contain.text", "Quan Trung Thanh").evidence("header shows the new name");
    cy.reload();
    cy.tid("name").should("have.value", "Quan Trung Thanh");
  });

  it("ACC-02 An invalid email is rejected", () => {
    cy.visit("/account");
    cy.tid("email").clear().type("not-an-email");
    cy.tid("save-profile").click();
    cy.tid("email-error").should("have.text", "Enter a valid email address").evidence("invalid email message");
    cy.tid("profile-saved").should("not.exist");
  });

  it("ACC-03 A phone number that does not start with 0 is rejected", () => {
    cy.visit("/account");
    cy.tid("phone").clear().type("1901234567");
    cy.tid("save-profile").click();
    cy.tid("phone-error").should("have.text", "Phone must be 10 digits and start with 0").evidence("invalid phone message");
  });
});
